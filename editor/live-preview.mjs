import {EditorState, EditorSelection, StateEffect, StateField, Transaction} from '@codemirror/state';
import {EditorView, Decoration, ViewPlugin, WidgetType, keymap, drawSelection, placeholder} from '@codemirror/view';
import {history, undo, redo, defaultKeymap, historyKeymap, isolateHistory, moveLineUp, moveLineDown} from '@codemirror/commands';
import {RawMarkdown, previewModel, liveTables, tableBlocks, tableHeight, autocapEdits, looksPasted, shownText} from './live-preview-model.mjs';
import {pasteMarkdown,imageFiles,imageOnly} from './paste-markdown.mjs';
import {spanStart,setSpanStart,startAt,markSpan,clearSpan} from './select-span.mjs';

export {EditorView, tableBlocks}; // Standard CM DOM lookup API; useful to host integrations and browser QA.
const refresh = StateEffect.define();
class PreviewWidget extends WidgetType {
  constructor(item, options) { super(); this.item=item; this.options=options; }
  // An image keeps its element (no reload) while the text around it changes.
  eq(other) { return this.item.kind==='image' ? other.item.kind==='image' && this.item.raw===other.item.raw : JSON.stringify(this.item) === JSON.stringify(other.item); }
  toDOM(view) {
    const r=this.item;
    if (r.kind==='image') {
      const box=document.createElement('span');box.className='cm-lp-image';box.append(this.options.renderImage(r.raw));
      return box;
    }
    if (r.kind==='wiki') {
      const link=document.createElement('button');link.type='button';link.className='cm-lp-wiki';link.textContent=r.label;
      link.setAttribute('aria-label','Open linked note '+r.label);
      link.onmousedown=e=>e.preventDefault();link.onclick=e=>{e.preventDefault();this.options.onWiki(r.target);};
      return link;
    }
    const span=document.createElement('span');span.className='cm-lp-marker';
    if (r.kind==='task') {
      const check=document.createElement('input');check.type='checkbox';check.checked=r.checked;
      check.setAttribute('aria-label',r.label||'Task');check.onmousedown=e=>e.preventDefault();
      check.onchange=()=>{if(view.composing)return;view.dispatch({changes:{from:r.taskAt+1,to:r.taskAt+2,insert:check.checked?'x':' '},annotations:Transaction.userEvent.of('input.task')});};
      span.append(check);
    } else span.textContent=r.marker;
    return span;
  }
  ignoreEvent() { return true; }
}

// A rendered GFM table. The host draws it with the same renderer as Reading (inline formatting, links,
// wiki links), so both views agree. Tapping a cell (not a link) puts the caret in that cell's source;
// the table then shows as raw, editable Markdown until the caret leaves it.
class TableWidget extends WidgetType {
  constructor(table, options) { super(); this.table=table; this.options=options; this.key=JSON.stringify([table.align,table.rows]); }
  eq(other) { return this.key === other.key; }
  // Reserve about the drawn height for tables outside the viewport (notes#49); CodeMirror measures it once drawn.
  get estimatedHeight() { return this.estimate ??= tableHeight(this.table, this.options.imageHeight); }
  toDOM(view) {
    const wrap=this.options.renderTable ? this.options.renderTable(this.table) : fallbackTable(this.table);
    wrap.classList.add('cm-lp-table');
    wrap.addEventListener('mousedown',e=>{
      if(e.button!==0||e.target.closest('a,button,input'))return;
      e.preventDefault();
      const cell=e.target.closest('[data-from]'),at=view.posAtDOM(wrap)+(cell?Number(cell.dataset.from):0);
      view.dispatch({selection:EditorSelection.cursor(Math.min(at,view.state.doc.length)),scrollIntoView:true});view.focus();
    });
    return wrap;
  }
  ignoreEvent() { return true; }
}
function fallbackTable(t) {
  const wrap=document.createElement('div'),table=document.createElement('table');
  for(const r of t.rows){const tr=table.insertRow();r.cells.forEach((c,i)=>{const td=document.createElement(r.header?'th':'td');td.textContent=c.text;td.dataset.from=c.from;if(t.align[i])td.style.textAlign=t.align[i];tr.append(td);});}
  wrap.append(table);return wrap;
}
const focusEffect = StateEffect.define();
const focused = StateField.define({create:()=>false,update(v,tr){for(const e of tr.effects)if(e.is(focusEffect))v=e.value;return v;}});
// Where Live Preview shows raw Markdown (notes#108): the caret's lines. While a range is selected (a long-press, a
// dragged handle, a mouse drag, Shift+arrows) the lines keep the look they had when the selection began, mapped
// through edits, so no line turns into source under the finger and the text never moves while it is selected.
// A plain caret again (tap, typing over the range) reveals its line as before.
const sameSpots=(a,b)=>a.length===b.length&&a.every((r,i)=>r.from===b[i].from&&r.to===b[i].to);
export const revealed = StateField.define({
  create:state=>state.selection.ranges.map(r=>({from:r.from,to:r.to})),
  update(spots,tr){
    const sel=tr.state.selection,focus=tr.effects.find(e=>e.is(focusEffect));
    // Out of focus nothing is source; focus that arrives with a range (a long-press into the note) reveals nothing.
    if(focus&&(!focus.value||!sel.ranges.every(r=>r.empty)))return spots.length?[]:spots;
    if(sel.ranges.every(r=>r.empty)){const next=sel.ranges.map(r=>({from:r.from,to:r.to}));return sameSpots(next,spots)?spots:next;}
    if(!tr.docChanged)return spots;
    const next=spots.map(r=>({from:tr.changes.mapPos(r.from,-1),to:tr.changes.mapPos(r.to,1)}));
    return sameSpots(next,spots)?spots:next;
  }
});
// Block widgets that span lines must come from state, not a view plugin (CodeMirror needs them for
// height maps before layout). During composition existing decorations are only mapped.
// options.switchOn(): the owner switch tables-and-links (issue 17). Off, no table widgets and no link collapse.
const switchOn=options=>!!options.switchOn?.();
function tableDecorations(options) {
  const build=state=>{
    if(!switchOn(options))return Decoration.none;
    const active=state.field(focused)?state.field(revealed):[];
    return Decoration.set(liveTables(state.doc.toString(),active).filter(t=>!t.active).map(t=>Decoration.replace({block:true,widget:new TableWidget(t,options)}).range(t.from,t.to)));
  };
  return [focused,revealed,EditorView.focusChangeEffect.of((_s,focusing)=>focusEffect.of(focusing)),StateField.define({
    create:build,
    update(decos,tr){
      if(tr.docChanged&&tr.isUserEvent('input.type.compose'))return decos.map(tr.changes);
      return tr.docChanged||tr.startState.field(revealed)!==tr.state.field(revealed)||tr.effects.some(e=>e.is(focusEffect)||e.is(refresh))?build(tr.state):decos;
    },
    provide:f=>EditorView.decorations.from(f)
  })];
}

function liveDecorations(options) {
  return ViewPlugin.fromClass(class {
    constructor(view) { this.decorations=this.build(view); }
    update(update) {
      // Leave CM's native composing DOM alone. The composition-end refresh below
      // is decoration-only; never replay beforeinput/composition text ourselves.
      if (update.view.composing) { this.decorations=this.decorations.map(update.changes); return; }
      const moved=update.startState.field(revealed,false)!==update.state.field(revealed,false);
      if (update.docChanged || moved || update.focusChanged || update.transactions.some(t=>t.effects.some(e=>e.is(refresh)))) this.decorations=this.build(update.view);
    }
    build(view) {
      const active=view.hasFocus ? view.state.field(revealed,false) || view.state.selection.ranges.map(r=>({from:r.from,to:r.to})) : [];
      const model=previewModel(view.state.doc.toString(),active,{on:switchOn(options),image:options.renderImage?options.isImage:null,imageOnCaret:!!options.pasteImagesOn?.()}), ranges=[];
      for (const line of model.lines) {
        const classes=[...line.classes,...(line.active?['cm-lp-active']:[]),...(line.bullet?['cm-lp-bullet']:[])];
        const attributes={class:classes.join(' ')};
        if (line.indent!==undefined && line.bullet) attributes.style=`--lp-indent:${Math.floor(line.indent/2)*22}px`;
        if (classes.length) ranges.push(Decoration.line({attributes}).range(line.from));
      }
      for(const m of model.marks) if(m.to>m.from) ranges.push(Decoration.mark({class:m.class,...(m.href?{attributes:{'data-href':m.href}}:{})}).range(m.from,m.to));
      for(const r of model.replacements) if(r.kind==='image-after') ranges.push(Decoration.widget({widget:new PreviewWidget({...r,kind:'image'},options),side:1}).range(r.from)); else ranges.push(Decoration.replace({widget:r.kind==='hide'?undefined:new PreviewWidget(r,options)}).range(r.from,r.to));
      return Decoration.set(ranges,true);
    }
  },{decorations:v=>v.decorations});
}

const linkAt=event=>!event.shiftKey&&!event.altKey&&event.target.closest?.('.cm-lp-link[data-href]');

export function createLiveEditor(parent, options) {
  let raw=new RawMarkdown(''), view, knownRaw=new Map(), settleTimer;
  const settleComposition=()=>{
    clearTimeout(settleTimer);
    const check=()=>{
      if(!view.dom.isConnected)return;
      if(view.composing){settleTimer=setTimeout(check,60);return;}
      flushCaps();
      view.dispatch({effects:refresh.of(null)});options.onChange(raw.raw,false);
    };
    settleTimer=setTimeout(check,80);
  };
  // A range shows rendered text (its lines are not revealed while selected), so Copy puts that text in text/plain, the
  // Markdown source in text/markdown and the HTML marker Notes and Chats read back on paste.
  const copyShown=(event,cut)=>{
    const data=event.clipboardData,sel=view.state.selection;
    if(!data||sel.ranges.every(r=>r.empty)||(cut&&view.state.readOnly))return false;
    const doc=view.state.doc.toString(),active=view.hasFocus?view.state.field(revealed,false)||[]:[];
    const {replacements}=previewModel(doc,active,{on:switchOn(options),image:options.renderImage?options.isImage:null});
    const ranges=sel.ranges.filter(r=>!r.empty);
    const md=ranges.map(r=>doc.slice(r.from,r.to)).join('\n'),plain=ranges.map(r=>shownText(doc,r.from,r.to,replacements)).join('\n');
    const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
    const bytes=new TextEncoder().encode(md);let bin='';for(const b of bytes)bin+=String.fromCharCode(b);
    event.preventDefault();
    data.clearData();data.setData('text/plain',plain);data.setData('text/markdown',md);
    data.setData('text/html','<!--wizard-markdown:'+btoa(bin)+'-->'+esc(plain));
    if(cut)view.dispatch({changes:ranges.map(r=>({from:r.from,to:r.to})),scrollIntoView:true,userEvent:'delete.cut'});
    return true;
  };
  const remember=()=>{knownRaw.set(raw.text,raw.raw);if(knownRaw.size>160)knownRaw.delete(knownRaw.keys().next().value);};
  const apply=result=>{
    if(!result || view.composing)return false;
    const old=view.state.doc.toString();let start=0,end=old.length,newEnd=result.text.length;
    while(start<end&&start<newEnd&&old[start]===result.text[start])start++;
    while(end>start&&newEnd>start&&old[end-1]===result.text[newEnd-1]){end--;newEnd--;}
    view.dispatch({changes:{from:start,to:end,insert:result.text.slice(start,newEnd)},selection:EditorSelection.range(result.start,result.end),annotations:Transaction.userEvent.of('input.format'),scrollIntoView:true});
    view.focus();return true;
  };
  const format=kind=>{
    if(view.composing)return false;
    if(kind==='undo'||kind==='redo'){view.focus();return (kind==='undo'?undo:redo)(view);}
    const s=view.state.selection.main;
    return apply(options.transform(view.state.doc.toString(),s.from,s.to,kind));
  };
  // Move line up/down (notes#70): CodeMirror's own command moves the caret line or every selected line and keeps
  // the selection on the moved block. Its user event is move.line, not input, so autocapitalisation never runs on it.
  const moveLine=dir=>{
    if(view.composing)return false;
    const moved=(dir<0?moveLineUp:moveLineDown)(view);view.focus();return moved;
  };
  const enter=()=>{
    if(view.composing)return false;
    const s=view.state.selection.main;
    const model=previewModel(view.state.doc.toString());
    if(model.lines.find(l=>l.from<=s.from&&l.to>=s.from)?.classes.includes('cm-lp-code'))return false;
    if(apply(options.continueList(view.state.doc.toString(),s.from,s.to)))return true;
    // Plain Enter (notes#66): break the line exactly at the caret and keep the line's indent. CodeMirror's
    // default also deletes the spaces after the caret, which changes text the person never touched.
    const line=view.state.doc.lineAt(s.from),indent=/^[ \t]*/.exec(line.text.slice(0,s.from-line.from))[0];
    view.dispatch(view.state.update(view.state.replaceSelection('\n'+indent),{scrollIntoView:true,userEvent:'input'}));
    return true;
  };
  // Title Enter (notes#66): one empty line at the very top of the body, caret on it, no scroll.
  const lineAtTop=()=>{
    if(view.composing)return false;
    view.dispatch({changes:{from:0,insert:'\n'},selection:EditorSelection.cursor(0),annotations:Transaction.userEvent.of('input')});
    view.focus();return true;
  };
  let pendingCaps=[];
  // Pastes and drops are kept exactly as copied (notes#105): auto-capitalise never rewrites them, so a paste stays one
  // edit (one Undo) and nothing changes the text the keyboard has just committed, which threw the caret off on Android.
  let pasteInputAt=-1e9;
  const pasted=tr=>{
    if(tr.isUserEvent('input.paste')||tr.isUserEvent('input.drop')||Date.now()-pasteInputAt<100)return true;
    if(!tr.isUserEvent('input.type')||tr.isUserEvent('input.type.compose'))return false;
    let big=false;tr.changes.iterChanges((_a,_b,_c,_d,insert)=>{if(looksPasted(insert.toString()))big=true;});return big;
  };
  // Pasted or dropped images (notes#92): the host saves the files, then place(text) puts the embed where the caret
  // was (that spot follows any typing meanwhile) as one undoable edit. A note switch (setValue) drops the spot.
  let spots=new Set();
  const takeImages=(files,from,to,how)=>{
    if(!files.length||!options.onImages||!options.pasteImagesOn?.())return false;
    const spot={from,to};spots.add(spot);
    options.onImages(files,{how,place(text){
      if(!spots.delete(spot)||!view.dom.isConnected)return false;
      view.dispatch({changes:{from:spot.from,to:spot.to,insert:text},selection:EditorSelection.cursor(spot.from+text.length),scrollIntoView:true,annotations:[Transaction.userEvent.of('input.paste.image'),isolateHistory.of('full')]});
      return true;
    },drop(){spots.delete(spot);}});
    return true;
  };
  const imagesAtCaret=(event,data,how)=>{
    if(view.composing||view.state.readOnly||!options.pasteImagesOn?.())return false;
    const files=imageFiles(data);
    if(!imageOnly(files,data.getData?.('text/plain')))return false;
    const s=view.state.selection.main;
    event.preventDefault();return takeImages(files,s.from,s.to,how);
  };
  const flushCaps=()=>{
    if(!pendingCaps.length||view.composing)return;
    const ranges=pendingCaps;pendingCaps=[];
    const text=view.state.doc.toString(),seen=new Set(),changes=[];
    for(const r of ranges)for(const e of autocapEdits(text,r.from,r.to))if(!seen.has(e.from)){seen.add(e.from);changes.push(e);}
    if(changes.length)view.dispatch({changes,annotations:[Transaction.userEvent.of('input.autocap'),isolateHistory.of('full')]});
  };
  const extensions=[
    history(),drawSelection(),EditorView.lineWrapping,placeholder('Start writing…'),
    EditorView.contentAttributes.of({'aria-label':'Live Preview editor',spellcheck:'true',autocorrect:'on',autocapitalize:'sentences'}),
    liveDecorations(options),tableDecorations(options),spanStart,
    keymap.of([
      {key:'Tab',run:()=>format('indent'),shift:()=>format('outdent')},
      {key:'Enter',run:enter},{key:'Mod-b',run:()=>format('bold')},{key:'Mod-i',run:()=>format('italic')},
      ...historyKeymap,...defaultKeymap
    ]),
    EditorView.domEventHandlers({
      beforeinput(event) {
        if(!event.isComposing && !view.composing && event.cancelable && ['insertParagraph','insertLineBreak'].includes(event.inputType) && enter()) {event.preventDefault();return true;}
        if(['insertFromPaste','insertFromPasteAsQuotation','insertFromDrop','insertFromYank'].includes(event.inputType))pasteInputAt=Date.now();
        // Android's keyboard clipboard can hand over a picture as an insert with files instead of a paste event (notes#92).
        if(event.cancelable && event.dataTransfer && ['insertFromPaste','insertReplacementText','insertFromDrop'].includes(event.inputType))return imagesAtCaret(event,event.dataTransfer,'paste');
        return false;
      },
      compositionend() {settleComposition();return false;},
      // Paste as Markdown (notes#89): a chat Copy carries • bullets as text and formatting as HTML; Notes
      // inserts the Markdown instead, as one paste edit with the caret after it, exactly as copied (no autocapitalisation).
      // Ordinary text stays CodeMirror's own paste (also never autocapitalised, notes#105).
      paste(event) {
        const data=event.clipboardData;
        if(!data||view.composing||view.state.readOnly)return false;
        if(imagesAtCaret(event,data,'paste'))return true;
        let md=null;
        try{md=pasteMarkdown({markdown:data.getData('text/markdown'),html:data.getData('text/html'),text:data.getData('text/plain')});}catch(_){md=null;}
        if(md===null)return false;
        event.preventDefault();
        view.dispatch(view.state.update(view.state.replaceSelection(md),{scrollIntoView:true,userEvent:'input.paste.markdown'}));
        return true;
      },
      // Copy and Cut give other apps the words the selection shows, and Notes its Markdown (notes#108).
      copy(event) {return copyShown(event,false);},
      cut(event) {return copyShown(event,true);},
      // A dropped image file goes in where it was dropped (notes#92); anything else is CodeMirror's own drop.
      drop(event) {
        if(view.composing||view.state.readOnly||!options.pasteImagesOn?.())return false;
        const files=imageFiles(event.dataTransfer);if(!files.length)return false;
        event.preventDefault();
        const at=view.posAtCoords({x:event.clientX,y:event.clientY})??view.state.selection.main.head;
        return takeImages(files,at,at,'drop');
      },
      // A collapsed [text](url) opens its target on click, like Obsidian; its source shows on the caret line.
      mousedown(event) {if(event.button!==0||!linkAt(event))return false;event.preventDefault();return true;},
      click(event) {const link=linkAt(event);if(!link||event.button!==0)return false;event.preventDefault();options.onLink?.(link.dataset.href);return true;}
    }),
    // Host-supplied caret guard: after typing or moving the caret, let the host keep it clear of
    // overlays CodeMirror cannot see (the floating formatting bar, the on-screen keyboard).
    // moved: the caret or text changed (the person is at the caret); otherwise only the layout moved.
    EditorView.updateListener.of(update=>{
      if(!options.keepCaretVisible||!view.hasFocus||!(update.docChanged||update.selectionSet||update.geometryChanged))return;
      // A range being selected scrolls only where the person drags it (Android scrolls at the edge itself); chasing
      // its end past the formatting bar moved the text away under the finger (notes#108).
      if(!update.docChanged&&!view.state.selection.main.empty)return;
      const moved=update.docChanged||update.selectionSet;
      view.requestMeasure({key:'notes-caret-guard',read:v=>v.coordsAtPos(v.state.selection.main.head,-1)||v.coordsAtPos(v.state.selection.main.head,1),write:rect=>{if(rect)options.keepCaretVisible(rect,moved);}});
    }),
    // The two-tap selection's start point (notes#109): tell the host when it is set or cleared.
    EditorView.updateListener.of(update=>{const at=startAt(update.state);if(at===null!==(startAt(update.startState)===null))options.onSpanStart?.(at);}),
    EditorView.updateListener.of(update=>{
      if(!update.docChanged)return;
      remember();
      for(const tr of update.transactions)if(tr.docChanged){
        const text=tr.newDoc.toString(), restore=(tr.isUserEvent('undo')||tr.isUserEvent('redo'))&&knownRaw.get(text);
        if(restore!==false&&restore!==undefined)raw=new RawMarkdown(restore);
        else {const changes=[];tr.changes.iterChanges((from,to,_a,_b,insert)=>changes.push({from,to,insert:insert.toString()}));raw.apply(changes);}
      }
      for(const tr of update.transactions)if(tr.docChanged){
        // Remember typed ranges (mapped through later edits); capitalise only once no IME composition
        // is open, so the keyboard's composing text is never rewritten under it.
        pendingCaps=pendingCaps.map(r=>({from:tr.changes.mapPos(r.from,-1),to:tr.changes.mapPos(r.to,1)}));
        for(const spot of spots){spot.from=tr.changes.mapPos(spot.from,-1);spot.to=Math.max(spot.from,tr.changes.mapPos(spot.to,-1));}
        if(tr.isUserEvent('input')&&!tr.isUserEvent('input.autocap')&&!tr.isUserEvent('input.task')&&!pasted(tr))tr.changes.iterChangedRanges((_a,_b,from,to)=>{if(to>from)pendingCaps.push({from,to});});
      }
      if(pendingCaps.length&&!view.composing)queueMicrotask(flushCaps);
      remember();options.onChange(raw.raw,view.composing);
      // Chromium EditContext can commit composition without a bubbling DOM
      // compositionend. Watch native CM state rather than relying on that event.
      if(view.composing)settleComposition();
    })
  ];
  view=new EditorView({parent,state:EditorState.create({doc:'',extensions})});
  // Android's keyboard types into CodeMirror's EditContext, which setState leaves holding the previous text, caret and
  // open word (still so in @codemirror/view 6.44.5). A tap where the new caret already is (the top) then told the keyboard
  // nothing, and its next input went to the old caret mid-note (notes#133). There is no public call for this; the version
  // is pinned and tests/phone-keyboard.test.cjs fails if it stops working.
  const syncKeyboard=()=>{
    const keyboard=view.observer.editContext;
    if(!keyboard)return;
    keyboard.handlers.compositionend();keyboard.pendingContextChange=null;keyboard.reset(view.state);
  };
  return {
    view,format,moveLine,
    get value(){return raw.raw;},
    get composing(){return view.composing;},
    setValue(value){const had=startAt(view.state)!==null;clearTimeout(settleTimer);spots=new Set();raw=new RawMarkdown(value);knownRaw=new Map();remember();view.setState(EditorState.create({doc:raw.text,extensions}));syncKeyboard();if(had)options.onSpanStart?.(null);},
    // Two-tap selection (notes#109): first call marks the caret, second selects from there to the caret.
    get spanStart(){return startAt(view.state);},
    markSpan(){if(view.composing)return null;const spec=markSpan(view.state);view.dispatch({...spec,scrollIntoView:true});view.focus();const s=view.state.selection.main;return spec.selection?{from:s.from,to:s.to,text:view.state.sliceDoc(s.from,s.to)}:{start:startAt(view.state)};},
    spanAt(at){view.dispatch({effects:setSpanStart.of(at)});},
    clearSpan(){const spec=clearSpan(view.state);if(spec)view.dispatch(spec);return !!spec;},
    caretRect(){return view.coordsAtPos(view.state.selection.main.head,-1)||view.coordsAtPos(view.state.selection.main.head,1);},
    focus(){view.focus();},
    select(from,to=from){view.dispatch({selection:EditorSelection.range(from,to),effects:refresh.of(null)});view.focus();},
    replace(result){return apply(result);},
    addImages(files,how='paste'){const s=view.state.selection.main;return takeImages(files,s.from,s.to,how);},
    lineAtTop,
    redraw(){view.dispatch({effects:refresh.of(null)});},
    destroy(){clearTimeout(settleTimer);view.destroy();}
  };
}
