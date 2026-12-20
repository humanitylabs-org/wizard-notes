import {EditorSelection, StateEffect, StateField} from '@codemirror/state';
import {Decoration, EditorView, WidgetType} from '@codemirror/view';

// Two-tap "select from here to here" (notes#109): the start point lives in editor state, so every edit
// (typing before it, an undo, a paste) maps it onto the same character, and a new document (note switch) drops it.
export const setSpanStart = StateEffect.define();
export const spanStart = StateField.define({
  create: () => null,
  update(at, tr) {
    for (const e of tr.effects) if (e.is(setSpanStart)) return e.value === null ? null : Math.max(0, Math.min(e.value, tr.newDoc.length));
    return at === null || !tr.docChanged ? at : tr.changes.mapPos(at, -1);
  },
  provide: f => EditorView.decorations.from(f, at => at === null ? Decoration.none :
    Decoration.set([Decoration.widget({widget: new StartMark(), side: 1}).range(at)]))
});
class StartMark extends WidgetType {
  eq() { return true; }
  toDOM() {
    const mark = document.createElement('span');
    mark.className = 'cm-span-start'; mark.setAttribute('aria-label', 'Selection start'); mark.title = 'Selection starts here';
    return mark;
  }
  ignoreEvent() { return true; }
}

// Pure state steps, shared by the editor and the tests.
export const startAt = state => state.field(spanStart, false) ?? null;
// First step: remember the caret. Second step: select start..caret (either direction) and forget the start.
export function markSpan(state) {
  const at = startAt(state), head = state.selection.main.head;
  if (at === null) return {effects: setSpanStart.of(head)};
  return {selection: EditorSelection.range(at, head), effects: setSpanStart.of(null), userEvent: 'select.span'};
}
export const clearSpan = state => startAt(state) === null ? null : {effects: setSpanStart.of(null)};
