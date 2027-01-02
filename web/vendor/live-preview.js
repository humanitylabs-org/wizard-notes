var as=[],Mo=[];(()=>{let n="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17\
,3,1n,9,16,o,,x,1i,3,,i,,7,a,2,t,3,1k,,,7,2,2,2,3,9,,a,2,q,,2,3,1k,,,5,4,2,2,3,3,,u,2,3,,b,3,1k,,,8,,3,,3,k,2,m,6,,3,1k,\
,,7,2,2,2,3,7,3,a,2,u,,1n,5,3,3,,4,9,,14,5,1j,,,7,,3,,4,7,2,b,2,t,3,1k,,,7,,3,,4,7,2,b,2,f,,c,4,1j,2,,7,,3,,4,9,,a,2,t,3\
,1y,,4,6,,,,8,i,2,1p,,,8,c,8,2q,,,a,b,7,21,2,r,,,,,,4,2,1d,k,,2,5,b,,10,9,,2u,b,,6,n,4,4,3,g,4,d,,,3,6,,f,,jj,3,qa,4,s,3\
,t,2,u,2,1s,w,9,,19,3,,,39,2,y,,3a,c,4,c,63,5,1l,a,,,,,2,o,2,,1c,1a,2,c,k,5,1b,h,12,9,c,3,u,d,1k,e,1c,k,48,3,,l,4,,6,,2,\
3,5i,1s,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,n,5,4,,2b,2,1e,i,q,i,d,,12,8,p,d,18,4,1b,e,10,,1v,\
e,c,,8,2,1a,,1f,,,3,2,2,5,2,,,15,5,5,2,6k,8,,2,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,1t,5,8t,2,\
25,6,1y,b,1d,4,3e,3,1h,f,15,,2,2,a,4,19,b,7,,1p,3,10,e,g,2,18,,c,3,1c,e,8,4,,2,2k,c,6,,2,,4d,c,l,4,1j,2,,7,2,2,2,3,9,,a,\
2,2,7,3,5,1v,9,,,2,,,4,,5,,,e,2,2a,i,n,,29,k,6j,7,2,9,r,2,2a,h,2y,d,2t,3,2,a,74,f,6t,6,,2,2,4,,,,2,3x,7,2,7,3,,s,a,14,7,\
,4,8,,9,b,1a,g,5i,8,5j,8,,8,2a,m,,e,3e,6,3,,,2,,7,,,1u,5,,2,,5,9n,4,9,2,,,1c,7,3,5,n,,44l,,6,f,8ug,i,1xc,5,1n,7,t4,,,1j,\
7,4,29,,b,2,f57,2,3mp,1a,2,n,f2,5,3,6,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,2s,,4g,7,af,,1p,4,e4,\
4,72,2,6r,,2,,7,2,5,,d6,7,31,7,240,5".split(",").map(t=>t?parseInt(t,36):1);for(let t=0,e=0;t<n.length;t++)(t%2?Mo:as).push(
e=e+n[t])})();function Pf(n){if(n<768)return!1;for(let t=0,e=as.length;;){let i=t+e>>1;if(n<as[i])e=i;else if(n>=Mo[i])t=
i+1;else return!0;if(t==e)return!1}}function vo(n){return n>=127462&&n<=127487}var Co=8205;function Do(n,t,e=!0,i=!0){return(e?To:Rf)(n,t,i)}function To(n,t,e){if(t==n.length)return t;t&&Lo(n.charCodeAt(
t))&&Eo(n.charCodeAt(t-1))&&t--;let i=ls(n,t);for(t+=Ao(i);t<n.length;){let s=ls(n,t);if(i==Co||s==Co||e&&Pf(s))t+=Ao(s),
i=s;else if(vo(s)){let r=0,o=t-2;for(;o>=0&&vo(ls(n,o));)r++,o-=2;if(r%2==0)break;t+=2}else break}return t}function Rf(n,t,e){
for(;t>1;){let i=To(n,t-2,e);if(i<t)return i;t--}return 0}function ls(n,t){let e=n.charCodeAt(t);if(!Eo(e)||t+1==n.length)
return e;let i=n.charCodeAt(t+1);return Lo(i)?(e-55296<<10)+(i-56320)+65536:e}function Lo(n){return n>=56320&&n<57344}function Eo(n){
return n>=55296&&n<56320}function Ao(n){return n<65536?1:2}var z=class n{lineAt(t){if(t<0||t>this.length)throw new RangeError(`Invalid position ${t} in document of length ${this.length}`);
return this.lineInner(t,!1,1,0)}line(t){if(t<1||t>this.lines)throw new RangeError(`Invalid line number ${t} in ${this.lines}\
-line document`);return this.lineInner(t,!0,1,0)}replace(t,e,i){[t,e]=Fe(this,t,e);let s=[];return this.decompose(0,t,s,
2),i.length&&i.decompose(0,i.length,s,3),this.decompose(e,this.length,s,1),Ie.from(s,this.length-(e-t)+i.length)}append(t){
return this.replace(this.length,this.length,t)}slice(t,e=this.length){[t,e]=Fe(this,t,e);let i=[];return this.decompose(
t,e,i,0),Ie.from(i,e-t)}eq(t){if(t==this)return!0;if(t.length!=this.length||t.lines!=this.lines)return!1;let e=this.scanIdentical(
t,1),i=this.length-this.scanIdentical(t,-1),s=new be(this),r=new be(t);for(let o=e,l=e;;){if(s.next(o),r.next(o),o=0,s.lineBreak!=
r.lineBreak||s.done!=r.done||s.value!=r.value)return!1;if(l+=s.value.length,s.done||l>=i)return!0}}iter(t=1){return new be(
this,t)}iterRange(t,e=this.length){return new tn(this,t,e)}iterLines(t,e){let i;if(t==null)i=this.iter();else{e==null&&(e=
this.lines+1);let s=this.line(t).from;i=this.iterRange(s,Math.max(s,e==this.lines+1?this.length:e<=1?0:this.line(e-1).to))}
return new en(i)}toString(){return this.sliceString(0)}toJSON(){let t=[];return this.flatten(t),t}constructor(){}static of(t){
if(t.length==0)throw new RangeError("A document must have at least one line");return t.length==1&&!t[0]?n.empty:t.length<=
32?new mt(t):Ie.from(mt.split(t,[]))}},mt=class n extends z{constructor(t,e=If(t)){super(),this.text=t,this.length=e}get lines(){
return this.text.length}get children(){return null}lineInner(t,e,i,s){for(let r=0;;r++){let o=this.text[r],l=s+o.length;
if((e?i:l)>=t)return new fs(s,l,i,o);s=l+1,i++}}decompose(t,e,i,s){let r=t<=0&&e>=this.length?this:new n(Oo(this.text,t,
e),Math.min(e,this.length)-Math.max(0,t));if(s&1){let o=i.pop(),l=Zi(r.text,o.text.slice(),0,r.length);if(l.length<=32)i.
push(new n(l,o.length+r.length));else{let a=l.length>>1;i.push(new n(l.slice(0,a)),new n(l.slice(a)))}}else i.push(r)}replace(t,e,i){
if(!(i instanceof n))return super.replace(t,e,i);[t,e]=Fe(this,t,e);let s=Zi(this.text,Zi(i.text,Oo(this.text,0,t)),e),r=this.
length+i.length-(e-t);return s.length<=32?new n(s,r):Ie.from(n.split(s,[]),r)}sliceString(t,e=this.length,i=`
`){[t,e]=Fe(this,t,e);let s="";for(let r=0,o=0;r<=e&&o<this.text.length;o++){let l=this.text[o],a=r+l.length;r>t&&o&&(s+=
i),t<a&&e>r&&(s+=l.slice(Math.max(0,t-r),e-r)),r=a+1}return s}flatten(t){for(let e of this.text)t.push(e)}scanIdentical(){
return 0}static split(t,e){let i=[],s=-1;for(let r of t)i.push(r),s+=r.length+1,i.length==32&&(e.push(new n(i,s)),i=[],s=
-1);return s>-1&&e.push(new n(i,s)),e}},Ie=class n extends z{constructor(t,e){super(),this.children=t,this.length=e,this.
lines=0;for(let i of t)this.lines+=i.lines}lineInner(t,e,i,s){for(let r=0;;r++){let o=this.children[r],l=s+o.length,a=i+
o.lines-1;if((e?a:l)>=t)return o.lineInner(t,e,i,s);s=l+1,i=a+1}}decompose(t,e,i,s){for(let r=0,o=0;o<=e&&r<this.children.
length;r++){let l=this.children[r],a=o+l.length;if(t<=a&&e>=o){let f=s&((o<=t?1:0)|(a>=e?2:0));o>=t&&a<=e&&!f?i.push(l):
l.decompose(t-o,e-o,i,f)}o=a+1}}replace(t,e,i){if([t,e]=Fe(this,t,e),i.lines<this.lines)for(let s=0,r=0;s<this.children.
length;s++){let o=this.children[s],l=r+o.length;if(t>=r&&e<=l){let a=o.replace(t-r,e-r,i),f=this.lines-o.lines+a.lines;if(a.
lines<f>>4&&a.lines>f>>6){let h=this.children.slice();return h[s]=a,new n(h,this.length-(e-t)+i.length)}return super.replace(
r,l,a)}r=l+1}return super.replace(t,e,i)}sliceString(t,e=this.length,i=`
`){[t,e]=Fe(this,t,e);let s="";for(let r=0,o=0;r<this.children.length&&o<=e;r++){let l=this.children[r],a=o+l.length;o>t&&
r&&(s+=i),t<a&&e>o&&(s+=l.sliceString(t-o,e-o,i)),o=a+1}return s}flatten(t){for(let e of this.children)e.flatten(t)}scanIdentical(t,e){
if(!(t instanceof n))return 0;let i=0,[s,r,o,l]=e>0?[0,0,this.children.length,t.children.length]:[this.children.length-1,
t.children.length-1,-1,-1];for(;;s+=e,r+=e){if(s==o||r==l)return i;let a=this.children[s],f=t.children[r];if(a!=f)return i+
a.scanIdentical(f,e);i+=a.length+1}}static from(t,e=t.reduce((i,s)=>i+s.length+1,-1)){let i=0;for(let d of t)i+=d.lines;
if(i<32){let d=[];for(let p of t)p.flatten(d);return new mt(d,e)}let s=Math.max(32,i>>5),r=s<<1,o=s>>1,l=[],a=0,f=-1,h=[];
function c(d){let p;if(d.lines>r&&d instanceof n)for(let g of d.children)c(g);else d.lines>o&&(a>o||!a)?(u(),l.push(d)):
d instanceof mt&&a&&(p=h[h.length-1])instanceof mt&&d.lines+p.lines<=32?(a+=d.lines,f+=d.length+1,h[h.length-1]=new mt(p.
text.concat(d.text),p.length+1+d.length)):(a+d.lines>s&&u(),a+=d.lines,f+=d.length+1,h.push(d))}function u(){a!=0&&(l.push(
h.length==1?h[0]:n.from(h,f)),f=-1,a=h.length=0)}for(let d of t)c(d);return u(),l.length==1?l[0]:new n(l,e)}};z.empty=new mt(
[""],0);function If(n){let t=-1;for(let e of n)t+=e.length+1;return t}function Zi(n,t,e=0,i=1e9){for(let s=0,r=0,o=!0;r<
n.length&&s<=i;r++){let l=n[r],a=s+l.length;a>=e&&(a>i&&(l=l.slice(0,i-s)),s<e&&(l=l.slice(e-s)),o?(t[t.length-1]+=l,o=!1):
t.push(l)),s=a+1}return t}function Oo(n,t,e){return Zi(n,[""],t,e)}var be=class{constructor(t,e=1){this.dir=e,this.done=
!1,this.lineBreak=!1,this.value="",this.nodes=[t],this.offsets=[e>0?1:(t instanceof mt?t.text.length:t.children.length)<<
1]}nextInner(t,e){for(this.done=this.lineBreak=!1;;){let i=this.nodes.length-1,s=this.nodes[i],r=this.offsets[i],o=r>>1,
l=s instanceof mt?s.text.length:s.children.length;if(o==(e>0?l:0)){if(i==0)return this.done=!0,this.value="",this;e>0&&this.
offsets[i-1]++,this.nodes.pop(),this.offsets.pop()}else if((r&1)==(e>0?0:1)){if(this.offsets[i]+=e,t==0)return this.lineBreak=
!0,this.value=`
`,this;t--}else if(s instanceof mt){let a=s.text[o+(e<0?-1:0)];if(this.offsets[i]+=e,a.length>Math.max(0,t))return this.
value=t==0?a:e>0?a.slice(t):a.slice(0,a.length-t),this;t-=a.length}else{let a=s.children[o+(e<0?-1:0)];t>a.length?(t-=a.
length,this.offsets[i]+=e):(e<0&&this.offsets[i]--,this.nodes.push(a),this.offsets.push(e>0?1:(a instanceof mt?a.text.length:
a.children.length)<<1))}}}next(t=0){return t<0&&(this.nextInner(-t,-this.dir),t=this.value.length),this.nextInner(t,this.
dir)}},tn=class{constructor(t,e,i){this.value="",this.done=!1,this.cursor=new be(t,e>i?-1:1),this.pos=e>i?t.length:0,this.
from=Math.min(e,i),this.to=Math.max(e,i)}nextInner(t,e){if(e<0?this.pos<=this.from:this.pos>=this.to)return this.value="",
this.done=!0,this;t+=Math.max(0,e<0?this.pos-this.to:this.from-this.pos);let i=e<0?this.pos-this.from:this.to-this.pos;t>
i&&(t=i),i-=t;let{value:s}=this.cursor.next(t);return this.pos+=(s.length+t)*e,this.value=s.length<=i?s:e<0?s.slice(s.length-
i):s.slice(0,i),this.done=!this.value,this}next(t=0){return t<0?t=Math.max(t,this.from-this.pos):t>0&&(t=Math.min(t,this.
to-this.pos)),this.nextInner(t,this.cursor.dir)}get lineBreak(){return this.cursor.lineBreak&&this.value!=""}},en=class{constructor(t){
this.inner=t,this.afterBreak=!0,this.value="",this.done=!1}next(t=0){let{done:e,lineBreak:i,value:s}=this.inner.next(t);
return e&&this.afterBreak?(this.value="",this.afterBreak=!1):e?(this.done=!0,this.value=""):i?this.afterBreak?this.value=
"":(this.afterBreak=!0,this.next()):(this.value=s,this.afterBreak=!1),this}get lineBreak(){return!1}};typeof Symbol<"u"&&
(z.prototype[Symbol.iterator]=function(){return this.iter()},be.prototype[Symbol.iterator]=tn.prototype[Symbol.iterator]=
en.prototype[Symbol.iterator]=function(){return this});var fs=class{constructor(t,e,i,s){this.from=t,this.to=e,this.number=
i,this.text=s}get length(){return this.to-this.from}};function Fe(n,t,e){return t=Math.max(0,Math.min(n.length,t)),[t,Math.
max(t,Math.min(n.length,e))]}function st(n,t,e=!0,i=!0){return Do(n,t,e,i)}function Nf(n){return n>=56320&&n<57344}function Hf(n){
return n>=55296&&n<56320}function No(n,t){let e=n.charCodeAt(t);if(!Hf(e)||t+1==n.length)return e;let i=n.charCodeAt(t+1);
return Nf(i)?(e-55296<<10)+(i-56320)+65536:e}function Ho(n){return n<65536?1:2}var cs=/\r\n?|\n/,dt=(function(n){return n[n.Simple=0]="Simple",n[n.TrackDel=1]="Track\
Del",n[n.TrackBefore=2]="TrackBefore",n[n.TrackAfter=3]="TrackAfter",n})(dt||(dt={})),Yt=class n{constructor(t){this.sections=
t}get length(){let t=0;for(let e=0;e<this.sections.length;e+=2)t+=this.sections[e];return t}get newLength(){let t=0;for(let e=0;e<
this.sections.length;e+=2){let i=this.sections[e+1];t+=i<0?this.sections[e]:i}return t}get empty(){return this.sections.
length==0||this.sections.length==2&&this.sections[1]<0}iterGaps(t){for(let e=0,i=0,s=0;e<this.sections.length;){let r=this.
sections[e++],o=this.sections[e++];o<0?(t(i,s,r),s+=r):s+=o,i+=r}}iterChangedRanges(t,e=!1){us(this,t,e)}get invertedDesc(){
let t=[];for(let e=0;e<this.sections.length;){let i=this.sections[e++],s=this.sections[e++];s<0?t.push(i,s):t.push(s,i)}
return new n(t)}composeDesc(t){return this.empty?t:t.empty?this:Fo(this,t)}mapDesc(t,e=!1){return t.empty?this:ds(this,t,
e)}mapPos(t,e=-1,i=dt.Simple){let s=0,r=0;for(let o=0;o<this.sections.length;){let l=this.sections[o++],a=this.sections[o++],
f=s+l;if(a<0){if(f>t)return r+(t-s);r+=l}else{if(i!=dt.Simple&&f>=t&&(i==dt.TrackDel&&s<t&&f>t||i==dt.TrackBefore&&s<t||
i==dt.TrackAfter&&f>t))return null;if(f>t||f==t&&e<0&&!l)return t==s||e<0?r:r+a;r+=a}s=f}if(t>s)throw new RangeError(`Po\
sition ${t} is out of range for changeset of length ${s}`);return r}touchesRange(t,e=t){for(let i=0,s=0;i<this.sections.
length&&s<=e;){let r=this.sections[i++],o=this.sections[i++],l=s+r;if(o>=0&&s<=e&&l>=t)return s<t&&l>e?"cover":!0;s=l}return!1}toString(){
let t="";for(let e=0;e<this.sections.length;){let i=this.sections[e++],s=this.sections[e++];t+=(t?" ":"")+i+(s>=0?":"+s:
"")}return t}toJSON(){return this.sections}static fromJSON(t){if(!Array.isArray(t)||t.length%2||t.some(e=>typeof e!="num\
ber"))throw new RangeError("Invalid JSON representation of ChangeDesc");return new n(t)}static create(t){return new n(t)}},
ft=class n extends Yt{constructor(t,e){super(t),this.inserted=e}apply(t){if(this.length!=t.length)throw new RangeError("\
Applying change set to a document with the wrong length");return us(this,(e,i,s,r,o)=>t=t.replace(s,s+(i-e),o),!1),t}mapDesc(t,e=!1){
return ds(this,t,e,!0)}invert(t){let e=this.sections.slice(),i=[];for(let s=0,r=0;s<e.length;s+=2){let o=e[s],l=e[s+1];if(l>=
0){e[s]=l,e[s+1]=o;let a=s>>1;for(;i.length<a;)i.push(z.empty);i.push(o?t.slice(r,r+o):z.empty)}r+=o}return new n(e,i)}compose(t){
return this.empty?t:t.empty?this:Fo(this,t,!0)}map(t,e=!1){return t.empty?this:ds(this,t,e,!0)}iterChanges(t,e=!1){us(this,
t,e)}get desc(){return Yt.create(this.sections)}filter(t){let e=[],i=[],s=[],r=new ye(this);t:for(let o=0,l=0;;){let a=o==
t.length?1e9:t[o++];for(;l<a||l==a&&r.len==0;){if(r.done)break t;let h=Math.min(r.len,a-l);lt(s,h,-1);let c=r.ins==-1?-1:
r.off==0?r.ins:0;lt(e,h,c),c>0&&ie(i,e,r.text),r.forward(h),l+=h}let f=t[o++];for(;l<f;){if(r.done)break t;let h=Math.min(
r.len,f-l);lt(e,h,-1),lt(s,h,r.ins==-1?-1:r.off==0?r.ins:0),r.forward(h),l+=h}}return{changes:new n(e,i),filtered:Yt.create(
s)}}toJSON(){let t=[];for(let e=0;e<this.sections.length;e+=2){let i=this.sections[e],s=this.sections[e+1];s<0?t.push(i):
s==0?t.push([i]):t.push([i].concat(this.inserted[e>>1].toJSON()))}return t}static of(t,e,i){let s=[],r=[],o=0,l=null;function a(h=!1){
if(!h&&!s.length)return;o<e&&lt(s,e-o,-1);let c=new n(s,r);l=l?l.compose(c.map(l)):c,s=[],r=[],o=0}function f(h){if(Array.
isArray(h))for(let c of h)f(c);else if(h instanceof n){if(h.length!=e)throw new RangeError(`Mismatched change set length\
 (got ${h.length}, expected ${e})`);a(),l=l?l.compose(h.map(l)):h}else{let{from:c,to:u=c,insert:d}=h;if(c>u||c<0||u>e)throw new RangeError(
`Invalid change range ${c} to ${u} (in doc of length ${e})`);let p=d?typeof d=="string"?z.of(d.split(i||cs)):d:z.empty,g=p.
length;if(c==u&&g==0)return;c<o&&a(),c>o&&lt(s,c-o,-1),lt(s,u-c,g),ie(r,s,p),o=u}}return f(t),a(!l),l}static empty(t){return new n(
t?[t,-1]:[],[])}static fromJSON(t){if(!Array.isArray(t))throw new RangeError("Invalid JSON representation of ChangeSet");
let e=[],i=[];for(let s=0;s<t.length;s++){let r=t[s];if(typeof r=="number")e.push(r,-1);else{if(!Array.isArray(r)||typeof r[0]!=
"number"||r.some((o,l)=>l&&typeof o!="string"))throw new RangeError("Invalid JSON representation of ChangeSet");if(r.length==
1)e.push(r[0],0);else{for(;i.length<s;)i.push(z.empty);i[s]=z.of(r.slice(1)),e.push(r[0],i[s].length)}}}return new n(e,i)}static createSet(t,e){
return new n(t,e)}};function lt(n,t,e,i=!1){if(t==0&&e<=0)return;let s=n.length-2;s>=0&&e<=0&&e==n[s+1]?n[s]+=t:s>=0&&t==
0&&n[s]==0?n[s+1]+=e:i?(n[s]+=t,n[s+1]+=e):n.push(t,e)}function ie(n,t,e){if(e.length==0)return;let i=t.length-2>>1;if(i<
n.length)n[n.length-1]=n[n.length-1].append(e);else{for(;n.length<i;)n.push(z.empty);n.push(e)}}function us(n,t,e){let i=n.
inserted;for(let s=0,r=0,o=0;o<n.sections.length;){let l=n.sections[o++],a=n.sections[o++];if(a<0)s+=l,r+=l;else{let f=s,
h=r,c=z.empty;for(;f+=l,h+=a,a&&i&&(c=c.append(i[o-2>>1])),!(e||o==n.sections.length||n.sections[o+1]<0);)l=n.sections[o++],
a=n.sections[o++];t(s,f,r,h,c),s=f,r=h}}}function ds(n,t,e,i=!1){let s=[],r=i?[]:null,o=new ye(n),l=new ye(t);for(let a=-1;;){
if(o.done&&l.len||l.done&&o.len)throw new Error("Mismatched change set lengths");if(o.ins==-1&&l.ins==-1){let f=Math.min(
o.len,l.len);lt(s,f,-1),o.forward(f),l.forward(f)}else if(l.ins>=0&&(o.ins<0||a==o.i||o.off==0&&(l.len<o.len||l.len==o.len&&
!e))){let f=l.len;for(lt(s,l.ins,-1);f;){let h=Math.min(o.len,f);o.ins>=0&&a<o.i&&o.len<=h&&(lt(s,0,o.ins),r&&ie(r,s,o.text),
a=o.i),o.forward(h),f-=h}l.next()}else if(o.ins>=0){let f=0,h=o.len;for(;h;)if(l.ins==-1){let c=Math.min(h,l.len);f+=c,h-=
c,l.forward(c)}else if(l.ins==0&&l.len<h)h-=l.len,l.next();else break;lt(s,f,a<o.i?o.ins:0),r&&a<o.i&&ie(r,s,o.text),a=o.
i,o.forward(o.len-h)}else{if(o.done&&l.done)return r?ft.createSet(s,r):Yt.create(s);throw new Error("Mismatched change s\
et lengths")}}}function Fo(n,t,e=!1){let i=[],s=e?[]:null,r=new ye(n),o=new ye(t);for(let l=!1;;){if(r.done&&o.done)return s?
ft.createSet(i,s):Yt.create(i);if(r.ins==0)lt(i,r.len,0,l),r.next();else if(o.len==0&&!o.done)lt(i,0,o.ins,l),s&&ie(s,i,
o.text),o.next();else{if(r.done||o.done)throw new Error("Mismatched change set lengths");{let a=Math.min(r.len2,o.len),f=i.
length;if(r.ins==-1){let h=o.ins==-1?-1:o.off?0:o.ins;lt(i,a,h,l),s&&h&&ie(s,i,o.text)}else o.ins==-1?(lt(i,r.off?0:r.len,
a,l),s&&ie(s,i,r.textBit(a))):(lt(i,r.off?0:r.len,o.off?0:o.ins,l),s&&!o.off&&ie(s,i,o.text));l=(r.ins>a||o.ins>=0&&o.len>
a)&&(l||i.length>f),r.forward2(a),o.forward(a)}}}}var ye=class{constructor(t){this.set=t,this.i=0,this.next()}next(){let{
sections:t}=this.set;this.i<t.length?(this.len=t[this.i++],this.ins=t[this.i++]):(this.len=0,this.ins=-2),this.off=0}get done(){
return this.ins==-2}get len2(){return this.ins<0?this.len:this.ins}get text(){let{inserted:t}=this.set,e=this.i-2>>1;return e>=
t.length?z.empty:t[e]}textBit(t){let{inserted:e}=this.set,i=this.i-2>>1;return i>=e.length&&!t?z.empty:e[i].slice(this.off,
t==null?void 0:this.off+t)}forward(t){t==this.len?this.next():(this.len-=t,this.off+=t)}forward2(t){this.ins==-1?this.forward(
t):t==this.ins?this.next():(this.ins-=t,this.off+=t)}},Re=class n{constructor(t,e,i){this.from=t,this.to=e,this.flags=i}get anchor(){
return this.flags&32?this.to:this.from}get head(){return this.flags&32?this.from:this.to}get empty(){return this.from==this.
to}get assoc(){return this.flags&8?-1:this.flags&16?1:0}get bidiLevel(){let t=this.flags&7;return t==7?null:t}get goalColumn(){
let t=this.flags>>6;return t==16777215?void 0:t}map(t,e=-1){let i,s;return this.empty?i=s=t.mapPos(this.from,e):(i=t.mapPos(
this.from,1),s=t.mapPos(this.to,-1)),i==this.from&&s==this.to?this:new n(i,s,this.flags)}extend(t,e=t){if(t<=this.anchor&&
e>=this.anchor)return C.range(t,e);let i=Math.abs(t-this.anchor)>Math.abs(e-this.anchor)?t:e;return C.range(this.anchor,
i)}eq(t,e=!1){return this.anchor==t.anchor&&this.head==t.head&&this.goalColumn==t.goalColumn&&(!e||!this.empty||this.assoc==
t.assoc)}toJSON(){return{anchor:this.anchor,head:this.head}}static fromJSON(t){if(!t||typeof t.anchor!="number"||typeof t.
head!="number")throw new RangeError("Invalid JSON representation for SelectionRange");return C.range(t.anchor,t.head)}static create(t,e,i){
return new n(t,e,i)}},C=class n{constructor(t,e){this.ranges=t,this.mainIndex=e}map(t,e=-1){return t.empty?this:n.create(
this.ranges.map(i=>i.map(t,e)),this.mainIndex)}eq(t,e=!1){if(this.ranges.length!=t.ranges.length||this.mainIndex!=t.mainIndex)
return!1;for(let i=0;i<this.ranges.length;i++)if(!this.ranges[i].eq(t.ranges[i],e))return!1;return!0}get main(){return this.
ranges[this.mainIndex]}asSingle(){return this.ranges.length==1?this:new n([this.main],0)}addRange(t,e=!0){return n.create(
[t].concat(this.ranges),e?0:this.mainIndex+1)}replaceRange(t,e=this.mainIndex){let i=this.ranges.slice();return i[e]=t,n.
create(i,this.mainIndex)}toJSON(){return{ranges:this.ranges.map(t=>t.toJSON()),main:this.mainIndex}}static fromJSON(t){if(!t||
!Array.isArray(t.ranges)||typeof t.main!="number"||t.main>=t.ranges.length)throw new RangeError("Invalid JSON representa\
tion for EditorSelection");return new n(t.ranges.map(e=>Re.fromJSON(e)),t.main)}static single(t,e=t){return new n([n.range(
t,e)],0)}static create(t,e=0){if(t.length==0)throw new RangeError("A selection needs at least one range");for(let i=0,s=0;s<
t.length;s++){let r=t[s];if(r.empty?r.from<=i:r.from<i)return n.normalized(t.slice(),e);i=r.to}return new n(t,e)}static cursor(t,e=0,i,s){
return Re.create(t,t,(e==0?0:e<0?8:16)|(i==null?7:Math.min(6,i))|(s??16777215)<<6)}static range(t,e,i,s){let r=(i??16777215)<<
6|(s==null?7:Math.min(6,s));return e<t?Re.create(e,t,48|r):Re.create(t,e,(e>t?8:0)|r)}static normalized(t,e=0){let i=t[e];
t.sort((s,r)=>s.from-r.from),e=t.indexOf(i);for(let s=1;s<t.length;s++){let r=t[s],o=t[s-1];if(r.empty?r.from<=o.to:r.from<
o.to){let l=o.from,a=Math.max(r.to,o.to);s<=e&&e--,t.splice(--s,2,r.anchor>r.head?n.range(a,l):n.range(l,a))}}return new n(
t,e)}};function Vo(n,t){for(let e of n.ranges)if(e.to>t)throw new RangeError("Selection points outside of document")}var vs=0,
I=class n{constructor(t,e,i,s,r){this.combine=t,this.compareInput=e,this.compare=i,this.isStatic=s,this.id=vs++,this.default=
t([]),this.extensions=typeof r=="function"?r(this):r}get reader(){return this}static define(t={}){return new n(t.combine||
(e=>e),t.compareInput||((e,i)=>e===i),t.compare||(t.combine?(e,i)=>e===i:Cs),!!t.static,t.enables)}of(t){return new Ne([],
this,0,t)}compute(t,e){if(this.isStatic)throw new Error("Can't compute a static facet");return new Ne(t,this,1,e)}computeN(t,e){
if(this.isStatic)throw new Error("Can't compute a static facet");return new Ne(t,this,2,e)}from(t,e){return e||(e=i=>i),
this.compute([t],i=>e(i.field(t)))}};function Cs(n,t){return n==t||n.length==t.length&&n.every((e,i)=>e===t[i])}var Ne=class{constructor(t,e,i,s){
this.dependencies=t,this.facet=e,this.type=i,this.value=s,this.id=vs++}dynamicSlot(t){var e;let i=this.value,s=this.facet.
compareInput,r=this.id,o=t[r]>>1,l=this.type==2,a=!1,f=!1,h=[];for(let c of this.dependencies)c=="doc"?a=!0:c=="selectio\
n"?f=!0:(((e=t[c.id])!==null&&e!==void 0?e:1)&1)==0&&h.push(t[c.id]);return{create(c){return c.values[o]=i(c),1},update(c,u){
if(a&&u.docChanged||f&&(u.docChanged||u.selection)||ps(c,h)){let d=i(c);if(l?!Bo(d,c.values[o],s):!s(d,c.values[o]))return c.
values[o]=d,1}return 0},reconfigure:(c,u)=>{let d,p=u.config.address[r];if(p!=null){let g=on(u,p);if(this.dependencies.every(
y=>y instanceof I?u.facet(y)===c.facet(y):y instanceof rt?u.field(y,!1)==c.field(y,!1):!0)||(l?Bo(d=i(c),g,s):s(d=i(c),g)))
return c.values[o]=g,0}else d=i(c);return c.values[o]=d,1}}}};function Bo(n,t,e){if(n.length!=t.length)return!1;for(let i=0;i<
n.length;i++)if(!e(n[i],t[i]))return!1;return!0}function ps(n,t){let e=!1;for(let i of t)ni(n,i)&1&&(e=!0);return e}function Ff(n,t,e){
let i=e.map(a=>n[a.id]),s=e.map(a=>a.type),r=i.filter(a=>!(a&1)),o=n[t.id]>>1;function l(a){let f=[];for(let h=0;h<i.length;h++){
let c=on(a,i[h]);if(s[h]==2)for(let u of c)f.push(u);else f.push(c)}return t.combine(f)}return{create(a){for(let f of i)
ni(a,f);return a.values[o]=l(a),1},update(a,f){if(!ps(a,r))return 0;let h=l(a);return t.compare(h,a.values[o])?0:(a.values[o]=
h,1)},reconfigure(a,f){let h=ps(a,i),c=f.config.facets[t.id],u=f.facet(t);if(c&&!h&&Cs(e,c))return a.values[o]=u,0;let d=l(
a);return t.compare(d,u)?(a.values[o]=u,0):(a.values[o]=d,1)}}}var Yi=I.define({static:!0}),rt=class n{constructor(t,e,i,s,r){
this.id=t,this.createF=e,this.updateF=i,this.compareF=s,this.spec=r,this.provides=void 0}static define(t){let e=new n(vs++,
t.create,t.update,t.compare||((i,s)=>i===s),t);return t.provide&&(e.provides=t.provide(e)),e}create(t){let e=t.facet(Yi).
find(i=>i.field==this);return(e?.create||this.createF)(t)}slot(t){let e=t[this.id]>>1;return{create:i=>(i.values[e]=this.
create(i),1),update:(i,s)=>{let r=i.values[e],o=this.updateF(r,s);return this.compareF(r,o)?0:(i.values[e]=o,1)},reconfigure:(i,s)=>{
let r=i.facet(Yi),o=s.facet(Yi),l;return(l=r.find(a=>a.field==this))&&l!=o.find(a=>a.field==this)?(i.values[e]=l.create(
i),1):s.config.address[this.id]!=null?(i.values[e]=s.field(this),0):(i.values[e]=this.create(i),1)}}}init(t){return[this,
Yi.of({field:this,create:t})]}get extension(){return this}},me={lowest:4,low:3,default:2,high:1,highest:0};function ii(n){
return t=>new nn(t,n)}var li={highest:ii(me.highest),high:ii(me.high),default:ii(me.default),low:ii(me.low),lowest:ii(me.
lowest)},nn=class{constructor(t,e){this.inner=t,this.prec=e}},sn=class n{of(t){return new si(this,t)}reconfigure(t){return n.
reconfigure.of({compartment:this,extension:t})}get(t){return t.config.compartments.get(this)}},si=class{constructor(t,e){
this.compartment=t,this.inner=e}},rn=class n{constructor(t,e,i,s,r,o){for(this.base=t,this.compartments=e,this.dynamicSlots=
i,this.address=s,this.staticValues=r,this.facets=o,this.statusTemplate=[];this.statusTemplate.length<i.length;)this.statusTemplate.
push(0)}staticFacet(t){let e=this.address[t.id];return e==null?t.default:this.staticValues[e>>1]}static resolve(t,e,i){let s=[],
r=Object.create(null),o=new Map;for(let u of Vf(t,e,o))u instanceof rt?s.push(u):(r[u.facet.id]||(r[u.facet.id]=[])).push(
u);let l=Object.create(null),a=[],f=[];for(let u of s)l[u.id]=f.length<<1,f.push(d=>u.slot(d));let h=i?.config.facets;for(let u in r){
let d=r[u],p=d[0].facet,g=h&&h[u]||[];if(d.every(y=>y.type==0))if(l[p.id]=a.length<<1|1,Cs(g,d))a.push(i.facet(p));else{
let y=p.combine(d.map(w=>w.value));a.push(i&&p.compare(y,i.facet(p))?i.facet(p):y)}else{for(let y of d)y.type==0?(l[y.id]=
a.length<<1|1,a.push(y.value)):(l[y.id]=f.length<<1,f.push(w=>y.dynamicSlot(w)));l[p.id]=f.length<<1,f.push(y=>Ff(y,p,d))}}
let c=f.map(u=>u(l));return new n(t,o,c,l,a,r)}};function Vf(n,t,e){let i=[[],[],[],[],[]],s=new Map;function r(o,l){let a=s.
get(o);if(a!=null){if(a<=l)return;let f=i[a].indexOf(o);f>-1&&i[a].splice(f,1),o instanceof si&&e.delete(o.compartment)}
if(s.set(o,l),Array.isArray(o))for(let f of o)r(f,l);else if(o instanceof si){if(e.has(o.compartment))throw new RangeError(
"Duplicate use of compartment in extensions");let f=t.get(o.compartment)||o.inner;e.set(o.compartment,f),r(f,l)}else if(o instanceof
nn)r(o.inner,o.prec);else if(o instanceof rt)i[l].push(o),o.provides&&r(o.provides,l);else if(o instanceof Ne)i[l].push(
o),o.facet.extensions&&r(o.facet.extensions,me.default);else{let f=o.extension;if(!f)throw new Error(`Unrecognized exten\
sion value in extension set (${o}). This sometimes happens because multiple instances of @codemirror/state are loaded, b\
reaking instanceof checks.`);r(f,l)}}return r(n,me.default),i.reduce((o,l)=>o.concat(l))}function ni(n,t){if(t&1)return 2;
let e=t>>1,i=n.status[e];if(i==4)throw new Error("Cyclic dependency between fields and/or facets");if(i&2)return i;n.status[e]=
4;let s=n.computeSlot(n,n.config.dynamicSlots[e]);return n.status[e]=2|s}function on(n,t){return t&1?n.config.staticValues[t>>
1]:n.values[t>>1]}var zo=I.define(),ms=I.define({combine:n=>n.some(t=>t),static:!0}),Wo=I.define({combine:n=>n.length?n[0]:
void 0,static:!0}),qo=I.define(),jo=I.define(),Ko=I.define(),$o=I.define({combine:n=>n.length?n[0]:!1}),St=class{constructor(t,e){
this.type=t,this.value=e}static define(){return new gs}},gs=class{of(t){return new St(this,t)}},bs=class{constructor(t){
this.map=t}of(t){return new K(this,t)}},K=class n{constructor(t,e){this.type=t,this.value=e}map(t){let e=this.type.map(this.
value,t);return e===void 0?void 0:e==this.value?this:new n(this.type,e)}is(t){return this.type==t}static define(t={}){return new bs(
t.map||(e=>e))}static mapEffects(t,e){if(!t.length)return t;let i=[];for(let s of t){let r=s.map(e);r&&i.push(r)}return i}};
K.reconfigure=K.define();K.appendConfig=K.define();var Y=class n{constructor(t,e,i,s,r,o){this.startState=t,this.changes=
e,this.selection=i,this.effects=s,this.annotations=r,this.scrollIntoView=o,this._doc=null,this._state=null,i&&Vo(i,e.newLength),
r.some(l=>l.type==n.time)||(this.annotations=r.concat(n.time.of(Date.now())))}static create(t,e,i,s,r,o){return new n(t,
e,i,s,r,o)}get newDoc(){return this._doc||(this._doc=this.changes.apply(this.startState.doc))}get newSelection(){return this.
selection||this.startState.selection.map(this.changes)}get state(){return this._state||this.startState.applyTransaction(
this),this._state}annotation(t){for(let e of this.annotations)if(e.type==t)return e.value}get docChanged(){return!this.changes.
empty}get reconfigured(){return this.startState.config!=this.state.config}isUserEvent(t){let e=this.annotation(n.userEvent);
return!!(e&&(e==t||e.length>t.length&&e.slice(0,t.length)==t&&e[t.length]=="."))}};Y.time=St.define();Y.userEvent=St.define();
Y.addToHistory=St.define();Y.remote=St.define();function zf(n,t){let e=[];for(let i=0,s=0;;){let r,o;if(i<n.length&&(s==
t.length||t[s]>=n[i]))r=n[i++],o=n[i++];else if(s<t.length)r=t[s++],o=t[s++];else return e;!e.length||e[e.length-1]<r?e.
push(r,o):e[e.length-1]<o&&(e[e.length-1]=o)}}function Uo(n,t,e){var i;let s,r,o;return e?(s=t.changes,r=ft.empty(t.changes.
length),o=n.changes.compose(t.changes)):(s=t.changes.map(n.changes),r=n.changes.mapDesc(t.changes,!0),o=n.changes.compose(
s)),{changes:o,selection:t.selection?t.selection.map(r):(i=n.selection)===null||i===void 0?void 0:i.map(s),effects:K.mapEffects(
n.effects,s).concat(K.mapEffects(t.effects,r)),annotations:n.annotations.length?n.annotations.concat(t.annotations):t.annotations,
scrollIntoView:n.scrollIntoView||t.scrollIntoView}}function ys(n,t,e){let i=t.selection,s=He(t.annotations);return t.userEvent&&
(s=s.concat(Y.userEvent.of(t.userEvent))),{changes:t.changes instanceof ft?t.changes:ft.of(t.changes||[],e,n.facet(Wo)),
selection:i&&(i instanceof C?i:C.single(i.anchor,i.head)),effects:He(t.effects),annotations:s,scrollIntoView:!!t.scrollIntoView}}
function _o(n,t,e){let i=ys(n,t.length?t[0]:{},n.doc.length);t.length&&t[0].filter===!1&&(e=!1);for(let r=1;r<t.length;r++){
t[r].filter===!1&&(e=!1);let o=!!t[r].sequential;i=Uo(i,ys(n,t[r],o?i.changes.newLength:n.doc.length),o)}let s=Y.create(
n,i.changes,i.selection,i.effects,i.annotations,i.scrollIntoView);return qf(e?Wf(s):s)}function Wf(n){let t=n.startState,
e=!0;for(let s of t.facet(qo)){let r=s(n);if(r===!1){e=!1;break}Array.isArray(r)&&(e=e===!0?r:zf(e,r))}if(e!==!0){let s,
r;if(e===!1)r=n.changes.invertedDesc,s=ft.empty(t.doc.length);else{let o=n.changes.filter(e);s=o.changes,r=o.filtered.mapDesc(
o.changes).invertedDesc}n=Y.create(t,s,n.selection&&n.selection.map(r),K.mapEffects(n.effects,r),n.annotations,n.scrollIntoView)}
let i=t.facet(jo);for(let s=i.length-1;s>=0;s--){let r=i[s](n);r instanceof Y?n=r:Array.isArray(r)&&r.length==1&&r[0]instanceof
Y?n=r[0]:n=_o(t,He(r),!1)}return n}function qf(n){let t=n.startState,e=t.facet(Ko),i=n;for(let s=e.length-1;s>=0;s--){let r=e[s](
n);r&&Object.keys(r).length&&(i=Uo(i,ys(t,r,n.changes.newLength),!0))}return i==n?n:Y.create(t,n.changes,n.selection,i.effects,
i.annotations,i.scrollIntoView)}var jf=[];function He(n){return n==null?jf:Array.isArray(n)?n:[n]}var Ot=(function(n){return n[n.
Word=0]="Word",n[n.Space=1]="Space",n[n.Other=2]="Other",n})(Ot||(Ot={})),Kf=/[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/,
ks;try{ks=new RegExp("[\\p{Alphabetic}\\p{Number}_]","u")}catch{}function $f(n){if(ks)return ks.test(n);for(let t=0;t<n.
length;t++){let e=n[t];if(/\w/.test(e)||e>"\x80"&&(e.toUpperCase()!=e.toLowerCase()||Kf.test(e)))return!0}return!1}function Uf(n){
return t=>{if(!/\S/.test(t))return Ot.Space;if($f(t))return Ot.Word;for(let e=0;e<n.length;e++)if(t.indexOf(n[e])>-1)return Ot.
Word;return Ot.Other}}var _=class n{constructor(t,e,i,s,r,o){this.config=t,this.doc=e,this.selection=i,this.values=s,this.
status=t.statusTemplate.slice(),this.computeSlot=r,o&&(o._state=this);for(let l=0;l<this.config.dynamicSlots.length;l++)
ni(this,l<<1);this.computeSlot=null}field(t,e=!0){let i=this.config.address[t.id];if(i==null){if(e)throw new RangeError(
"Field is not present in this state");return}return ni(this,i),on(this,i)}update(...t){return _o(this,t,!0)}applyTransaction(t){
let e=this.config,{base:i,compartments:s}=e;for(let l of t.effects)l.is(sn.reconfigure)?(e&&(s=new Map,e.compartments.forEach(
(a,f)=>s.set(f,a)),e=null),s.set(l.value.compartment,l.value.extension)):l.is(K.reconfigure)?(e=null,i=l.value):l.is(K.appendConfig)&&
(e=null,i=He(i).concat(l.value));let r;e?r=t.startState.values.slice():(e=rn.resolve(i,s,this),r=new n(e,this.doc,this.selection,
e.dynamicSlots.map(()=>null),(a,f)=>f.reconfigure(a,this),null).values);let o=t.startState.facet(ms)?t.newSelection:t.newSelection.
asSingle();new n(e,t.newDoc,o,r,(l,a)=>a.update(l,t),t)}replaceSelection(t){return typeof t=="string"&&(t=this.toText(t)),
this.changeByRange(e=>({changes:{from:e.from,to:e.to,insert:t},range:C.cursor(e.from+t.length)}))}changeByRange(t){let e=this.
selection,i=t(e.ranges[0]),s=this.changes(i.changes),r=[i.range],o=He(i.effects);for(let l=1;l<e.ranges.length;l++){let a=t(
e.ranges[l]),f=this.changes(a.changes),h=f.map(s);for(let u=0;u<l;u++)r[u]=r[u].map(h);let c=s.mapDesc(f,!0);r.push(a.range.
map(c)),s=s.compose(h),o=K.mapEffects(o,h).concat(K.mapEffects(He(a.effects),c))}return{changes:s,selection:C.create(r,e.
mainIndex),effects:o}}changes(t=[]){return t instanceof ft?t:ft.of(t,this.doc.length,this.facet(n.lineSeparator))}toText(t){
return z.of(t.split(this.facet(n.lineSeparator)||cs))}sliceDoc(t=0,e=this.doc.length){return this.doc.sliceString(t,e,this.
lineBreak)}facet(t){let e=this.config.address[t.id];return e==null?t.default:(ni(this,e),on(this,e))}toJSON(t){let e={doc:this.
sliceDoc(),selection:this.selection.toJSON()};if(t)for(let i in t){let s=t[i];s instanceof rt&&this.config.address[s.id]!=
null&&(e[i]=s.spec.toJSON(this.field(t[i]),this))}return e}static fromJSON(t,e={},i){if(!t||typeof t.doc!="string")throw new RangeError(
"Invalid JSON representation for EditorState");let s=[];if(i){for(let r in i)if(Object.prototype.hasOwnProperty.call(t,r)){
let o=i[r],l=t[r];s.push(o.init(a=>o.spec.fromJSON(l,a)))}}return n.create({doc:t.doc,selection:C.fromJSON(t.selection),
extensions:e.extensions?s.concat([e.extensions]):s})}static create(t={}){let e=rn.resolve(t.extensions||[],new Map),i=t.
doc instanceof z?t.doc:z.of((t.doc||"").split(e.staticFacet(n.lineSeparator)||cs)),s=t.selection?t.selection instanceof C?
t.selection:C.single(t.selection.anchor,t.selection.head):C.single(0);return Vo(s,i.length),e.staticFacet(ms)||(s=s.asSingle()),
new n(e,i,s,e.dynamicSlots.map(()=>null),(r,o)=>o.create(r),null)}get tabSize(){return this.facet(n.tabSize)}get lineBreak(){
return this.facet(n.lineSeparator)||`
`}get readOnly(){return this.facet($o)}phrase(t,...e){for(let i of this.facet(n.phrases))if(Object.prototype.hasOwnProperty.
call(i,t)){t=i[t];break}return e.length&&(t=t.replace(/\$(\$|\d*)/g,(i,s)=>{if(s=="$")return"$";let r=+(s||1);return!r||
r>e.length?i:e[r-1]})),t}languageDataAt(t,e,i=-1){let s=[];for(let r of this.facet(zo))for(let o of r(this,e,i))Object.prototype.
hasOwnProperty.call(o,t)&&s.push(o[t]);return s}charCategorizer(t){let e=this.languageDataAt("wordChars",t);return Uf(e.
length?e[0]:"")}wordAt(t){let{text:e,from:i,length:s}=this.doc.lineAt(t),r=this.charCategorizer(t),o=t-i,l=t-i;for(;o>0;){
let a=st(e,o,!1);if(r(e.slice(a,o))!=Ot.Word)break;o=a}for(;l<s;){let a=st(e,l);if(r(e.slice(l,a))!=Ot.Word)break;l=a}return o==
l?null:C.range(o+i,l+i)}};_.allowMultipleSelections=ms;_.tabSize=I.define({combine:n=>n.length?n[0]:4});_.lineSeparator=
Wo;_.readOnly=$o;_.phrases=I.define({compare(n,t){let e=Object.keys(n),i=Object.keys(t);return e.length==i.length&&e.every(
s=>n[s]==t[s])}});_.languageData=zo;_.changeFilter=qo;_.transactionFilter=jo;_.transactionExtender=Ko;sn.reconfigure=K.define();
function ai(n,t,e={}){let i={};for(let s of n)for(let r of Object.keys(s)){let o=s[r],l=i[r];if(l===void 0)i[r]=o;else if(!(l===
o||o===void 0))if(Object.hasOwnProperty.call(e,r))i[r]=e[r](l,o);else throw new Error("Config merge conflict for field "+
r)}for(let s in t)i[s]===void 0&&(i[s]=t[s]);return i}var Jt=class{eq(t){return this==t}range(t,e=t){return ri.create(t,
e,this)}};Jt.prototype.startSide=Jt.prototype.endSide=0;Jt.prototype.point=!1;Jt.prototype.mapMode=dt.TrackDel;function As(n,t){
return n==t||n.constructor==t.constructor&&n.eq(t)}var ri=class n{constructor(t,e,i){this.from=t,this.to=e,this.value=i}static create(t,e,i){
return new n(t,e,i)}};function ws(n,t){return n.from-t.from||n.value.startSide-t.value.startSide}var xs=class n{constructor(t,e,i,s){
this.from=t,this.to=e,this.value=i,this.maxPoint=s}get length(){return this.to[this.to.length-1]}findIndex(t,e,i,s=0){let r=i?
this.to:this.from;for(let o=s,l=r.length;;){if(o==l)return o;let a=o+l>>1,f=r[a]-t||(i?this.value[a].endSide:this.value[a].
startSide)-e;if(a==o)return f>=0?o:l;f>=0?l=a:o=a+1}}between(t,e,i,s){for(let r=this.findIndex(e,-1e9,!0),o=this.findIndex(
i,1e9,!1,r);r<o;r++)if(s(this.from[r]+t,this.to[r]+t,this.value[r])===!1)return!1}map(t,e){let i=[],s=[],r=[],o=-1,l=-1;
for(let a=0;a<this.value.length;a++){let f=this.value[a],h=this.from[a]+t,c=this.to[a]+t,u,d;if(h==c){let p=e.mapPos(h,f.
startSide,f.mapMode);if(p==null||(u=d=p,f.startSide!=f.endSide&&(d=e.mapPos(h,f.endSide),d<u)))continue}else if(u=e.mapPos(
h,f.startSide),d=e.mapPos(c,f.endSide),u>d||u==d&&f.startSide>0&&f.endSide<=0)continue;(d-u||f.endSide-f.startSide)<0||(o<
0&&(o=u),f.point&&(l=Math.max(l,d-u)),i.push(f),s.push(u-o),r.push(d-o))}return{mapped:i.length?new n(s,r,i,l):null,pos:o}}},
et=class n{constructor(t,e,i,s){this.chunkPos=t,this.chunk=e,this.nextLayer=i,this.maxPoint=s}static create(t,e,i,s){return new n(
t,e,i,s)}get length(){let t=this.chunk.length-1;return t<0?0:Math.max(this.chunkEnd(t),this.nextLayer.length)}get size(){
if(this.isEmpty)return 0;let t=this.nextLayer.size;for(let e of this.chunk)t+=e.value.length;return t}chunkEnd(t){return this.
chunkPos[t]+this.chunk[t].length}update(t){let{add:e=[],sort:i=!1,filterFrom:s=0,filterTo:r=this.length}=t,o=t.filter;if(e.
length==0&&!o)return this;if(i&&(e=e.slice().sort(ws)),this.isEmpty)return e.length?n.of(e):this;let l=new ln(this,null,
-1).goto(0),a=0,f=[],h=new Ve;for(;l.value||a<e.length;)if(a<e.length&&(l.from-e[a].from||l.startSide-e[a].value.startSide)>=
0){let c=e[a++];h.addInner(c.from,c.to,c.value)||f.push(c)}else l.rangeIndex==1&&l.chunkIndex<this.chunk.length&&(a==e.length||
this.chunkEnd(l.chunkIndex)<e[a].from)&&(!o||s>this.chunkEnd(l.chunkIndex)||r<this.chunkPos[l.chunkIndex])&&h.addChunk(this.
chunkPos[l.chunkIndex],this.chunk[l.chunkIndex])?l.nextChunk():((!o||s>l.to||r<l.from||o(l.from,l.to,l.value))&&(h.addInner(
l.from,l.to,l.value)||f.push(ri.create(l.from,l.to,l.value))),l.next());return h.finishInner(this.nextLayer.isEmpty&&!f.
length?n.empty:this.nextLayer.update({add:f,filter:o,filterFrom:s,filterTo:r}))}map(t){if(t.empty||this.isEmpty)return this;
let e=[],i=[],s=-1;for(let o=0;o<this.chunk.length;o++){let l=this.chunkPos[o],a=this.chunk[o],f=t.touchesRange(l,l+a.length);
if(f===!1)s=Math.max(s,a.maxPoint),e.push(a),i.push(t.mapPos(l));else if(f===!0){let{mapped:h,pos:c}=a.map(l,t);h&&(s=Math.
max(s,h.maxPoint),e.push(h),i.push(c))}}let r=this.nextLayer.map(t);return e.length==0?r:new n(i,e,r||n.empty,s)}between(t,e,i){
if(!this.isEmpty){for(let s=0;s<this.chunk.length;s++){let r=this.chunkPos[s],o=this.chunk[s];if(e>=r&&t<=r+o.length&&o.
between(r,t-r,e-r,i)===!1)return}this.nextLayer.between(t,e,i)}}iter(t=0){return oi.from([this]).goto(t)}get isEmpty(){return this.
nextLayer==this}static iter(t,e=0){return oi.from(t).goto(e)}static compare(t,e,i,s,r=-1){let o=t.filter(c=>c.maxPoint>0||
!c.isEmpty&&c.maxPoint>=r),l=e.filter(c=>c.maxPoint>0||!c.isEmpty&&c.maxPoint>=r),a=Po(o,l,i),f=new ge(o,a,r),h=new ge(l,
a,r);i.iterGaps((c,u,d)=>Ro(f,c,h,u,d,s)),i.empty&&i.length==0&&Ro(f,0,h,0,0,s)}static eq(t,e,i=0,s){s==null&&(s=999999999);
let r=t.filter(h=>!h.isEmpty&&e.indexOf(h)<0),o=e.filter(h=>!h.isEmpty&&t.indexOf(h)<0);if(r.length!=o.length)return!1;if(!r.
length)return!0;let l=Po(r,o),a=new ge(r,l,0).goto(i),f=new ge(o,l,0).goto(i);for(;;){if(a.to!=f.to||!Ss(a.active,f.active)||
a.point&&(!f.point||!As(a.point,f.point)))return!1;if(a.to>s)return!0;a.next(),f.next()}}static spans(t,e,i,s,r=-1){let o=new ge(
t,null,r).goto(e),l=e,a=o.openStart;for(;;){let f=Math.min(o.to,i);if(o.point){let h=o.activeForPoint(o.to),c=o.pointFrom<
e?h.length+1:o.point.startSide<0?h.length:Math.min(h.length,a);s.point(l,f,o.point,h,c,o.pointRank),a=Math.min(o.openEnd(
f),h.length)}else f>l&&(s.span(l,f,o.active,a),a=o.openEnd(f));if(o.to>i)return a+(o.point&&o.to>i?1:0);l=o.to,o.next()}}static of(t,e=!1){
let i=new Ve;for(let s of t instanceof ri?[t]:e?_f(t):t)i.add(s.from,s.to,s.value);return i.finish()}static join(t){if(!t.
length)return n.empty;let e=t[t.length-1];for(let i=t.length-2;i>=0;i--)for(let s=t[i];s!=n.empty;s=s.nextLayer)e=new n(
s.chunkPos,s.chunk,e,Math.max(s.maxPoint,e.maxPoint));return e}};et.empty=new et([],[],null,-1);function _f(n){if(n.length>
1)for(let t=n[0],e=1;e<n.length;e++){let i=n[e];if(ws(t,i)>0)return n.slice().sort(ws);t=i}return n}et.empty.nextLayer=et.
empty;var Ve=class n{finishChunk(t){this.chunks.push(new xs(this.from,this.to,this.value,this.maxPoint)),this.chunkPos.push(
this.chunkStart),this.chunkStart=-1,this.setMaxPoint=Math.max(this.setMaxPoint,this.maxPoint),this.maxPoint=-1,t&&(this.
from=[],this.to=[],this.value=[])}constructor(){this.chunks=[],this.chunkPos=[],this.chunkStart=-1,this.last=null,this.lastFrom=
-1e9,this.lastTo=-1e9,this.from=[],this.to=[],this.value=[],this.maxPoint=-1,this.setMaxPoint=-1,this.nextLayer=null}add(t,e,i){
this.addInner(t,e,i)||(this.nextLayer||(this.nextLayer=new n)).add(t,e,i)}addInner(t,e,i){let s=t-this.lastTo||i.startSide-
this.last.endSide;if(s<=0&&(t-this.lastFrom||i.startSide-this.last.startSide)<0)throw new Error("Ranges must be added so\
rted by `from` position and `startSide`");return s<0?!1:(this.from.length==250&&this.finishChunk(!0),this.chunkStart<0&&
(this.chunkStart=t),this.from.push(t-this.chunkStart),this.to.push(e-this.chunkStart),this.last=i,this.lastFrom=t,this.lastTo=
e,this.value.push(i),i.point&&(this.maxPoint=Math.max(this.maxPoint,e-t)),!0)}addChunk(t,e){if((t-this.lastTo||e.value[0].
startSide-this.last.endSide)<0)return!1;this.from.length&&this.finishChunk(!0),this.setMaxPoint=Math.max(this.setMaxPoint,
e.maxPoint),this.chunks.push(e),this.chunkPos.push(t);let i=e.value.length-1;return this.last=e.value[i],this.lastFrom=e.
from[i]+t,this.lastTo=e.to[i]+t,!0}finish(){return this.finishInner(et.empty)}finishInner(t){if(this.from.length&&this.finishChunk(
!1),this.chunks.length==0)return t;let e=et.create(this.chunkPos,this.chunks,this.nextLayer?this.nextLayer.finishInner(t):
t,this.setMaxPoint);return this.from=null,e}};function Po(n,t,e){let i=new Map;for(let r of n)for(let o=0;o<r.chunk.length;o++)
r.chunk[o].maxPoint<=0&&i.set(r.chunk[o],r.chunkPos[o]);let s=new Set;for(let r of t)for(let o=0;o<r.chunk.length;o++){let l=i.
get(r.chunk[o]);l!=null&&(e?e.mapPos(l):l)==r.chunkPos[o]&&!e?.touchesRange(l,l+r.chunk[o].length)&&s.add(r.chunk[o])}return s}
var ln=class{constructor(t,e,i,s=0){this.layer=t,this.skip=e,this.minPoint=i,this.rank=s}get startSide(){return this.value?
this.value.startSide:0}get endSide(){return this.value?this.value.endSide:0}goto(t,e=-1e9){return this.chunkIndex=this.rangeIndex=
0,this.gotoInner(t,e,!1),this}gotoInner(t,e,i){for(;this.chunkIndex<this.layer.chunk.length;){let s=this.layer.chunk[this.
chunkIndex];if(!(this.skip&&this.skip.has(s)||this.layer.chunkEnd(this.chunkIndex)<t||s.maxPoint<this.minPoint))break;this.
chunkIndex++,i=!1}if(this.chunkIndex<this.layer.chunk.length){let s=this.layer.chunk[this.chunkIndex].findIndex(t-this.layer.
chunkPos[this.chunkIndex],e,!0);(!i||this.rangeIndex<s)&&this.setRangeIndex(s)}this.next()}forward(t,e){(this.to-t||this.
endSide-e)<0&&this.gotoInner(t,e,!0)}next(){for(;;)if(this.chunkIndex==this.layer.chunk.length){this.from=this.to=1e9,this.
value=null;break}else{let t=this.layer.chunkPos[this.chunkIndex],e=this.layer.chunk[this.chunkIndex],i=t+e.from[this.rangeIndex];
if(this.from=i,this.to=t+e.to[this.rangeIndex],this.value=e.value[this.rangeIndex],this.setRangeIndex(this.rangeIndex+1),
this.minPoint<0||this.value.point&&this.to-this.from>=this.minPoint)break}}setRangeIndex(t){if(t==this.layer.chunk[this.
chunkIndex].value.length){if(this.chunkIndex++,this.skip)for(;this.chunkIndex<this.layer.chunk.length&&this.skip.has(this.
layer.chunk[this.chunkIndex]);)this.chunkIndex++;this.rangeIndex=0}else this.rangeIndex=t}nextChunk(){this.chunkIndex++,
this.rangeIndex=0,this.next()}compare(t){return this.from-t.from||this.startSide-t.startSide||this.rank-t.rank||this.to-
t.to||this.endSide-t.endSide}},oi=class n{constructor(t){this.heap=t}static from(t,e=null,i=-1){let s=[];for(let r=0;r<t.
length;r++)for(let o=t[r];!o.isEmpty;o=o.nextLayer)o.maxPoint>=i&&s.push(new ln(o,e,i,r));return s.length==1?s[0]:new n(
s)}get startSide(){return this.value?this.value.startSide:0}goto(t,e=-1e9){for(let i of this.heap)i.goto(t,e);for(let i=this.
heap.length>>1;i>=0;i--)hs(this.heap,i);return this.next(),this}forward(t,e){for(let i of this.heap)i.forward(t,e);for(let i=this.
heap.length>>1;i>=0;i--)hs(this.heap,i);(this.to-t||this.value.endSide-e)<0&&this.next()}next(){if(this.heap.length==0)this.
from=this.to=1e9,this.value=null,this.rank=-1;else{let t=this.heap[0];this.from=t.from,this.to=t.to,this.value=t.value,this.
rank=t.rank,t.value&&t.next(),hs(this.heap,0)}}};function hs(n,t){for(let e=n[t];;){let i=(t<<1)+1;if(i>=n.length)break;
let s=n[i];if(i+1<n.length&&s.compare(n[i+1])>=0&&(s=n[i+1],i++),e.compare(s)<0)break;n[i]=e,n[t]=s,t=i}}var ge=class{constructor(t,e,i){
this.minPoint=i,this.active=[],this.activeTo=[],this.activeRank=[],this.minActive=-1,this.point=null,this.pointFrom=0,this.
pointRank=0,this.to=-1e9,this.endSide=0,this.openStart=-1,this.cursor=oi.from(t,e,i)}goto(t,e=-1e9){return this.cursor.goto(
t,e),this.active.length=this.activeTo.length=this.activeRank.length=0,this.minActive=-1,this.to=t,this.endSide=e,this.openStart=
-1,this.next(),this}forward(t,e){for(;this.minActive>-1&&(this.activeTo[this.minActive]-t||this.active[this.minActive].endSide-
e)<0;)this.removeActive(this.minActive);this.cursor.forward(t,e)}removeActive(t){Ji(this.active,t),Ji(this.activeTo,t),Ji(
this.activeRank,t),this.minActive=Io(this.active,this.activeTo)}addActive(t){let e=0,{value:i,to:s,rank:r}=this.cursor;for(;e<
this.activeRank.length&&(r-this.activeRank[e]||s-this.activeTo[e])>0;)e++;Qi(this.active,e,i),Qi(this.activeTo,e,s),Qi(this.
activeRank,e,r),t&&Qi(t,e,this.cursor.from),this.minActive=Io(this.active,this.activeTo)}next(){let t=this.to,e=this.point;
this.point=null;let i=this.openStart<0?[]:null;for(;;){let s=this.minActive;if(s>-1&&(this.activeTo[s]-this.cursor.from||
this.active[s].endSide-this.cursor.startSide)<0){if(this.activeTo[s]>t){this.to=this.activeTo[s],this.endSide=this.active[s].
endSide;break}this.removeActive(s),i&&Ji(i,s)}else if(this.cursor.value)if(this.cursor.from>t){this.to=this.cursor.from,
this.endSide=this.cursor.startSide;break}else{let r=this.cursor.value;if(!r.point)this.addActive(i),this.cursor.next();else if(e&&
this.cursor.to==this.to&&this.cursor.from<this.cursor.to)this.cursor.next();else{this.point=r,this.pointFrom=this.cursor.
from,this.pointRank=this.cursor.rank,this.to=this.cursor.to,this.endSide=r.endSide,this.cursor.next(),this.forward(this.
to,this.endSide);break}}else{this.to=this.endSide=1e9;break}}if(i){this.openStart=0;for(let s=i.length-1;s>=0&&i[s]<t;s--)
this.openStart++}}activeForPoint(t){if(!this.active.length)return this.active;let e=[];for(let i=this.active.length-1;i>=
0&&!(this.activeRank[i]<this.pointRank);i--)(this.activeTo[i]>t||this.activeTo[i]==t&&this.active[i].endSide>=this.point.
endSide)&&e.push(this.active[i]);return e.reverse()}openEnd(t){let e=0;for(let i=this.activeTo.length-1;i>=0&&this.activeTo[i]>
t;i--)e++;return e}};function Ro(n,t,e,i,s,r){n.goto(t),e.goto(i);let o=i+s,l=i,a=i-t,f=!!r.boundChange;for(let h=!1;;){
let c=n.to+a-e.to,u=c||n.endSide-e.endSide,d=u<0?n.to+a:e.to,p=Math.min(d,o);if(n.point||e.point?(n.point&&e.point&&As(n.
point,e.point)&&Ss(n.activeForPoint(n.to),e.activeForPoint(e.to))||r.comparePoint(l,p,n.point,e.point),h=!1):(h&&r.boundChange(
l),p>l&&!Ss(n.active,e.active)&&r.compareRange(l,p,n.active,e.active),f&&p<o&&(c||n.openEnd(d)!=e.openEnd(d))&&(h=!0)),d>
o)break;l=d,u<=0&&n.next(),u>=0&&e.next()}}function Ss(n,t){if(n.length!=t.length)return!1;for(let e=0;e<n.length;e++)if(n[e]!=
t[e]&&!As(n[e],t[e]))return!1;return!0}function Ji(n,t){for(let e=t,i=n.length-1;e<i;e++)n[e]=n[e+1];n.pop()}function Qi(n,t,e){
for(let i=n.length-1;i>=t;i--)n[i+1]=n[i];n[t]=e}function Io(n,t){let e=-1,i=1e9;for(let s=0;s<t.length;s++)(t[s]-i||n[s].
endSide-n[e].endSide)<0&&(e=s,i=t[s]);return e}function ke(n,t,e=n.length){let i=0;for(let s=0;s<e&&s<n.length;)n.charCodeAt(
s)==9?(i+=t-i%t,s++):(i++,s=st(n,s));return i}function Go(n,t,e,i){for(let s=0,r=0;;){if(r>=t)return s;if(s==n.length)break;
r+=n.charCodeAt(s)==9?e-r%e:1,s=st(n,s)}return i===!0?-1:n.length}var Xo=typeof Symbol>"u"?"__\u037C":Symbol.for("\u037C"),Ms=typeof Symbol>"u"?"__styleSet"+Math.floor(Math.random()*1e8):
Symbol("styleSet"),Yo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:{},vt=class{constructor(t,e){this.rules=
[];let{finish:i}=e||{};function s(o){return/^@/.test(o)?[o]:o.split(/,\s*/)}function r(o,l,a,f){let h=[],c=/^@(\w+)\b/.exec(
o[0]),u=c&&c[1]=="keyframes";if(c&&l==null)return a.push(o[0]+";");for(let d in l){let p=l[d];if(/&/.test(d))r(d.split(/,\s*/).
map(g=>o.map(y=>g.replace(/&/,y))).reduce((g,y)=>g.concat(y)),p,a);else if(p&&typeof p=="object"){if(!c)throw new RangeError(
"The value of a property ("+d+") should be a primitive value.");r(s(d),p,h,u)}else p!=null&&h.push(d.replace(/_.*/,"").replace(
/[A-Z]/g,g=>"-"+g.toLowerCase())+": "+p+";")}(h.length||u)&&a.push((i&&!c&&!f?o.map(i):o).join(", ")+" {"+h.join(" ")+"}")}
for(let o in t)r(s(o),t[o],this.rules)}getRules(){return this.rules.join(`
`)}static newName(){let t=Yo[Xo]||1;return Yo[Xo]=t+1,"\u037C"+t.toString(36)}static mount(t,e,i){let s=t[Ms],r=i&&i.nonce;
s?r&&s.setNonce(r):s=new Ds(t,r),s.mount(Array.isArray(e)?e:[e],t)}},Jo=new Map,Ds=class{constructor(t,e){let i=t.ownerDocument||
t,s=i.defaultView;if(!t.head&&t.adoptedStyleSheets&&s.CSSStyleSheet){let r=Jo.get(i);if(r)return t[Ms]=r;this.sheet=new s.
CSSStyleSheet,Jo.set(i,this)}else this.styleTag=i.createElement("style"),e&&this.styleTag.setAttribute("nonce",e);this.modules=
[],t[Ms]=this}mount(t,e){let i=this.sheet,s=0,r=0,o=!1;for(let l=0;l<t.length;l++){let a=t[l],f=this.modules.indexOf(a);
if(f<r&&f>-1&&(this.modules.splice(f,1),o=!0,r--,f=-1),f==-1){if(this.modules.splice(r++,0,a),o=!0,i)for(let h=0;h<a.rules.
length;h++)i.insertRule(a.rules[h],s++)}else{for(;r<f;)s+=this.modules[r++].rules.length;s+=a.rules.length,r++}}if(i)e.adoptedStyleSheets.
indexOf(this.sheet)<0&&(e.adoptedStyleSheets=[this.sheet,...e.adoptedStyleSheets]);else{if(o){let a="";for(let f=0;f<this.
modules.length;f++)a+=this.modules[f].getRules()+`
`;this.styleTag.textContent=a}let l=e.head||e;this.styleTag.parentNode!=l&&l.insertBefore(this.styleTag,l.firstChild)}}setNonce(t){
this.styleTag&&this.styleTag.getAttribute("nonce")!=t&&this.styleTag.setAttribute("nonce",t)}};var Qt={8:"Backspace",9:"Tab",10:"Enter",12:"NumLock",13:"Enter",16:"Shift",17:"Control",18:"Alt",20:"CapsLock",27:"Esca\
pe",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",44:"P\
rintScreen",45:"Insert",46:"Delete",59:";",61:"=",91:"Meta",92:"Meta",106:"*",107:"+",108:",",109:"-",110:".",111:"/",144:"\
NumLock",145:"ScrollLock",160:"Shift",161:"Shift",162:"Control",163:"Control",164:"Alt",165:"Alt",173:"-",186:";",187:"=",
188:",",189:"-",190:".",191:"/",192:"`",219:"[",220:"\\",221:"]",222:"'"},ze={48:")",49:"!",50:"@",51:"#",52:"$",53:"%",
54:"^",55:"&",56:"*",57:"(",59:":",61:"+",173:"_",186:":",187:"+",188:"<",189:"_",190:">",191:"?",192:"~",219:"{",220:"|",
221:"}",222:'"'},Gf=typeof navigator<"u"&&/Mac/.test(navigator.platform),Xf=typeof navigator<"u"&&/MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.
exec(navigator.userAgent);for(it=0;it<10;it++)Qt[48+it]=Qt[96+it]=String(it);var it;for(it=1;it<=24;it++)Qt[it+111]="F"+
it;var it;for(it=65;it<=90;it++)Qt[it]=String.fromCharCode(it+32),ze[it]=String.fromCharCode(it);var it;for(an in Qt)ze.
hasOwnProperty(an)||(ze[an]=Qt[an]);var an;function Qo(n){var t=Gf&&n.metaKey&&n.shiftKey&&!n.ctrlKey&&!n.altKey||Xf&&n.
shiftKey&&n.key&&n.key.length==1||n.key=="Unidentified",e=!t&&n.key||(n.shiftKey?ze:Qt)[n.keyCode]||n.key||"Unidentified";
return e=="Esc"&&(e="Escape"),e=="Del"&&(e="Delete"),e=="Left"&&(e="ArrowLeft"),e=="Up"&&(e="ArrowUp"),e=="Right"&&(e="A\
rrowRight"),e=="Down"&&(e="ArrowDown"),e}var ct=typeof navigator<"u"?navigator:{userAgent:"",vendor:"",platform:""},Bs=typeof document<"u"?document:{documentElement:{
style:{}}},Ps=/Edge\/(\d+)/.exec(ct.userAgent),Bl=/MSIE \d/.test(ct.userAgent),Rs=/Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.
exec(ct.userAgent),Bn=!!(Bl||Rs||Ps),Zo=!Bn&&/gecko\/(\d+)/i.test(ct.userAgent),Ts=!Bn&&/Chrome\/(\d+)/.exec(ct.userAgent),
tl="webkitFontSmoothing"in Bs.documentElement.style,Is=!Bn&&/Apple Computer/.test(ct.vendor),el=Is&&(/Mobile\/\w+/.test(
ct.userAgent)||ct.maxTouchPoints>2),E={mac:el||/Mac/.test(ct.platform),windows:/Win/.test(ct.platform),linux:/Linux|X11/.
test(ct.platform),ie:Bn,ie_version:Bl?Bs.documentMode||6:Rs?+Rs[1]:Ps?+Ps[1]:0,gecko:Zo,gecko_version:Zo?+(/Firefox\/(\d+)/.
exec(ct.userAgent)||[0,0])[1]:0,chrome:!!Ts,chrome_version:Ts?+Ts[1]:0,ios:el,android:/Android\b/.test(ct.userAgent),webkit:tl,
webkit_version:tl?+(/\bAppleWebKit\/(\d+)/.exec(ct.userAgent)||[0,0])[1]:0,safari:Is,safari_version:Is?+(/\bVersion\/(\d+(\.\d+)?)/.
exec(ct.userAgent)||[0,0])[1]:0,tabSize:Bs.documentElement.style.tabSize!=null?"tab-size":"-moz-tab-size"};function yi(n){
let t;return n.nodeType==11?t=n.getSelection?n:n.ownerDocument:t=n,t.getSelection()}function Ns(n,t){return t?n==t||n.contains(
t.nodeType!=1?t.parentNode:t):!1}function bn(n,t){if(!t.anchorNode)return!1;try{return Ns(n,t.anchorNode)}catch{return!1}}
function Ke(n){return n.nodeType==3?ve(n,0,n.nodeValue.length).getClientRects():n.nodeType==1?n.getClientRects():[]}function ui(n,t,e,i){
return e?il(n,t,e,i,-1)||il(n,t,e,i,1):!1}function Se(n){for(var t=0;;t++)if(n=n.previousSibling,!n)return t}function xn(n){
return n.nodeType==1&&/^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(n.nodeName)}function il(n,t,e,i,s){for(;;){
if(n==e&&t==i)return!0;if(t==(s<0?0:qt(n))){if(n.nodeName=="DIV")return!1;let r=n.parentNode;if(!r||r.nodeType!=1)return!1;
t=Se(n)+(s<0?0:1),n=r}else if(n.nodeType==1){if(n=n.childNodes[t+(s<0?-1:0)],n.nodeType==1&&n.contentEditable=="false")return!1;
t=s<0?qt(n):0}else return!1}}function qt(n){return n.nodeType==3?n.nodeValue.length:n.childNodes.length}function Mi(n,t){
let e=t?n.left:n.right;return{left:e,right:e,top:n.top,bottom:n.bottom}}function Yf(n){let t=n.visualViewport;return t?{
left:0,right:t.width,top:0,bottom:t.height}:{left:0,right:n.innerWidth,top:0,bottom:n.innerHeight}}function Pl(n,t){let e=t.
width/n.offsetWidth,i=t.height/n.offsetHeight;return(e>.995&&e<1.005||!isFinite(e)||Math.abs(t.width-n.offsetWidth)<1)&&
(e=1),(i>.995&&i<1.005||!isFinite(i)||Math.abs(t.height-n.offsetHeight)<1)&&(i=1),{scaleX:e,scaleY:i}}function Jf(n,t,e,i,s,r,o,l){
let a=n.ownerDocument,f=a.defaultView||window;for(let h=n,c=!1;h&&!c;)if(h.nodeType==1){let u,d=h==a.body,p=1,g=1;if(d)u=
Yf(f);else{if(/^(fixed|sticky)$/.test(getComputedStyle(h).position)&&(c=!0),h.scrollHeight<=h.clientHeight&&h.scrollWidth<=
h.clientWidth){h=h.assignedSlot||h.parentNode;continue}let M=h.getBoundingClientRect();({scaleX:p,scaleY:g}=Pl(h,M)),u={
left:M.left,right:M.left+h.clientWidth*p,top:M.top,bottom:M.top+h.clientHeight*g}}let y=0,w=0;if(s=="nearest")t.top<u.top?
(w=t.top-(u.top+o),e>0&&t.bottom>u.bottom+w&&(w=t.bottom-u.bottom+o)):t.bottom>u.bottom&&(w=t.bottom-u.bottom+o,e<0&&t.top-
w<u.top&&(w=t.top-(u.top+o)));else{let M=t.bottom-t.top,L=u.bottom-u.top;w=(s=="center"&&M<=L?t.top+M/2-L/2:s=="start"||
s=="center"&&e<0?t.top-o:t.bottom-L+o)-u.top}if(i=="nearest"?t.left<u.left?(y=t.left-(u.left+r),e>0&&t.right>u.right+y&&
(y=t.right-u.right+r)):t.right>u.right&&(y=t.right-u.right+r,e<0&&t.left<u.left+y&&(y=t.left-(u.left+r))):y=(i=="center"?
t.left+(t.right-t.left)/2-(u.right-u.left)/2:i=="start"==l?t.left-r:t.right-(u.right-u.left)+r)-u.left,y||w)if(d)f.scrollBy(
y,w);else{let M=0,L=0;if(w){let B=h.scrollTop;h.scrollTop+=w/g,L=(h.scrollTop-B)*g}if(y){let B=h.scrollLeft;h.scrollLeft+=
y/p,M=(h.scrollLeft-B)*p}t={left:t.left-M,top:t.top-L,right:t.right-M,bottom:t.bottom-L},M&&Math.abs(M-y)<1&&(i="nearest"),
L&&Math.abs(L-w)<1&&(s="nearest")}if(d)break;(t.top<u.top||t.bottom>u.bottom||t.left<u.left||t.right>u.right)&&(t={left:Math.
max(t.left,u.left),right:Math.min(t.right,u.right),top:Math.max(t.top,u.top),bottom:Math.min(t.bottom,u.bottom)}),h=h.assignedSlot||
h.parentNode}else if(h.nodeType==11)h=h.host;else break}function Qf(n){let t=n.ownerDocument,e,i;for(let s=n.parentNode;s&&
!(s==t.body||e&&i);)if(s.nodeType==1)!i&&s.scrollHeight>s.clientHeight&&(i=s),!e&&s.scrollWidth>s.clientWidth&&(e=s),s=s.
assignedSlot||s.parentNode;else if(s.nodeType==11)s=s.host;else break;return{x:e,y:i}}var Hs=class{constructor(){this.anchorNode=
null,this.anchorOffset=0,this.focusNode=null,this.focusOffset=0}eq(t){return this.anchorNode==t.anchorNode&&this.anchorOffset==
t.anchorOffset&&this.focusNode==t.focusNode&&this.focusOffset==t.focusOffset}setRange(t){let{anchorNode:e,focusNode:i}=t;
this.set(e,Math.min(t.anchorOffset,e?qt(e):0),i,Math.min(t.focusOffset,i?qt(i):0))}set(t,e,i,s){this.anchorNode=t,this.anchorOffset=
e,this.focusNode=i,this.focusOffset=s}},we=null;E.safari&&E.safari_version>=26&&(we=!1);function Rl(n){if(n.setActive)return n.
setActive();if(we)return n.focus(we);let t=[];for(let e=n;e&&(t.push(e,e.scrollTop,e.scrollLeft),e!=e.ownerDocument);e=e.
parentNode);if(n.focus(we==null?{get preventScroll(){return we={preventScroll:!0},!0}}:void 0),!we){we=!1;for(let e=0;e<
t.length;){let i=t[e++],s=t[e++],r=t[e++];i.scrollTop!=s&&(i.scrollTop=s),i.scrollLeft!=r&&(i.scrollLeft=r)}}}var nl;function ve(n,t,e=t){
let i=nl||(nl=document.createRange());return i.setEnd(n,e),i.setStart(n,t),i}function je(n,t,e,i){let s={key:t,code:t,keyCode:e,
which:e,cancelable:!0};i&&({altKey:s.altKey,ctrlKey:s.ctrlKey,shiftKey:s.shiftKey,metaKey:s.metaKey}=i);let r=new KeyboardEvent(
"keydown",s);r.synthetic=!0,n.dispatchEvent(r);let o=new KeyboardEvent("keyup",s);return o.synthetic=!0,n.dispatchEvent(
o),r.defaultPrevented||o.defaultPrevented}function Zf(n){for(;n;){if(n&&(n.nodeType==9||n.nodeType==11&&n.host))return n;
n=n.assignedSlot||n.parentNode}return null}function Il(n){for(;n.attributes.length;)n.removeAttributeNode(n.attributes[0])}
function tc(n,t){let e=t.focusNode,i=t.focusOffset;if(!e||t.anchorNode!=e||t.anchorOffset!=i)return!1;for(i=Math.min(i,qt(
e));;)if(i){if(e.nodeType!=1)return!1;let s=e.childNodes[i-1];s.contentEditable=="false"?i--:(e=s,i=qt(e))}else{if(e==n)
return!0;i=Se(e),e=e.parentNode}}function Nl(n){return n.scrollTop>Math.max(1,n.scrollHeight-n.clientHeight-4)}function Hl(n,t){
for(let e=n,i=t;;){if(e.nodeType==3&&i>0)return{node:e,offset:i};if(e.nodeType==1&&i>0){if(e.contentEditable=="false")return null;
e=e.childNodes[i-1],i=qt(e)}else if(e.parentNode&&!xn(e))i=Se(e),e=e.parentNode;else return null}}function Fl(n,t){for(let e=n,
i=t;;){if(e.nodeType==3&&i<e.nodeValue.length)return{node:e,offset:i};if(e.nodeType==1&&i<e.childNodes.length){if(e.contentEditable==
"false")return null;e=e.childNodes[i],i=0}else if(e.parentNode&&!xn(e))i=Se(e)+1,e=e.parentNode;else return null}}var ut=class n{constructor(t,e,i=!0){
this.node=t,this.offset=e,this.precise=i}static before(t,e){return new n(t.parentNode,Se(t),e)}static after(t,e){return new n(
t.parentNode,Se(t)+1,e)}},ur=[],U=class n{constructor(){this.parent=null,this.dom=null,this.flags=2}get overrideDOMText(){
return null}get posAtStart(){return this.parent?this.parent.posBefore(this):0}get posAtEnd(){return this.posAtStart+this.
length}posBefore(t){let e=this.posAtStart;for(let i of this.children){if(i==t)return e;e+=i.length+i.breakAfter}throw new RangeError(
"Invalid child in posBefore")}posAfter(t){return this.posBefore(t)+t.length}sync(t,e){if(this.flags&2){let i=this.dom,s=null,
r;for(let o of this.children){if(o.flags&7){if(!o.dom&&(r=s?s.nextSibling:i.firstChild)){let l=n.get(r);(!l||!l.parent&&
l.canReuseDOM(o))&&o.reuseDOM(r)}o.sync(t,e),o.flags&=-8}if(r=s?s.nextSibling:i.firstChild,e&&!e.written&&e.node==i&&r!=
o.dom&&(e.written=!0),o.dom.parentNode==i)for(;r&&r!=o.dom;)r=sl(r);else i.insertBefore(o.dom,r);s=o.dom}for(r=s?s.nextSibling:
i.firstChild,r&&e&&e.node==i&&(e.written=!0);r;)r=sl(r)}else if(this.flags&1)for(let i of this.children)i.flags&7&&(i.sync(
t,e),i.flags&=-8)}reuseDOM(t){}localPosFromDOM(t,e){let i;if(t==this.dom)i=this.dom.childNodes[e];else{let s=qt(t)==0?0:
e==0?-1:1;for(;;){let r=t.parentNode;if(r==this.dom)break;s==0&&r.firstChild!=r.lastChild&&(t==r.firstChild?s=-1:s=1),t=
r}s<0?i=t:i=t.nextSibling}if(i==this.dom.firstChild)return 0;for(;i&&!n.get(i);)i=i.nextSibling;if(!i)return this.length;
for(let s=0,r=0;;s++){let o=this.children[s];if(o.dom==i)return r;r+=o.length+o.breakAfter}}domBoundsAround(t,e,i=0){let s=-1,
r=-1,o=-1,l=-1;for(let a=0,f=i,h=i;a<this.children.length;a++){let c=this.children[a],u=f+c.length;if(f<t&&u>e)return c.
domBoundsAround(t,e,f);if(u>=t&&s==-1&&(s=a,r=f),f>e&&c.dom.parentNode==this.dom){o=a,l=h;break}h=u,f=u+c.breakAfter}return{
from:r,to:l<0?i+this.length:l,startDOM:(s?this.children[s-1].dom.nextSibling:null)||this.dom.firstChild,endDOM:o<this.children.
length&&o>=0?this.children[o].dom:null}}markDirty(t=!1){this.flags|=2,this.markParentsDirty(t)}markParentsDirty(t){for(let e=this.
parent;e;e=e.parent){if(t&&(e.flags|=2),e.flags&1)return;e.flags|=1,t=!1}}setParent(t){this.parent!=t&&(this.parent=t,this.
flags&7&&this.markParentsDirty(!0))}setDOM(t){this.dom!=t&&(this.dom&&(this.dom.cmView=null),this.dom=t,t.cmView=this)}get rootView(){
for(let t=this;;){let e=t.parent;if(!e)return t;t=e}}replaceChildren(t,e,i=ur){this.markDirty();for(let s=t;s<e;s++){let r=this.
children[s];r.parent==this&&i.indexOf(r)<0&&r.destroy()}i.length<250?this.children.splice(t,e-t,...i):this.children=[].concat(
this.children.slice(0,t),i,this.children.slice(e));for(let s=0;s<i.length;s++)i[s].setParent(this)}ignoreMutation(t){return!1}ignoreEvent(t){
return!1}childCursor(t=this.length){return new Sn(this.children,t,this.children.length)}childPos(t,e=1){return this.childCursor().
findPos(t,e)}toString(){let t=this.constructor.name.replace("View","");return t+(this.children.length?"("+this.children.
join()+")":this.length?"["+(t=="Text"?this.text:this.length)+"]":"")+(this.breakAfter?"#":"")}static get(t){return t.cmView}get isEditable(){
return!0}get isWidget(){return!1}get isHidden(){return!1}merge(t,e,i,s,r,o){return!1}become(t){return!1}canReuseDOM(t){return t.
constructor==this.constructor&&!((this.flags|t.flags)&8)}getSide(){return 0}destroy(){for(let t of this.children)t.parent==
this&&t.destroy();this.parent=null}};U.prototype.breakAfter=0;function sl(n){let t=n.nextSibling;return n.parentNode.removeChild(
n),t}var Sn=class{constructor(t,e,i){this.children=t,this.pos=e,this.i=i,this.off=0}findPos(t,e=1){for(;;){if(t>this.pos||
t==this.pos&&(e>0||this.i==0||this.children[this.i-1].breakAfter))return this.off=t-this.pos,this;let i=this.children[--this.
i];this.pos-=i.length+i.breakAfter}}};function Vl(n,t,e,i,s,r,o,l,a){let{children:f}=n,h=f.length?f[t]:null,c=r.length?r[r.
length-1]:null,u=c?c.breakAfter:o;if(!(t==i&&h&&!o&&!u&&r.length<2&&h.merge(e,s,r.length?c:null,e==0,l,a))){if(i<f.length){
let d=f[i];d&&(s<d.length||d.breakAfter&&c?.breakAfter)?(t==i&&(d=d.split(s),s=0),!u&&c&&d.merge(0,s,c,!0,0,a)?r[r.length-
1]=d:((s||d.children.length&&!d.children[0].length)&&d.merge(0,s,null,!1,0,a),r.push(d))):d?.breakAfter&&(c?c.breakAfter=
1:o=1),i++}for(h&&(h.breakAfter=o,e>0&&(!o&&r.length&&h.merge(e,h.length,r[0],!1,l,0)?h.breakAfter=r.shift().breakAfter:
(e<h.length||h.children.length&&h.children[h.children.length-1].length==0)&&h.merge(e,h.length,null,!1,l,0),t++));t<i&&r.
length;)if(f[i-1].become(r[r.length-1]))i--,r.pop(),a=r.length?0:l;else if(f[t].become(r[0]))t++,r.shift(),l=r.length?0:
a;else break;!r.length&&t&&i<f.length&&!f[t-1].breakAfter&&f[i].merge(0,0,f[t-1],!1,l,a)&&t--,(t<i||r.length)&&n.replaceChildren(
t,i,r)}}function zl(n,t,e,i,s,r){let o=n.childCursor(),{i:l,off:a}=o.findPos(e,1),{i:f,off:h}=o.findPos(t,-1),c=t-e;for(let u of i)
c+=u.length;n.length+=c,Vl(n,f,h,l,a,i,0,s,r)}var ec=256,jt=class n extends U{constructor(t){super(),this.text=t}get length(){
return this.text.length}createDOM(t){this.setDOM(t||document.createTextNode(this.text))}sync(t,e){this.dom||this.createDOM(),
this.dom.nodeValue!=this.text&&(e&&e.node==this.dom&&(e.written=!0),this.dom.nodeValue=this.text)}reuseDOM(t){t.nodeType==
3&&this.createDOM(t)}merge(t,e,i){return this.flags&8||i&&(!(i instanceof n)||this.length-(e-t)+i.length>ec||i.flags&8)?
!1:(this.text=this.text.slice(0,t)+(i?i.text:"")+this.text.slice(e),this.markDirty(),!0)}split(t){let e=new n(this.text.
slice(t));return this.text=this.text.slice(0,t),this.markDirty(),e.flags|=this.flags&8,e}localPosFromDOM(t,e){return t==
this.dom?e:e?this.text.length:0}domAtPos(t){return new ut(this.dom,t)}domBoundsAround(t,e,i){return{from:i,to:i+this.length,
startDOM:this.dom,endDOM:this.dom.nextSibling}}coordsAt(t,e){return ic(this.dom,t,e)}},re=class n extends U{constructor(t,e=[],i=0){
super(),this.mark=t,this.children=e,this.length=i;for(let s of e)s.setParent(this)}setAttrs(t){if(Il(t),this.mark.class&&
(t.className=this.mark.class),this.mark.attrs)for(let e in this.mark.attrs)t.setAttribute(e,this.mark.attrs[e]);return t}canReuseDOM(t){
return super.canReuseDOM(t)&&!((this.flags|t.flags)&8)}reuseDOM(t){t.nodeName==this.mark.tagName.toUpperCase()&&(this.setDOM(
t),this.flags|=6)}sync(t,e){this.dom?this.flags&4&&this.setAttrs(this.dom):this.setDOM(this.setAttrs(document.createElement(
this.mark.tagName))),super.sync(t,e)}merge(t,e,i,s,r,o){return i&&(!(i instanceof n&&i.mark.eq(this.mark))||t&&r<=0||e<this.
length&&o<=0)?!1:(zl(this,t,e,i?i.children.slice():[],r-1,o-1),this.markDirty(),!0)}split(t){let e=[],i=0,s=-1,r=0;for(let l of this.
children){let a=i+l.length;a>t&&e.push(i<t?l.split(t-i):l),s<0&&i>=t&&(s=r),i=a,r++}let o=this.length-t;return this.length=
t,s>-1&&(this.children.length=s,this.markDirty()),new n(this.mark,e,o)}domAtPos(t){return Wl(this,t)}coordsAt(t,e){return jl(
this,t,e)}};function ic(n,t,e){let i=n.nodeValue.length;t>i&&(t=i);let s=t,r=t,o=0;t==0&&e<0||t==i&&e>=0?E.chrome||E.gecko||
(t?(s--,o=1):r<i&&(r++,o=-1)):e<0?s--:r<i&&r++;let l=ve(n,s,r).getClientRects();if(!l.length)return null;let a=l[(o?o<0:
e>=0)?0:l.length-1];return E.safari&&!o&&a.width==0&&(a=Array.prototype.find.call(l,f=>f.width)||a),o?Mi(a,o<0):a||null}
var vn=class n extends U{static create(t,e,i){return new n(t,e,i)}constructor(t,e,i){super(),this.widget=t,this.length=e,
this.side=i,this.prevWidget=null}split(t){let e=n.create(this.widget,this.length-t,this.side);return this.length-=t,e}sync(t){
(!this.dom||!this.widget.updateDOM(this.dom,t))&&(this.dom&&this.prevWidget&&this.prevWidget.destroy(this.dom),this.prevWidget=
null,this.setDOM(this.widget.toDOM(t)),this.widget.editable||(this.dom.contentEditable="false"))}getSide(){return this.side}merge(t,e,i,s,r,o){
return i&&(!(i instanceof n)||!this.widget.compare(i.widget)||t>0&&r<=0||e<this.length&&o<=0)?!1:(this.length=t+(i?i.length:
0)+(this.length-e),!0)}become(t){return t instanceof n&&t.side==this.side&&this.widget.constructor==t.widget.constructor?
(this.widget.compare(t.widget)||this.markDirty(!0),this.dom&&!this.prevWidget&&(this.prevWidget=this.widget),this.widget=
t.widget,this.length=t.length,!0):!1}ignoreMutation(){return!0}ignoreEvent(t){return this.widget.ignoreEvent(t)}get overrideDOMText(){
if(this.length==0)return z.empty;let t=this;for(;t.parent;)t=t.parent;let{view:e}=t,i=e&&e.state.doc,s=this.posAtStart;return i?
i.slice(s,s+this.length):z.empty}domAtPos(t){return(this.length?t==0:this.side>0)?ut.before(this.dom):ut.after(this.dom,
t==this.length)}domBoundsAround(){return null}coordsAt(t,e){let i=this.widget.coordsAt(this.dom,t,e);if(i)return i;let s=this.
dom.getClientRects(),r=null;if(!s.length)return null;let o=this.side?this.side<0:t>0;for(let l=o?s.length-1:0;r=s[l],!(t>
0?l==0:l==s.length-1||r.top<r.bottom);l+=o?-1:1);return Mi(r,!o)}get isEditable(){return!1}get isWidget(){return!0}get isHidden(){
return this.widget.isHidden}destroy(){super.destroy(),this.dom&&this.widget.destroy(this.dom)}},ki=class n extends U{constructor(t){
super(),this.side=t}get length(){return 0}merge(){return!1}become(t){return t instanceof n&&t.side==this.side}split(){return new n(
this.side)}sync(){if(!this.dom){let t=document.createElement("img");t.className="cm-widgetBuffer",t.setAttribute("aria-h\
idden","true"),this.setDOM(t)}}getSide(){return this.side}domAtPos(t){return this.side>0?ut.before(this.dom):ut.after(this.
dom)}localPosFromDOM(){return 0}domBoundsAround(){return null}coordsAt(t){return this.dom.getBoundingClientRect()}get overrideDOMText(){
return z.empty}get isHidden(){return!0}};jt.prototype.children=vn.prototype.children=ki.prototype.children=ur;function Wl(n,t){
let e=n.dom,{children:i}=n,s=0;for(let r=0;s<i.length;s++){let o=i[s],l=r+o.length;if(!(l==r&&o.getSide()<=0)){if(t>r&&t<
l&&o.dom.parentNode==e)return o.domAtPos(t-r);if(t<=r)break;r=l}}for(let r=s;r>0;r--){let o=i[r-1];if(o.dom.parentNode==
e)return o.domAtPos(o.length)}for(let r=s;r<i.length;r++){let o=i[r];if(o.dom.parentNode==e)return o.domAtPos(0)}return new ut(
e,0)}function ql(n,t,e){let i,{children:s}=n;e>0&&t instanceof re&&s.length&&(i=s[s.length-1])instanceof re&&i.mark.eq(t.
mark)?ql(i,t.children[0],e-1):(s.push(t),t.setParent(n)),n.length+=t.length}function jl(n,t,e){let i=null,s=-1,r=null,o=-1;
function l(f,h){for(let c=0,u=0;c<f.children.length&&u<=h;c++){let d=f.children[c],p=u+d.length;p>=h&&(d.children.length?
l(d,h-u):(!r||r.isHidden&&(e>0||sc(r,d)))&&(p>h||u==p&&d.getSide()>0)?(r=d,o=h-u):(u<h||u==p&&d.getSide()<0&&!d.isHidden)&&
(i=d,s=h-u)),u=p}}l(n,t);let a=(e<0?i:r)||i||r;return a?a.coordsAt(Math.max(0,a==i?s:o),e):nc(n)}function nc(n){let t=n.
dom.lastChild;if(!t)return n.dom.getBoundingClientRect();let e=Ke(t);return e[e.length-1]||null}function sc(n,t){let e=n.
coordsAt(0,1),i=t.coordsAt(0,1);return e&&i&&i.top<e.bottom}function Fs(n,t){for(let e in n)e=="class"&&t.class?t.class+=
" "+n.class:e=="style"&&t.style?t.style+=";"+n.style:t[e]=n[e];return t}var rl=Object.create(null);function Cn(n,t,e){if(n==
t)return!0;n||(n=rl),t||(t=rl);let i=Object.keys(n),s=Object.keys(t);if(i.length-(e&&i.indexOf(e)>-1?1:0)!=s.length-(e&&
s.indexOf(e)>-1?1:0))return!1;for(let r of i)if(r!=e&&(s.indexOf(r)==-1||n[r]!==t[r]))return!1;return!0}function Vs(n,t,e){
let i=!1;if(t)for(let s in t)e&&s in e||(i=!0,s=="style"?n.style.cssText="":n.removeAttribute(s));if(e)for(let s in e)t&&
t[s]==e[s]||(i=!0,s=="style"?n.style.cssText=e[s]:n.setAttribute(s,e[s]));return i}function rc(n){let t=Object.create(null);
for(let e=0;e<n.attributes.length;e++){let i=n.attributes[e];t[i.name]=i.value}return t}var At=class{eq(t){return!1}updateDOM(t,e){
return!1}compare(t){return this==t||this.constructor==t.constructor&&this.eq(t)}get estimatedHeight(){return-1}get lineBreaks(){
return 0}ignoreEvent(t){return!0}coordsAt(t,e,i){return null}get isHidden(){return!1}get editable(){return!1}destroy(t){}},
gt=(function(n){return n[n.Text=0]="Text",n[n.WidgetBefore=1]="WidgetBefore",n[n.WidgetAfter=2]="WidgetAfter",n[n.WidgetRange=
3]="WidgetRange",n})(gt||(gt={})),V=class extends Jt{constructor(t,e,i,s){super(),this.startSide=t,this.endSide=e,this.widget=
i,this.spec=s}get heightRelevant(){return!1}static mark(t){return new wi(t)}static widget(t){let e=Math.max(-1e4,Math.min(
1e4,t.side||0)),i=!!t.block;return e+=i&&!t.inlineOrder?e>0?3e8:-4e8:e>0?1e8:-1e8,new oe(t,e,e,i,t.widget||null,!1)}static replace(t){
let e=!!t.block,i,s;if(t.isBlockGap)i=-5e8,s=4e8;else{let{start:r,end:o}=Kl(t,e);i=(r?e?-3e8:-1:5e8)-1,s=(o?e?2e8:1:-6e8)+
1}return new oe(t,i,s,e,t.widget||null,!0)}static line(t){return new xi(t)}static set(t,e=!1){return et.of(t,e)}hasHeight(){
return this.widget?this.widget.estimatedHeight>-1:!1}};V.none=et.empty;var wi=class n extends V{constructor(t){let{start:e,
end:i}=Kl(t);super(e?-1:5e8,i?1:-6e8,null,t),this.tagName=t.tagName||"span",this.class=t.class||"",this.attrs=t.attributes||
null}eq(t){var e,i;return this==t||t instanceof n&&this.tagName==t.tagName&&(this.class||((e=this.attrs)===null||e===void 0?
void 0:e.class))==(t.class||((i=t.attrs)===null||i===void 0?void 0:i.class))&&Cn(this.attrs,t.attrs,"class")}range(t,e=t){
if(t>=e)throw new RangeError("Mark decorations may not be empty");return super.range(t,e)}};wi.prototype.point=!1;var xi=class n extends V{constructor(t){
super(-2e8,-2e8,null,t)}eq(t){return t instanceof n&&this.spec.class==t.spec.class&&Cn(this.spec.attributes,t.spec.attributes)}range(t,e=t){
if(e!=t)throw new RangeError("Line decoration ranges must be zero-length");return super.range(t,e)}};xi.prototype.mapMode=
dt.TrackBefore;xi.prototype.point=!0;var oe=class n extends V{constructor(t,e,i,s,r,o){super(e,i,r,t),this.block=s,this.
isReplace=o,this.mapMode=s?e<=0?dt.TrackBefore:dt.TrackAfter:dt.TrackDel}get type(){return this.startSide!=this.endSide?
gt.WidgetRange:this.startSide<=0?gt.WidgetBefore:gt.WidgetAfter}get heightRelevant(){return this.block||!!this.widget&&(this.
widget.estimatedHeight>=5||this.widget.lineBreaks>0)}eq(t){return t instanceof n&&oc(this.widget,t.widget)&&this.block==
t.block&&this.startSide==t.startSide&&this.endSide==t.endSide}range(t,e=t){if(this.isReplace&&(t>e||t==e&&this.startSide>
0&&this.endSide<=0))throw new RangeError("Invalid range for replacement decoration");if(!this.isReplace&&e!=t)throw new RangeError(
"Widget decorations can only have zero-length ranges");return super.range(t,e)}};oe.prototype.point=!0;function Kl(n,t=!1){
let{inclusiveStart:e,inclusiveEnd:i}=n;return e==null&&(e=n.inclusive),i==null&&(i=n.inclusive),{start:e??t,end:i??t}}function oc(n,t){
return n==t||!!(n&&t&&n.compare(t))}function yn(n,t,e,i=0){let s=e.length-1;s>=0&&e[s]+i>=n?e[s]=Math.max(e[s],t):e.push(
n,t)}var ot=class n extends U{constructor(){super(...arguments),this.children=[],this.length=0,this.prevAttrs=void 0,this.
attrs=null,this.breakAfter=0}merge(t,e,i,s,r,o){if(i){if(!(i instanceof n))return!1;this.dom||i.transferDOM(this)}return s&&
this.setDeco(i?i.attrs:null),zl(this,t,e,i?i.children.slice():[],r,o),!0}split(t){let e=new n;if(e.breakAfter=this.breakAfter,
this.length==0)return e;let{i,off:s}=this.childPos(t);s&&(e.append(this.children[i].split(s),0),this.children[i].merge(s,
this.children[i].length,null,!1,0,0),i++);for(let r=i;r<this.children.length;r++)e.append(this.children[r],0);for(;i>0&&
this.children[i-1].length==0;)this.children[--i].destroy();return this.children.length=i,this.markDirty(),this.length=t,
e}transferDOM(t){this.dom&&(this.markDirty(),t.setDOM(this.dom),t.prevAttrs=this.prevAttrs===void 0?this.attrs:this.prevAttrs,
this.prevAttrs=void 0,this.dom=null)}setDeco(t){Cn(this.attrs,t)||(this.dom&&(this.prevAttrs=this.attrs,this.markDirty()),
this.attrs=t)}append(t,e){ql(this,t,e)}addLineDeco(t){let e=t.spec.attributes,i=t.spec.class;e&&(this.attrs=Fs(e,this.attrs||
{})),i&&(this.attrs=Fs({class:i},this.attrs||{}))}domAtPos(t){return Wl(this,t)}reuseDOM(t){t.nodeName=="DIV"&&(this.setDOM(
t),this.flags|=6)}sync(t,e){var i;this.dom?this.flags&4&&(Il(this.dom),this.dom.className="cm-line",this.prevAttrs=this.
attrs?null:void 0):(this.setDOM(document.createElement("div")),this.dom.className="cm-line",this.prevAttrs=this.attrs?null:
void 0),this.prevAttrs!==void 0&&(Vs(this.dom,this.prevAttrs,this.attrs),this.dom.classList.add("cm-line"),this.prevAttrs=
void 0),super.sync(t,e);let s=this.dom.lastChild;for(;s&&U.get(s)instanceof re;)s=s.lastChild;if(!s||!this.length||s.nodeName!=
"BR"&&((i=U.get(s))===null||i===void 0?void 0:i.isEditable)==!1&&(!E.ios||!this.children.some(r=>r instanceof jt))){let r=document.
createElement("BR");r.cmIgnore=!0,this.dom.appendChild(r)}}measureTextSize(){if(this.children.length==0||this.length>20)
return null;let t=0,e;for(let i of this.children){if(!(i instanceof jt)||/[^ -~]/.test(i.text))return null;let s=Ke(i.dom);
if(s.length!=1)return null;t+=s[0].width,e=s[0].height}return t?{lineHeight:this.dom.getBoundingClientRect().height,charWidth:t/
this.length,textHeight:e}:null}coordsAt(t,e){let i=jl(this,t,e);if(!this.children.length&&i&&this.parent){let{heightOracle:s}=this.
parent.view.viewState,r=i.bottom-i.top;if(Math.abs(r-s.lineHeight)<2&&s.textHeight<r){let o=(r-s.textHeight)/2;return{top:i.
top+o,bottom:i.bottom-o,left:i.left,right:i.left}}}return i}become(t){return t instanceof n&&this.children.length==0&&t.
children.length==0&&Cn(this.attrs,t.attrs)&&this.breakAfter==t.breakAfter}covers(){return!0}static find(t,e){for(let i=0,
s=0;i<t.children.length;i++){let r=t.children[i],o=s+r.length;if(o>=e){if(r instanceof n)return r;if(o>e)break}s=o+r.breakAfter}
return null}},xe=class n extends U{constructor(t,e,i){super(),this.widget=t,this.length=e,this.deco=i,this.breakAfter=0,
this.prevWidget=null}merge(t,e,i,s,r,o){return i&&(!(i instanceof n)||!this.widget.compare(i.widget)||t>0&&r<=0||e<this.
length&&o<=0)?!1:(this.length=t+(i?i.length:0)+(this.length-e),!0)}domAtPos(t){return t==0?ut.before(this.dom):ut.after(
this.dom,t==this.length)}split(t){let e=this.length-t;this.length=t;let i=new n(this.widget,e,this.deco);return i.breakAfter=
this.breakAfter,i}get children(){return ur}sync(t){(!this.dom||!this.widget.updateDOM(this.dom,t))&&(this.dom&&this.prevWidget&&
this.prevWidget.destroy(this.dom),this.prevWidget=null,this.setDOM(this.widget.toDOM(t)),this.widget.editable||(this.dom.
contentEditable="false"))}get overrideDOMText(){return this.parent?this.parent.view.state.doc.slice(this.posAtStart,this.
posAtEnd):z.empty}domBoundsAround(){return null}become(t){return t instanceof n&&t.widget.constructor==this.widget.constructor?
(t.widget.compare(this.widget)||this.markDirty(!0),this.dom&&!this.prevWidget&&(this.prevWidget=this.widget),this.widget=
t.widget,this.length=t.length,this.deco=t.deco,this.breakAfter=t.breakAfter,!0):!1}ignoreMutation(){return!0}ignoreEvent(t){
return this.widget.ignoreEvent(t)}get isEditable(){return!1}get isWidget(){return!0}coordsAt(t,e){let i=this.widget.coordsAt(
this.dom,t,e);return i||(this.widget instanceof Si?null:Mi(this.dom.getBoundingClientRect(),this.length?t==0:e<=0))}destroy(){
super.destroy(),this.dom&&this.widget.destroy(this.dom)}covers(t){let{startSide:e,endSide:i}=this.deco;return e==i?!1:t<
0?e<0:i>0}},Si=class extends At{constructor(t){super(),this.height=t}toDOM(){let t=document.createElement("div");return t.
className="cm-gap",this.updateDOM(t),t}eq(t){return t.height==this.height}updateDOM(t){return t.style.height=this.height+
"px",!0}get editable(){return!0}get estimatedHeight(){return this.height}ignoreEvent(){return!1}},di=class n{constructor(t,e,i,s){
this.doc=t,this.pos=e,this.end=i,this.disallowBlockEffectsFor=s,this.content=[],this.curLine=null,this.breakAtStart=0,this.
pendingBuffer=0,this.bufferMarks=[],this.atCursorPos=!0,this.openStart=-1,this.openEnd=-1,this.text="",this.textOff=0,this.
cursor=t.iter(),this.skip=e}posCovered(){if(this.content.length==0)return!this.breakAtStart&&this.doc.lineAt(this.pos).from!=
this.pos;let t=this.content[this.content.length-1];return!(t.breakAfter||t instanceof xe&&t.deco.endSide<0)}getLine(){return this.
curLine||(this.content.push(this.curLine=new ot),this.atCursorPos=!0),this.curLine}flushBuffer(t=this.bufferMarks){this.
pendingBuffer&&(this.curLine.append(hn(new ki(-1),t),t.length),this.pendingBuffer=0)}addBlockWidget(t){this.flushBuffer(),
this.curLine=null,this.content.push(t)}finish(t){this.pendingBuffer&&t<=this.bufferMarks.length?this.flushBuffer():this.
pendingBuffer=0,!this.posCovered()&&!(t&&this.content.length&&this.content[this.content.length-1]instanceof xe)&&this.getLine()}buildText(t,e,i){
for(;t>0;){if(this.textOff==this.text.length){let{value:o,lineBreak:l,done:a}=this.cursor.next(this.skip);if(this.skip=0,
a)throw new Error("Ran out of text content when drawing inline views");if(l){this.posCovered()||this.getLine(),this.content.
length?this.content[this.content.length-1].breakAfter=1:this.breakAtStart=1,this.flushBuffer(),this.curLine=null,this.atCursorPos=
!0,t--;continue}else this.text=o,this.textOff=0}let s=Math.min(this.text.length-this.textOff,t),r=Math.min(s,512);this.flushBuffer(
e.slice(e.length-i)),this.getLine().append(hn(new jt(this.text.slice(this.textOff,this.textOff+r)),e),i),this.atCursorPos=
!0,this.textOff+=r,t-=r,i=s<=r?0:e.length}}span(t,e,i,s){this.buildText(e-t,i,s),this.pos=e,this.openStart<0&&(this.openStart=
s)}point(t,e,i,s,r,o){if(this.disallowBlockEffectsFor[o]&&i instanceof oe){if(i.block)throw new RangeError("Block decora\
tions may not be specified via plugins");if(e>this.doc.lineAt(this.pos).to)throw new RangeError("Decorations that replac\
e line breaks may not be specified via plugins")}let l=e-t;if(i instanceof oe)if(i.block)i.startSide>0&&!this.posCovered()&&
this.getLine(),this.addBlockWidget(new xe(i.widget||le.block,l,i));else{let a=vn.create(i.widget||le.inline,l,l?0:i.startSide),
f=this.atCursorPos&&!a.isEditable&&r<=s.length&&(t<e||i.startSide>0),h=!a.isEditable&&(t<e||r>s.length||i.startSide<=0),
c=this.getLine();this.pendingBuffer==2&&!f&&!a.isEditable&&(this.pendingBuffer=0),this.flushBuffer(s),f&&(c.append(hn(new ki(
1),s),r),r=s.length+Math.max(0,r-s.length)),c.append(hn(a,s),r),this.atCursorPos=h,this.pendingBuffer=h?t<e||r>s.length?
1:2:0,this.pendingBuffer&&(this.bufferMarks=s.slice())}else this.doc.lineAt(this.pos).from==this.pos&&this.getLine().addLineDeco(
i);l&&(this.textOff+l<=this.text.length?this.textOff+=l:(this.skip+=l-(this.text.length-this.textOff),this.text="",this.
textOff=0),this.pos=e),this.openStart<0&&(this.openStart=r)}static build(t,e,i,s,r){let o=new n(t,e,i,r);return o.openEnd=
et.spans(s,e,i,o),o.openStart<0&&(o.openStart=o.openEnd),o.finish(o.openEnd),o}};function hn(n,t){for(let e of t)n=new re(
e,[n],n.length);return n}var le=class extends At{constructor(t){super(),this.tag=t}eq(t){return t.tag==this.tag}toDOM(){
return document.createElement(this.tag)}updateDOM(t){return t.nodeName.toLowerCase()==this.tag}get isHidden(){return!0}};
le.inline=new le("span");le.block=new le("div");var J=(function(n){return n[n.LTR=0]="LTR",n[n.RTL=1]="RTL",n})(J||(J={})),
Ce=J.LTR,dr=J.RTL;function $l(n){let t=[];for(let e=0;e<n.length;e++)t.push(1<<+n[e]);return t}var lc=$l("88888888888888\
888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888\
888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),ac=$l(
"44444488266272889999999999922222222222222222222222222222222222222222222222299999999999999999999944444444446442228222222\
222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222229999999499999992299899992\
23333333333"),zs=Object.create(null),Ft=[];for(let n of["()","[]","{}"]){let t=n.charCodeAt(0),e=n.charCodeAt(1);zs[t]=e,
zs[e]=-t}function Ul(n){return n<=247?lc[n]:1424<=n&&n<=1524?2:1536<=n&&n<=1785?ac[n-1536]:1774<=n&&n<=2220?4:8192<=n&&n<=
8204?256:64336<=n&&n<=65023?4:1}var hc=/[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/,zt=class{get dir(){return this.
level%2?dr:Ce}constructor(t,e,i){this.from=t,this.to=e,this.level=i}side(t,e){return this.dir==e==t?this.to:this.from}forward(t,e){
return t==(this.dir==e)}static find(t,e,i,s){let r=-1;for(let o=0;o<t.length;o++){let l=t[o];if(l.from<=e&&l.to>=e){if(l.
level==i)return o;(r<0||(s!=0?s<0?l.from<e:l.to>e:t[r].level>l.level))&&(r=o)}}if(r<0)throw new RangeError("Index out of\
 range");return r}};function _l(n,t){if(n.length!=t.length)return!1;for(let e=0;e<n.length;e++){let i=n[e],s=t[e];if(i.from!=
s.from||i.to!=s.to||i.direction!=s.direction||!_l(i.inner,s.inner))return!1}return!0}var $=[];function fc(n,t,e,i,s){for(let r=0;r<=
i.length;r++){let o=r?i[r-1].to:t,l=r<i.length?i[r].from:e,a=r?256:s;for(let f=o,h=a,c=a;f<l;f++){let u=Ul(n.charCodeAt(
f));u==512?u=h:u==8&&c==4&&(u=16),$[f]=u==4?2:u,u&7&&(c=u),h=u}for(let f=o,h=a,c=a;f<l;f++){let u=$[f];if(u==128)f<l-1&&
h==$[f+1]&&h&24?u=$[f]=h:$[f]=256;else if(u==64){let d=f+1;for(;d<l&&$[d]==64;)d++;let p=f&&h==8||d<e&&$[d]==8?c==1?1:8:
256;for(let g=f;g<d;g++)$[g]=p;f=d-1}else u==8&&c==1&&($[f]=1);h=u,u&7&&(c=u)}}}function cc(n,t,e,i,s){let r=s==1?2:1;for(let o=0,
l=0,a=0;o<=i.length;o++){let f=o?i[o-1].to:t,h=o<i.length?i[o].from:e;for(let c=f,u,d,p;c<h;c++)if(d=zs[u=n.charCodeAt(c)])
if(d<0){for(let g=l-3;g>=0;g-=3)if(Ft[g+1]==-d){let y=Ft[g+2],w=y&2?s:y&4?y&1?r:s:0;w&&($[c]=$[Ft[g]]=w),l=g;break}}else{
if(Ft.length==189)break;Ft[l++]=c,Ft[l++]=u,Ft[l++]=a}else if((p=$[c])==2||p==1){let g=p==s;a=g?0:1;for(let y=l-3;y>=0;y-=
3){let w=Ft[y+2];if(w&2)break;if(g)Ft[y+2]|=2;else{if(w&4)break;Ft[y+2]|=4}}}}}function uc(n,t,e,i){for(let s=0,r=i;s<=e.
length;s++){let o=s?e[s-1].to:n,l=s<e.length?e[s].from:t;for(let a=o;a<l;){let f=$[a];if(f==256){let h=a+1;for(;;)if(h==
l){if(s==e.length)break;h=e[s++].to,l=s<e.length?e[s].from:t}else if($[h]==256)h++;else break;let c=r==1,u=(h<t?$[h]:i)==
1,d=c==u?c?1:2:i;for(let p=h,g=s,y=g?e[g-1].to:n;p>a;)p==y&&(p=e[--g].from,y=g?e[g-1].to:n),$[--p]=d;a=h}else r=f,a++}}}
function Ws(n,t,e,i,s,r,o){let l=i%2?2:1;if(i%2==s%2)for(let a=t,f=0;a<e;){let h=!0,c=!1;if(f==r.length||a<r[f].from){let g=$[a];
g!=l&&(h=!1,c=g==16)}let u=!h&&l==1?[]:null,d=h?i:i+1,p=a;t:for(;;)if(f<r.length&&p==r[f].from){if(c)break t;let g=r[f];
if(!h)for(let y=g.to,w=f+1;;){if(y==e)break t;if(w<r.length&&r[w].from==y)y=r[w++].to;else{if($[y]==l)break t;break}}if(f++,
u)u.push(g);else{g.from>a&&o.push(new zt(a,g.from,d));let y=g.direction==Ce!=!(d%2);qs(n,y?i+1:i,s,g.inner,g.from,g.to,o),
a=g.to}p=g.to}else{if(p==e||(h?$[p]!=l:$[p]==l))break;p++}u?Ws(n,a,p,i+1,s,u,o):a<p&&o.push(new zt(a,p,d)),a=p}else for(let a=e,
f=r.length;a>t;){let h=!0,c=!1;if(!f||a>r[f-1].to){let g=$[a-1];g!=l&&(h=!1,c=g==16)}let u=!h&&l==1?[]:null,d=h?i:i+1,p=a;
t:for(;;)if(f&&p==r[f-1].to){if(c)break t;let g=r[--f];if(!h)for(let y=g.from,w=f;;){if(y==t)break t;if(w&&r[w-1].to==y)
y=r[--w].from;else{if($[y-1]==l)break t;break}}if(u)u.push(g);else{g.to<a&&o.push(new zt(g.to,a,d));let y=g.direction==Ce!=
!(d%2);qs(n,y?i+1:i,s,g.inner,g.from,g.to,o),a=g.from}p=g.from}else{if(p==t||(h?$[p-1]!=l:$[p-1]==l))break;p--}u?Ws(n,p,
a,i+1,s,u,o):p<a&&o.push(new zt(p,a,d)),a=p}}function qs(n,t,e,i,s,r,o){let l=t%2?2:1;fc(n,s,r,i,l),cc(n,s,r,i,l),uc(s,r,
i,l),Ws(n,s,r,t,e,i,o)}function dc(n,t,e){if(!n)return[new zt(0,0,t==dr?1:0)];if(t==Ce&&!e.length&&!hc.test(n))return Gl(
n.length);if(e.length)for(;n.length>$.length;)$[$.length]=256;let i=[],s=t==Ce?0:1;return qs(n,s,s,e,0,n.length,i),i}function Gl(n){
return[new zt(0,n,0)]}var Xl="";function pc(n,t,e,i,s){var r;let o=i.head-n.from,l=zt.find(t,o,(r=i.bidiLevel)!==null&&r!==
void 0?r:-1,i.assoc),a=t[l],f=a.side(s,e);if(o==f){let u=l+=s?1:-1;if(u<0||u>=t.length)return null;a=t[l=u],o=a.side(!s,
e),f=a.side(s,e)}let h=st(n.text,o,a.forward(s,e));(h<a.from||h>a.to)&&(h=f),Xl=n.text.slice(Math.min(o,h),Math.max(o,h));
let c=l==(s?t.length-1:0)?null:t[l+(s?1:-1)];return c&&h==f&&c.level+(s?0:1)<a.level?C.cursor(c.side(!s,e)+n.from,c.forward(
s,e)?1:-1,c.level):C.cursor(h+n.from,a.forward(s,e)?-1:1,a.level)}function mc(n,t,e){for(let i=t;i<e;i++){let s=Ul(n.charCodeAt(
i));if(s==1)return Ce;if(s==2||s==4)return dr}return Ce}var Yl=I.define(),Jl=I.define(),Ql=I.define(),Zl=I.define(),js=I.
define(),ta=I.define(),ea=I.define(),pr=I.define(),mr=I.define(),ia=I.define({combine:n=>n.some(t=>t)}),na=I.define({combine:n=>n.
some(t=>t)}),sa=I.define(),pi=class n{constructor(t,e="nearest",i="nearest",s=5,r=5,o=!1){this.range=t,this.y=e,this.x=i,
this.yMargin=s,this.xMargin=r,this.isSnapshot=o}map(t){return t.empty?this:new n(this.range.map(t),this.y,this.x,this.yMargin,
this.xMargin,this.isSnapshot)}clip(t){return this.range.to<=t.doc.length?this:new n(C.cursor(t.doc.length),this.y,this.x,
this.yMargin,this.xMargin,this.isSnapshot)}},fn=K.define({map:(n,t)=>n.map(t)}),ra=K.define();function Bt(n,t,e){let i=n.
facet(Zl);i.length?i[0](t):window.onerror&&window.onerror(String(t),e,void 0,void 0,t)||(e?console.error(e+":",t):console.
error(t))}var Zt=I.define({combine:n=>n.length?n[0]:!0}),gc=0,We=I.define({combine(n){return n.filter((t,e)=>{for(let i=0;i<
e;i++)if(n[i].plugin==t.plugin)return!1;return!0})}}),Kt=class n{constructor(t,e,i,s,r){this.id=t,this.create=e,this.domEventHandlers=
i,this.domEventObservers=s,this.baseExtensions=r(this),this.extension=this.baseExtensions.concat(We.of({plugin:this,arg:void 0}))}of(t){
return this.baseExtensions.concat(We.of({plugin:this,arg:t}))}static define(t,e){let{eventHandlers:i,eventObservers:s,provide:r,
decorations:o}=e||{};return new n(gc++,t,i,s,l=>{let a=[];return o&&a.push(vi.of(f=>{let h=f.plugin(l);return h?o(h):V.none})),
r&&a.push(r(l)),a})}static fromClass(t,e){return n.define((i,s)=>new t(i,s),e)}},mi=class{constructor(t){this.spec=t,this.
mustUpdate=null,this.value=null}get plugin(){return this.spec&&this.spec.plugin}update(t){if(this.value){if(this.mustUpdate){
let e=this.mustUpdate;if(this.mustUpdate=null,this.value.update)try{this.value.update(e)}catch(i){if(Bt(e.state,i,"CodeM\
irror plugin crashed"),this.value.destroy)try{this.value.destroy()}catch{}this.deactivate()}}}else if(this.spec)try{this.
value=this.spec.plugin.create(t,this.spec.arg)}catch(e){Bt(t.state,e,"CodeMirror plugin crashed"),this.deactivate()}return this}destroy(t){
var e;if(!((e=this.value)===null||e===void 0)&&e.destroy)try{this.value.destroy()}catch(i){Bt(t.state,i,"CodeMirror plug\
in crashed")}}deactivate(){this.spec=this.value=null}},oa=I.define(),gr=I.define(),vi=I.define(),la=I.define(),Di=I.define(),
aa=I.define();function ol(n,t){let e=n.state.facet(aa);if(!e.length)return e;let i=e.map(r=>r instanceof Function?r(n):r),
s=[];return et.spans(i,t.from,t.to,{point(){},span(r,o,l,a){let f=r-t.from,h=o-t.from,c=s;for(let u=l.length-1;u>=0;u--,
a--){let d=l[u].spec.bidiIsolate,p;if(d==null&&(d=mc(t.text,f,h)),a>0&&c.length&&(p=c[c.length-1]).to==f&&p.direction==d)
p.to=h,c=p.inner;else{let g={from:f,to:h,direction:d,inner:[]};c.push(g),c=g.inner}}}}),s}var ha=I.define();function fa(n){
let t=0,e=0,i=0,s=0;for(let r of n.state.facet(ha)){let o=r(n);o&&(o.left!=null&&(t=Math.max(t,o.left)),o.right!=null&&(e=
Math.max(e,o.right)),o.top!=null&&(i=Math.max(i,o.top)),o.bottom!=null&&(s=Math.max(s,o.bottom)))}return{left:t,right:e,
top:i,bottom:s}}var hi=I.define(),Wt=class n{constructor(t,e,i,s){this.fromA=t,this.toA=e,this.fromB=i,this.toB=s}join(t){
return new n(Math.min(this.fromA,t.fromA),Math.max(this.toA,t.toA),Math.min(this.fromB,t.fromB),Math.max(this.toB,t.toB))}addToSet(t){
let e=t.length,i=this;for(;e>0;e--){let s=t[e-1];if(!(s.fromA>i.toA)){if(s.toA<i.fromA)break;i=i.join(s),t.splice(e-1,1)}}
return t.splice(e,0,i),t}static extendWithRanges(t,e){if(e.length==0)return t;let i=[];for(let s=0,r=0,o=0,l=0;;s++){let a=s==
t.length?null:t[s],f=o-l,h=a?a.fromB:1e9;for(;r<e.length&&e[r]<h;){let c=e[r],u=e[r+1],d=Math.max(l,c),p=Math.min(h,u);if(d<=
p&&new n(d+f,p+f,d,p).addToSet(i),u>h)break;r+=2}if(!a)return i;new n(a.fromA,a.toA,a.fromB,a.toB).addToSet(i),o=a.toA,l=
a.toB}}},An=class n{constructor(t,e,i){this.view=t,this.state=e,this.transactions=i,this.flags=0,this.startState=t.state,
this.changes=ft.empty(this.startState.doc.length);for(let r of i)this.changes=this.changes.compose(r.changes);let s=[];this.
changes.iterChangedRanges((r,o,l,a)=>s.push(new Wt(r,o,l,a))),this.changedRanges=s}static create(t,e,i){return new n(t,e,
i)}get viewportChanged(){return(this.flags&4)>0}get viewportMoved(){return(this.flags&8)>0}get heightChanged(){return(this.
flags&2)>0}get geometryChanged(){return this.docChanged||(this.flags&18)>0}get focusChanged(){return(this.flags&1)>0}get docChanged(){
return!this.changes.empty}get selectionSet(){return this.transactions.some(t=>t.selection)}get empty(){return this.flags==
0&&this.transactions.length==0}},Mn=class extends U{get length(){return this.view.state.doc.length}constructor(t){super(),
this.view=t,this.decorations=[],this.dynamicDecorationMap=[!1],this.domChanged=null,this.hasComposition=null,this.markedForComposition=
new Set,this.editContextFormatting=V.none,this.lastCompositionAfterCursor=!1,this.minWidth=0,this.minWidthFrom=0,this.minWidthTo=
0,this.impreciseAnchor=null,this.impreciseHead=null,this.forceSelection=!1,this.lastUpdate=Date.now(),this.setDOM(t.contentDOM),
this.children=[new ot],this.children[0].setParent(this),this.updateDeco(),this.updateInner([new Wt(0,0,0,t.state.doc.length)],
0,null)}update(t){var e;let i=t.changedRanges;this.minWidth>0&&i.length&&(i.every(({fromA:f,toA:h})=>h<this.minWidthFrom||
f>this.minWidthTo)?(this.minWidthFrom=t.changes.mapPos(this.minWidthFrom,1),this.minWidthTo=t.changes.mapPos(this.minWidthTo,
1)):this.minWidth=this.minWidthFrom=this.minWidthTo=0),this.updateEditContextFormatting(t);let s=-1;this.view.inputState.
composing>=0&&!this.view.observer.editContext&&(!((e=this.domChanged)===null||e===void 0)&&e.newSel?s=this.domChanged.newSel.
head:!vc(t.changes,this.hasComposition)&&!t.selectionSet&&(s=t.state.selection.main.head));let r=s>-1?yc(this.view,t.changes,
s):null;if(this.domChanged=null,this.hasComposition){this.markedForComposition.clear();let{from:f,to:h}=this.hasComposition;
i=new Wt(f,h,t.changes.mapPos(f,-1),t.changes.mapPos(h,1)).addToSet(i.slice())}this.hasComposition=r?{from:r.range.fromB,
to:r.range.toB}:null,(E.ie||E.chrome)&&!r&&t&&t.state.doc.lines!=t.startState.doc.lines&&(this.forceSelection=!0);let o=this.
decorations,l=this.updateDeco(),a=xc(o,l,t.changes);return i=Wt.extendWithRanges(i,a),!(this.flags&7)&&i.length==0?!1:(this.
updateInner(i,t.startState.doc.length,r),t.transactions.length&&(this.lastUpdate=Date.now()),!0)}updateInner(t,e,i){this.
view.viewState.mustMeasureContent=!0,this.updateChildren(t,e,i);let{observer:s}=this.view;s.ignore(()=>{this.dom.style.height=
this.view.viewState.contentHeight/this.view.scaleY+"px",this.dom.style.flexBasis=this.minWidth?this.minWidth+"px":"";let o=E.
chrome||E.ios?{node:s.selectionRange.focusNode,written:!1}:void 0;this.sync(this.view,o),this.flags&=-8,o&&(o.written||s.
selectionRange.focusNode!=o.node)&&(this.forceSelection=!0),this.dom.style.height=""}),this.markedForComposition.forEach(
o=>o.flags&=-9);let r=[];if(this.view.viewport.from||this.view.viewport.to<this.view.state.doc.length)for(let o of this.
children)o instanceof xe&&o.widget instanceof Si&&r.push(o.dom);s.updateGaps(r)}updateChildren(t,e,i){let s=i?i.range.addToSet(
t.slice()):t,r=this.childCursor(e);for(let o=s.length-1;;o--){let l=o>=0?s[o]:null;if(!l)break;let{fromA:a,toA:f,fromB:h,
toB:c}=l,u,d,p,g;if(i&&i.range.fromB<c&&i.range.toB>h){let B=di.build(this.view.state.doc,h,i.range.fromB,this.decorations,
this.dynamicDecorationMap),k=di.build(this.view.state.doc,i.range.toB,c,this.decorations,this.dynamicDecorationMap);d=B.
breakAtStart,p=B.openStart,g=k.openEnd;let b=this.compositionView(i);k.breakAtStart?b.breakAfter=1:k.content.length&&b.merge(
b.length,b.length,k.content[0],!1,k.openStart,0)&&(b.breakAfter=k.content[0].breakAfter,k.content.shift()),B.content.length&&
b.merge(0,0,B.content[B.content.length-1],!0,0,B.openEnd)&&B.content.pop(),u=B.content.concat(b).concat(k.content)}else({
content:u,breakAtStart:d,openStart:p,openEnd:g}=di.build(this.view.state.doc,h,c,this.decorations,this.dynamicDecorationMap));
let{i:y,off:w}=r.findPos(f,1),{i:M,off:L}=r.findPos(a,-1);Vl(this,M,L,y,w,u,d,p,g)}i&&this.fixCompositionDOM(i)}updateEditContextFormatting(t){
this.editContextFormatting=this.editContextFormatting.map(t.changes);for(let e of t.transactions)for(let i of e.effects)
i.is(ra)&&(this.editContextFormatting=i.value)}compositionView(t){let e=new jt(t.text.nodeValue);e.flags|=8;for(let{deco:s}of t.
marks)e=new re(s,[e],e.length);let i=new ot;return i.append(e,0),i}fixCompositionDOM(t){let e=(r,o)=>{o.flags|=8|(o.children.
some(a=>a.flags&7)?1:0),this.markedForComposition.add(o);let l=U.get(r);l&&l!=o&&(l.dom=null),o.setDOM(r)},i=this.childPos(
t.range.fromB,1),s=this.children[i.i];e(t.line,s);for(let r=t.marks.length-1;r>=-1;r--)i=s.childPos(i.off,1),s=s.children[i.
i],e(r>=0?t.marks[r].node:t.text,s)}updateSelection(t=!1,e=!1){(t||!this.view.observer.selectionRange.focusNode)&&this.view.
observer.readSelectionRange();let i=this.view.root.activeElement,s=i==this.dom,r=!s&&!(this.view.state.facet(Zt)||this.dom.
tabIndex>-1)&&bn(this.dom,this.view.observer.selectionRange)&&!(i&&this.dom.contains(i));if(!(s||e||r))return;let o=this.
forceSelection;this.forceSelection=!1;let l=this.view.state.selection.main,a=this.moveToLine(this.domAtPos(l.anchor)),f=l.
empty?a:this.moveToLine(this.domAtPos(l.head));if(E.gecko&&l.empty&&!this.hasComposition&&bc(a)){let c=document.createTextNode(
"");this.view.observer.ignore(()=>a.node.insertBefore(c,a.node.childNodes[a.offset]||null)),a=f=new ut(c,0),o=!0}let h=this.
view.observer.selectionRange;(o||!h.focusNode||(!ui(a.node,a.offset,h.anchorNode,h.anchorOffset)||!ui(f.node,f.offset,h.
focusNode,h.focusOffset))&&!this.suppressWidgetCursorChange(h,l))&&(this.view.observer.ignore(()=>{E.android&&E.chrome&&
this.dom.contains(h.focusNode)&&Sc(h.focusNode,this.dom)&&(this.dom.blur(),this.dom.focus({preventScroll:!0}));let c=yi(
this.view.root);if(c)if(l.empty){if(E.gecko){let u=kc(a.node,a.offset);if(u&&u!=3){let d=(u==1?Hl:Fl)(a.node,a.offset);d&&
(a=new ut(d.node,d.offset))}}c.collapse(a.node,a.offset),l.bidiLevel!=null&&c.caretBidiLevel!==void 0&&(c.caretBidiLevel=
l.bidiLevel)}else if(c.extend){c.collapse(a.node,a.offset);try{c.extend(f.node,f.offset)}catch{}}else{let u=document.createRange();
l.anchor>l.head&&([a,f]=[f,a]),u.setEnd(f.node,f.offset),u.setStart(a.node,a.offset),c.removeAllRanges(),c.addRange(u)}r&&
this.view.root.activeElement==this.dom&&(this.dom.blur(),i&&i.focus())}),this.view.observer.setSelectionRange(a,f)),this.
impreciseAnchor=a.precise?null:new ut(h.anchorNode,h.anchorOffset),this.impreciseHead=f.precise?null:new ut(h.focusNode,
h.focusOffset)}suppressWidgetCursorChange(t,e){return this.hasComposition&&e.empty&&ui(t.focusNode,t.focusOffset,t.anchorNode,
t.anchorOffset)&&this.posFromDOM(t.focusNode,t.focusOffset)==e.head}enforceCursorAssoc(){if(this.hasComposition)return;let{
view:t}=this,e=t.state.selection.main,i=yi(t.root),{anchorNode:s,anchorOffset:r}=t.observer.selectionRange;if(!i||!e.empty||
!e.assoc||!i.modify)return;let o=ot.find(this,e.head);if(!o)return;let l=o.posAtStart;if(e.head==l||e.head==l+o.length)return;
let a=this.coordsAt(e.head,-1),f=this.coordsAt(e.head,1);if(!a||!f||a.bottom>f.top)return;let h=this.domAtPos(e.head+e.assoc);
i.collapse(h.node,h.offset),i.modify("move",e.assoc<0?"forward":"backward","lineboundary"),t.observer.readSelectionRange();
let c=t.observer.selectionRange;t.docView.posFromDOM(c.anchorNode,c.anchorOffset)!=e.from&&i.collapse(s,r)}moveToLine(t){
let e=this.dom,i;if(t.node!=e)return t;for(let s=t.offset;!i&&s<e.childNodes.length;s++){let r=U.get(e.childNodes[s]);r instanceof
ot&&(i=r.domAtPos(0))}for(let s=t.offset-1;!i&&s>=0;s--){let r=U.get(e.childNodes[s]);r instanceof ot&&(i=r.domAtPos(r.length))}
return i?new ut(i.node,i.offset,!0):t}nearest(t){for(let e=t;e;){let i=U.get(e);if(i&&i.rootView==this)return i;e=e.parentNode}
return null}posFromDOM(t,e){let i=this.nearest(t);if(!i)throw new RangeError("Trying to find position for a DOM position\
 outside of the document");return i.localPosFromDOM(t,e)+i.posAtStart}domAtPos(t){let{i:e,off:i}=this.childCursor().findPos(
t,-1);for(;e<this.children.length-1;){let s=this.children[e];if(i<s.length||s instanceof ot)break;e++,i=0}return this.children[e].
domAtPos(i)}coordsAt(t,e){let i=null,s=0;for(let r=this.length,o=this.children.length-1;o>=0;o--){let l=this.children[o],
a=r-l.breakAfter,f=a-l.length;if(a<t)break;if(f<=t&&(f<t||l.covers(-1))&&(a>t||l.covers(1))&&(!i||l instanceof ot&&!(i instanceof
ot&&e>=0)))i=l,s=f;else if(i&&f==t&&a==t&&l instanceof xe&&Math.abs(e)<2){if(l.deco.startSide<0)break;o&&(i=null)}r=f}return i?
i.coordsAt(t-s,e):null}coordsForChar(t){let{i:e,off:i}=this.childPos(t,1),s=this.children[e];if(!(s instanceof ot))return null;
for(;s.children.length;){let{i:l,off:a}=s.childPos(i,1);for(;;l++){if(l==s.children.length)return null;if((s=s.children[l]).
length)break}i=a}if(!(s instanceof jt))return null;let r=st(s.text,i);if(r==i)return null;let o=ve(s.dom,i,r).getClientRects();
for(let l=0;l<o.length;l++){let a=o[l];if(l==o.length-1||a.top<a.bottom&&a.left<a.right)return a}return null}measureVisibleLineHeights(t){
let e=[],{from:i,to:s}=t,r=this.view.contentDOM.clientWidth,o=r>Math.max(this.view.scrollDOM.clientWidth,this.minWidth)+
1,l=-1,a=this.view.textDirection==J.LTR;for(let f=0,h=0;h<this.children.length;h++){let c=this.children[h],u=f+c.length;
if(u>s)break;if(f>=i){let d=c.dom.getBoundingClientRect();if(e.push(d.height),o){let p=c.dom.lastChild,g=p?Ke(p):[];if(g.
length){let y=g[g.length-1],w=a?y.right-d.left:d.right-y.left;w>l&&(l=w,this.minWidth=r,this.minWidthFrom=f,this.minWidthTo=
u)}}}f=u+c.breakAfter}return e}textDirectionAt(t){let{i:e}=this.childPos(t,1);return getComputedStyle(this.children[e].dom).
direction=="rtl"?J.RTL:J.LTR}measureTextSize(){for(let r of this.children)if(r instanceof ot){let o=r.measureTextSize();
if(o)return o}let t=document.createElement("div"),e,i,s;return t.className="cm-line",t.style.width="99999px",t.style.position=
"absolute",t.textContent="abc def ghi jkl mno pqr stu",this.view.observer.ignore(()=>{this.dom.appendChild(t);let r=Ke(t.
firstChild)[0];e=t.getBoundingClientRect().height,i=r?r.width/27:7,s=r?r.height:e,t.remove()}),{lineHeight:e,charWidth:i,
textHeight:s}}childCursor(t=this.length){let e=this.children.length;return e&&(t-=this.children[--e].length),new Sn(this.
children,t,e)}computeBlockGapDeco(){let t=[],e=this.view.viewState;for(let i=0,s=0;;s++){let r=s==e.viewports.length?null:
e.viewports[s],o=r?r.from-1:this.length;if(o>i){let l=(e.lineBlockAt(o).bottom-e.lineBlockAt(i).top)/this.view.scaleY;t.
push(V.replace({widget:new Si(l),block:!0,inclusive:!0,isBlockGap:!0}).range(i,o))}if(!r)break;i=r.to+1}return V.set(t)}updateDeco(){
let t=1,e=this.view.state.facet(vi).map(r=>(this.dynamicDecorationMap[t++]=typeof r=="function")?r(this.view):r),i=!1,s=this.
view.state.facet(la).map((r,o)=>{let l=typeof r=="function";return l&&(i=!0),l?r(this.view):r});for(s.length&&(this.dynamicDecorationMap[t++]=
i,e.push(et.join(s))),this.decorations=[this.editContextFormatting,...e,this.computeBlockGapDeco(),this.view.viewState.lineGapDeco];t<
this.decorations.length;)this.dynamicDecorationMap[t++]=!1;return this.decorations}scrollIntoView(t){if(t.isSnapshot){let f=this.
view.viewState.lineBlockAt(t.range.head);this.view.scrollDOM.scrollTop=f.top-t.yMargin,this.view.scrollDOM.scrollLeft=t.
xMargin;return}for(let f of this.view.state.facet(sa))try{if(f(this.view,t.range,t))return!0}catch(h){Bt(this.view.state,
h,"scroll handler")}let{range:e}=t,i=this.coordsAt(e.head,e.empty?e.assoc:e.head>e.anchor?-1:1),s;if(!i)return;!e.empty&&
(s=this.coordsAt(e.anchor,e.anchor>e.head?-1:1))&&(i={left:Math.min(i.left,s.left),top:Math.min(i.top,s.top),right:Math.
max(i.right,s.right),bottom:Math.max(i.bottom,s.bottom)});let r=fa(this.view),o={left:i.left-r.left,top:i.top-r.top,right:i.
right+r.right,bottom:i.bottom+r.bottom},{offsetWidth:l,offsetHeight:a}=this.view.scrollDOM;Jf(this.view.scrollDOM,o,e.head<
e.anchor?-1:1,t.x,t.y,Math.max(Math.min(t.xMargin,l),-l),Math.max(Math.min(t.yMargin,a),-a),this.view.textDirection==J.LTR)}};
function bc(n){return n.node.nodeType==1&&n.node.firstChild&&(n.offset==0||n.node.childNodes[n.offset-1].contentEditable==
"false")&&(n.offset==n.node.childNodes.length||n.node.childNodes[n.offset].contentEditable=="false")}function ca(n,t){let e=n.
observer.selectionRange;if(!e.focusNode)return null;let i=Hl(e.focusNode,e.focusOffset),s=Fl(e.focusNode,e.focusOffset),
r=i||s;if(s&&i&&s.node!=i.node){let l=U.get(s.node);if(!l||l instanceof jt&&l.text!=s.node.nodeValue)r=s;else if(n.docView.
lastCompositionAfterCursor){let a=U.get(i.node);!a||a instanceof jt&&a.text!=i.node.nodeValue||(r=s)}}if(n.docView.lastCompositionAfterCursor=
r!=i,!r)return null;let o=t-r.offset;return{from:o,to:o+r.node.nodeValue.length,node:r.node}}function yc(n,t,e){let i=ca(
n,e);if(!i)return null;let{node:s,from:r,to:o}=i,l=s.nodeValue;if(/[\n\r]/.test(l)||n.state.doc.sliceString(i.from,i.to)!=
l)return null;let a=t.invertedDesc,f=new Wt(a.mapPos(r),a.mapPos(o),r,o),h=[];for(let c=s.parentNode;;c=c.parentNode){let u=U.
get(c);if(u instanceof re)h.push({node:c,deco:u.mark});else{if(u instanceof ot||c.nodeName=="DIV"&&c.parentNode==n.contentDOM)
return{range:f,text:s,marks:h,line:c};if(c!=n.contentDOM)h.push({node:c,deco:new wi({inclusive:!0,attributes:rc(c),tagName:c.
tagName.toLowerCase()})});else return null}}}function kc(n,t){return n.nodeType!=1?0:(t&&n.childNodes[t-1].contentEditable==
"false"?1:0)|(t<n.childNodes.length&&n.childNodes[t].contentEditable=="false"?2:0)}var wc=class{constructor(){this.changes=
[]}compareRange(t,e){yn(t,e,this.changes)}comparePoint(t,e){yn(t,e,this.changes)}boundChange(t){yn(t,t,this.changes)}};function xc(n,t,e){
let i=new wc;return et.compare(n,t,e,i),i.changes}function Sc(n,t){for(let e=n;e&&e!=t;e=e.assignedSlot||e.parentNode)if(e.
nodeType==1&&e.contentEditable=="false")return!0;return!1}function vc(n,t){let e=!1;return t&&n.iterChangedRanges((i,s)=>{
i<t.to&&s>t.from&&(e=!0)}),e}function Cc(n,t,e=1){let i=n.charCategorizer(t),s=n.doc.lineAt(t),r=t-s.from;if(s.length==0)
return C.cursor(t);r==0?e=1:r==s.length&&(e=-1);let o=r,l=r;e<0?o=st(s.text,r,!1):l=st(s.text,r);let a=i(s.text.slice(o,
l));for(;o>0;){let f=st(s.text,o,!1);if(i(s.text.slice(f,o))!=a)break;o=f}for(;l<s.length;){let f=st(s.text,l);if(i(s.text.
slice(l,f))!=a)break;l=f}return C.range(o+s.from,l+s.from)}function Ac(n,t){return t.left>n?t.left-n:Math.max(0,n-t.right)}
function Mc(n,t){return t.top>n?t.top-n:Math.max(0,n-t.bottom)}function Ls(n,t){return n.top<t.bottom-1&&n.bottom>t.top+
1}function ll(n,t){return t<n.top?{top:t,left:n.left,right:n.right,bottom:n.bottom}:n}function al(n,t){return t>n.bottom?
{top:n.top,left:n.left,right:n.right,bottom:t}:n}function Ks(n,t,e){let i,s,r,o,l=!1,a,f,h,c;for(let p=n.firstChild;p;p=
p.nextSibling){let g=Ke(p);for(let y=0;y<g.length;y++){let w=g[y];s&&Ls(s,w)&&(w=ll(al(w,s.bottom),s.top));let M=Ac(t,w),
L=Mc(e,w);if(M==0&&L==0)return p.nodeType==3?hl(p,t,e):Ks(p,t,e);(!i||o>L||o==L&&r>M)&&(i=p,s=w,r=M,o=L,l=M?t<w.left?y>0:
y<g.length-1:!0),M==0?e>w.bottom&&(!h||h.bottom<w.bottom)?(a=p,h=w):e<w.top&&(!c||c.top>w.top)&&(f=p,c=w):h&&Ls(h,w)?h=al(
h,w.bottom):c&&Ls(c,w)&&(c=ll(c,w.top))}}if(h&&h.bottom>=e?(i=a,s=h):c&&c.top<=e&&(i=f,s=c),!i)return{node:n,offset:0};let u=Math.
max(s.left,Math.min(s.right,t));if(i.nodeType==3)return hl(i,u,e);if(l&&i.contentEditable!="false")return Ks(i,u,e);let d=Array.
prototype.indexOf.call(n.childNodes,i)+(t>=(s.left+s.right)/2?1:0);return{node:n,offset:d}}function hl(n,t,e){let i=n.nodeValue.
length,s=-1,r=1e9,o=0;for(let l=0;l<i;l++){let a=ve(n,l,l+1).getClientRects();for(let f=0;f<a.length;f++){let h=a[f];if(h.
top==h.bottom)continue;o||(o=t-h.left);let c=(h.top>e?h.top-e:e-h.bottom)-1;if(h.left-1<=t&&h.right+1>=t&&c<r){let u=t>=
(h.left+h.right)/2,d=u;if((E.chrome||E.gecko)&&ve(n,l).getBoundingClientRect().left==h.right&&(d=!u),c<=0)return{node:n,
offset:l+(d?1:0)};s=l+(d?1:0),r=c}}}return{node:n,offset:s>-1?s:o>0?n.nodeValue.length:0}}function ua(n,t,e,i=-1){var s,
r;let o=n.contentDOM.getBoundingClientRect(),l=o.top+n.viewState.paddingTop,a,{docHeight:f}=n.viewState,{x:h,y:c}=t,u=c-
l;if(u<0)return 0;if(u>f)return n.state.doc.length;for(let B=n.viewState.heightOracle.textHeight/2,k=!1;a=n.elementAtHeight(
u),a.type!=gt.Text;)for(;u=i>0?a.bottom+B:a.top-B,!(u>=0&&u<=f);){if(k)return e?null:0;k=!0,i=-i}c=l+u;let d=a.from;if(d<
n.viewport.from)return n.viewport.from==0?0:e?null:fl(n,o,a,h,c);if(d>n.viewport.to)return n.viewport.to==n.state.doc.length?
n.state.doc.length:e?null:fl(n,o,a,h,c);let p=n.dom.ownerDocument,g=n.root.elementFromPoint?n.root:p,y=g.elementFromPoint(
h,c);y&&!n.contentDOM.contains(y)&&(y=null),y||(h=Math.max(o.left+1,Math.min(o.right-1,h)),y=g.elementFromPoint(h,c),y&&
!n.contentDOM.contains(y)&&(y=null));let w,M=-1;if(y&&((s=n.docView.nearest(y))===null||s===void 0?void 0:s.isEditable)!=
!1){if(p.caretPositionFromPoint){let B=p.caretPositionFromPoint(h,c);B&&({offsetNode:w,offset:M}=B)}else if(p.caretRangeFromPoint){
let B=p.caretRangeFromPoint(h,c);B&&({startContainer:w,startOffset:M}=B)}w&&(!n.contentDOM.contains(w)||E.safari&&Dc(w,M,
h)||E.chrome&&Tc(w,M,h))&&(w=void 0),w&&(M=Math.min(qt(w),M))}if(!w||!n.docView.dom.contains(w)){let B=ot.find(n.docView,
d);if(!B)return u>a.top+a.height/2?a.to:a.from;({node:w,offset:M}=Ks(B.dom,h,c))}let L=n.docView.nearest(w);if(!L)return null;
if(L.isWidget&&((r=L.dom)===null||r===void 0?void 0:r.nodeType)==1){let B=L.dom.getBoundingClientRect();return t.y<B.top||
t.y<=B.bottom&&t.x<=(B.left+B.right)/2?L.posAtStart:L.posAtEnd}else return L.localPosFromDOM(w,M)+L.posAtStart}function fl(n,t,e,i,s){
let r=Math.round((i-t.left)*n.defaultCharacterWidth);if(n.lineWrapping&&e.height>n.defaultLineHeight*1.5){let l=n.viewState.
heightOracle.textHeight,a=Math.floor((s-e.top-(n.defaultLineHeight-l)*.5)/l);r+=a*n.viewState.heightOracle.lineLength}let o=n.
state.sliceDoc(e.from,e.to);return e.from+Go(o,r,n.state.tabSize)}function da(n,t,e){let i,s=n;if(n.nodeType!=3||t!=(i=n.
nodeValue.length))return!1;for(;;){let r=s.nextSibling;if(r){if(r.nodeName=="BR")break;return!1}else{let o=s.parentNode;
if(!o||o.nodeName=="DIV")break;s=o}}return ve(n,i-1,i).getBoundingClientRect().right>e}function Dc(n,t,e){return da(n,t,
e)}function Tc(n,t,e){if(t!=0)return da(n,t,e);for(let s=n;;){let r=s.parentNode;if(!r||r.nodeType!=1||r.firstChild!=s)return!1;
if(r.classList.contains("cm-line"))break;s=r}let i=n.nodeType==1?n.getBoundingClientRect():ve(n,0,Math.max(n.nodeValue.length,
1)).getBoundingClientRect();return e-i.left>5}function $s(n,t,e){let i=n.lineBlockAt(t);if(Array.isArray(i.type)){let s;
for(let r of i.type){if(r.from>t)break;if(!(r.to<t)){if(r.from<t&&r.to>t)return r;(!s||r.type==gt.Text&&(s.type!=r.type||
(e<0?r.from<t:r.to>t)))&&(s=r)}}return s||i}return i}function Lc(n,t,e,i){let s=$s(n,t.head,t.assoc||-1),r=!i||s.type!=gt.
Text||!(n.lineWrapping||s.widgetLineBreaks)?null:n.coordsAtPos(t.assoc<0&&t.head>s.from?t.head-1:t.head);if(r){let o=n.dom.
getBoundingClientRect(),l=n.textDirectionAt(s.from),a=n.posAtCoords({x:e==(l==J.LTR)?o.right-1:o.left+1,y:(r.top+r.bottom)/
2});if(a!=null)return C.cursor(a,e?-1:1)}return C.cursor(e?s.to:s.from,e?-1:1)}function cl(n,t,e,i){let s=n.state.doc.lineAt(
t.head),r=n.bidiSpans(s),o=n.textDirectionAt(s.from);for(let l=t,a=null;;){let f=pc(s,r,o,l,e),h=Xl;if(!f){if(s.number==
(e?n.state.doc.lines:1))return l;h=`
`,s=n.state.doc.line(s.number+(e?1:-1)),r=n.bidiSpans(s),f=n.visualLineSide(s,!e)}if(a){if(!a(h))return l}else{if(!i)return f;
a=i(h)}l=f}}function Ec(n,t,e){let i=n.state.charCategorizer(t),s=i(e);return r=>{let o=i(r);return s==Ot.Space&&(s=o),s==
o}}function Oc(n,t,e,i){let s=t.head,r=e?1:-1;if(s==(e?n.state.doc.length:0))return C.cursor(s,t.assoc);let o=t.goalColumn,
l,a=n.contentDOM.getBoundingClientRect(),f=n.coordsAtPos(s,t.assoc||-1),h=n.documentTop;if(f)o==null&&(o=f.left-a.left),
l=r<0?f.top:f.bottom;else{let d=n.viewState.lineBlockAt(s);o==null&&(o=Math.min(a.right-a.left,n.defaultCharacterWidth*(s-
d.from))),l=(r<0?d.top:d.bottom)+h}let c=a.left+o,u=i??n.viewState.heightOracle.textHeight>>1;for(let d=0;;d+=10){let p=l+
(u+d)*r,g=ua(n,{x:c,y:p},!1,r);if(p<a.top||p>a.bottom||(r<0?g<s:g>s)){let y=n.docView.coordsForChar(g),w=!y||p<y.top?-1:
1;return C.cursor(g,w,void 0,o)}}}function gi(n,t,e){for(;;){let i=0;for(let s of n)s.between(t-1,t+1,(r,o,l)=>{if(t>r&&
t<o){let a=i||e||(t-r<o-t?-1:1);t=a<0?r:o,i=a}});if(!i)return t}}function pa(n,t){let e=null;for(let i=0;i<t.ranges.length;i++){
let s=t.ranges[i],r=null;if(s.empty){let o=gi(n,s.from,0);o!=s.from&&(r=C.cursor(o,-1))}else{let o=gi(n,s.from,-1),l=gi(
n,s.to,1);(o!=s.from||l!=s.to)&&(r=C.range(s.from==s.anchor?o:l,s.from==s.head?o:l))}r&&(e||(e=t.ranges.slice()),e[i]=r)}
return e?C.create(e,t.mainIndex):t}function Es(n,t,e){let i=gi(n.state.facet(Di).map(s=>s(n)),e.from,t.head>e.from?-1:1);
return i==e.from?e:C.cursor(i,i<e.from?1:-1)}var fi="\uFFFF",Us=class{constructor(t,e){this.points=t,this.text="",this.lineSeparator=
e.facet(_.lineSeparator)}append(t){this.text+=t}lineBreak(){this.text+=fi}readRange(t,e){if(!t)return this;let i=t.parentNode;
for(let s=t;;){this.findPointBefore(i,s);let r=this.text.length;this.readNode(s);let o=s.nextSibling;if(o==e)break;let l=U.
get(s),a=U.get(o);(l&&a?l.breakAfter:(l?l.breakAfter:xn(s))||xn(o)&&(s.nodeName!="BR"||s.cmIgnore)&&this.text.length>r)&&
!Pc(o,e)&&this.lineBreak(),s=o}return this.findPointBefore(i,e),this}readTextNode(t){let e=t.nodeValue;for(let i of this.
points)i.node==t&&(i.pos=this.text.length+Math.min(i.offset,e.length));for(let i=0,s=this.lineSeparator?null:/\r\n?|\n/g;;){
let r=-1,o=1,l;if(this.lineSeparator?(r=e.indexOf(this.lineSeparator,i),o=this.lineSeparator.length):(l=s.exec(e))&&(r=l.
index,o=l[0].length),this.append(e.slice(i,r<0?e.length:r)),r<0)break;if(this.lineBreak(),o>1)for(let a of this.points)a.
node==t&&a.pos>this.text.length&&(a.pos-=o-1);i=r+o}}readNode(t){if(t.cmIgnore)return;let e=U.get(t),i=e&&e.overrideDOMText;
if(i!=null){this.findPointInside(t,i.length);for(let s=i.iter();!s.next().done;)s.lineBreak?this.lineBreak():this.append(
s.value)}else t.nodeType==3?this.readTextNode(t):t.nodeName=="BR"?t.nextSibling&&this.lineBreak():t.nodeType==1&&this.readRange(
t.firstChild,null)}findPointBefore(t,e){for(let i of this.points)i.node==t&&t.childNodes[i.offset]==e&&(i.pos=this.text.
length)}findPointInside(t,e){for(let i of this.points)(t.nodeType==3?i.node==t:t.contains(i.node))&&(i.pos=this.text.length+
(Bc(t,i.node,i.offset)?e:0))}};function Bc(n,t,e){for(;;){if(!t||e<qt(t))return!1;if(t==n)return!0;e=Se(t)+1,t=t.parentNode}}
function Pc(n,t){let e;for(;!(n==t||!n);n=n.nextSibling){let i=U.get(n);if(!(i?.isWidget||n.cmIgnore))return!1;i&&(e||(e=
[])).push(i)}if(e)for(let i of e){let s=i.overrideDOMText;if(s?.length)return!1}return!0}var Dn=class{constructor(t,e){this.
node=t,this.offset=e,this.pos=-1}},_s=class{constructor(t,e,i,s){this.typeOver=s,this.bounds=null,this.text="",this.domChanged=
e>-1;let{impreciseHead:r,impreciseAnchor:o}=t.docView;if(t.state.readOnly&&e>-1)this.newSel=null;else if(e>-1&&(this.bounds=
t.docView.domBoundsAround(e,i,0))){let l=r||o?[]:Ic(t),a=new Us(l,t.state);a.readRange(this.bounds.startDOM,this.bounds.
endDOM),this.text=a.text,this.newSel=Nc(l,this.bounds.from)}else{let l=t.observer.selectionRange,a=r&&r.node==l.focusNode&&
r.offset==l.focusOffset||!Ns(t.contentDOM,l.focusNode)?t.state.selection.main.head:t.docView.posFromDOM(l.focusNode,l.focusOffset),
f=o&&o.node==l.anchorNode&&o.offset==l.anchorOffset||!Ns(t.contentDOM,l.anchorNode)?t.state.selection.main.anchor:t.docView.
posFromDOM(l.anchorNode,l.anchorOffset),h=t.viewport;if((E.ios||E.chrome)&&t.state.selection.main.empty&&a!=f&&(h.from>0||
h.to<t.state.doc.length)){let c=Math.min(a,f),u=Math.max(a,f),d=h.from-c,p=h.to-u;(d==0||d==1||c==0)&&(p==0||p==-1||u==t.
state.doc.length)&&(a=0,f=t.state.doc.length)}this.newSel=C.single(f,a)}}};function ma(n,t){let e,{newSel:i}=t,s=n.state.
selection.main,r=n.inputState.lastKeyTime>Date.now()-100?n.inputState.lastKeyCode:-1;if(t.bounds){let{from:o,to:l}=t.bounds,
a=s.from,f=null;(r===8||E.android&&t.text.length<l-o)&&(a=s.to,f="end");let h=ga(n.state.doc.sliceString(o,l,fi),t.text,
a-o,f);h&&(E.chrome&&r==13&&h.toB==h.from+2&&t.text.slice(h.from,h.toB)==fi+fi&&h.toB--,e={from:o+h.from,to:o+h.toA,insert:z.
of(t.text.slice(h.from,h.toB).split(fi))})}else i&&(!n.hasFocus&&n.state.facet(Zt)||i.main.eq(s))&&(i=null);if(!e&&!i)return!1;
if(!e&&t.typeOver&&!s.empty&&i&&i.main.empty?e={from:s.from,to:s.to,insert:n.state.doc.slice(s.from,s.to)}:(E.mac||E.android)&&
e&&e.from==e.to&&e.from==s.head-1&&/^\. ?$/.test(e.insert.toString())&&n.contentDOM.getAttribute("autocorrect")=="off"?(i&&
e.insert.length==2&&(i=C.single(i.main.anchor-1,i.main.head-1)),e={from:e.from,to:e.to,insert:z.of([e.insert.toString().
replace("."," ")])}):e&&e.from>=s.from&&e.to<=s.to&&(e.from!=s.from||e.to!=s.to)&&s.to-s.from-(e.to-e.from)<=4?e={from:s.
from,to:s.to,insert:n.state.doc.slice(s.from,e.from).append(e.insert).append(n.state.doc.slice(e.to,s.to))}:E.chrome&&e&&
e.from==e.to&&e.from==s.head&&e.insert.toString()==`
 `&&n.lineWrapping&&(i&&(i=C.single(i.main.anchor-1,i.main.head-1)),e={from:s.from,to:s.to,insert:z.of([" "])}),e)return br(
n,e,i,r);if(i&&!i.main.eq(s)){let o=!1,l="select";return n.inputState.lastSelectionTime>Date.now()-50&&(n.inputState.lastSelectionOrigin==
"select"&&(o=!0),l=n.inputState.lastSelectionOrigin,l=="select.pointer"&&(i=pa(n.state.facet(Di).map(a=>a(n)),i))),n.dispatch(
{selection:i,scrollIntoView:o,userEvent:l}),!0}else return!1}function br(n,t,e,i=-1){if(E.ios&&n.inputState.flushIOSKey(
t))return!0;let s=n.state.selection.main;if(E.android&&(t.to==s.to&&(t.from==s.from||t.from==s.from-1&&n.state.sliceDoc(
t.from,s.from)==" ")&&t.insert.length==1&&t.insert.lines==2&&je(n.contentDOM,"Enter",13)||(t.from==s.from-1&&t.to==s.to&&
t.insert.length==0||i==8&&t.insert.length<t.to-t.from&&t.to>s.head)&&je(n.contentDOM,"Backspace",8)||t.from==s.from&&t.to==
s.to+1&&t.insert.length==0&&je(n.contentDOM,"Delete",46)))return!0;let r=t.insert.toString();n.inputState.composing>=0&&
n.inputState.composing++;let o,l=()=>o||(o=Rc(n,t,e));return n.state.facet(ta).some(a=>a(n,t.from,t.to,r,l))||n.dispatch(
l()),!0}function Rc(n,t,e){let i,s=n.state,r=s.selection.main,o=-1;if(t.from==t.to&&t.from<r.from||t.from>r.to){let a=t.
from<r.from?-1:1,f=a<0?r.from:r.to,h=gi(s.facet(Di).map(c=>c(n)),f,a);t.from==h&&(o=h)}if(o>-1)i={changes:t,selection:C.
cursor(t.from+t.insert.length,-1)};else if(t.from>=r.from&&t.to<=r.to&&t.to-t.from>=(r.to-r.from)/3&&(!e||e.main.empty&&
e.main.from==t.from+t.insert.length)&&n.inputState.composing<0){let a=r.from<t.from?s.sliceDoc(r.from,t.from):"",f=r.to>
t.to?s.sliceDoc(t.to,r.to):"";i=s.replaceSelection(n.state.toText(a+t.insert.sliceString(0,void 0,n.state.lineBreak)+f))}else{
let a=s.changes(t),f=e&&e.main.to<=a.newLength?e.main:void 0;if(s.selection.ranges.length>1&&n.inputState.composing>=0&&
t.to<=r.to&&t.to>=r.to-10){let h=n.state.sliceDoc(t.from,t.to),c,u=e&&ca(n,e.main.head);if(u){let g=t.insert.length-(t.to-
t.from);c={from:u.from,to:u.to-g}}else c=n.state.doc.lineAt(r.head);let d=r.to-t.to,p=r.to-r.from;i=s.changeByRange(g=>{
if(g.from==r.from&&g.to==r.to)return{changes:a,range:f||g.map(a)};let y=g.to-d,w=y-h.length;if(g.to-g.from!=p||n.state.sliceDoc(
w,y)!=h||g.to>=c.from&&g.from<=c.to)return{range:g};let M=s.changes({from:w,to:y,insert:t.insert}),L=g.to-r.to;return{changes:M,
range:f?C.range(Math.max(0,f.anchor+L),Math.max(0,f.head+L)):g.map(M)}})}else i={changes:a,selection:f&&s.selection.replaceRange(
f)}}let l="input.type";return(n.composing||n.inputState.compositionPendingChange&&n.inputState.compositionEndedAt>Date.now()-
50)&&(n.inputState.compositionPendingChange=!1,l+=".compose",n.inputState.compositionFirstChange&&(l+=".start",n.inputState.
compositionFirstChange=!1)),s.update(i,{userEvent:l,scrollIntoView:!0})}function ga(n,t,e,i){let s=Math.min(n.length,t.length),
r=0;for(;r<s&&n.charCodeAt(r)==t.charCodeAt(r);)r++;if(r==s&&n.length==t.length)return null;let o=n.length,l=t.length;for(;o>
0&&l>0&&n.charCodeAt(o-1)==t.charCodeAt(l-1);)o--,l--;if(i=="end"){let a=Math.max(0,r-Math.min(o,l));e-=o+a-r}if(o<r&&n.
length<t.length){let a=e<=r&&e>=o?r-e:0;r-=a,l=r+(l-o),o=r}else if(l<r){let a=e<=r&&e>=l?r-e:0;r-=a,o=r+(o-l),l=r}return{
from:r,toA:o,toB:l}}function Ic(n){let t=[];if(n.root.activeElement!=n.contentDOM)return t;let{anchorNode:e,anchorOffset:i,
focusNode:s,focusOffset:r}=n.observer.selectionRange;return e&&(t.push(new Dn(e,i)),(s!=e||r!=i)&&t.push(new Dn(s,r))),t}
function Nc(n,t){if(n.length==0)return null;let e=n[0].pos,i=n.length==2?n[1].pos:e;return e>-1&&i>-1?C.single(e+t,i+t):
null}var Gs=class{setSelectionOrigin(t){this.lastSelectionOrigin=t,this.lastSelectionTime=Date.now()}constructor(t){this.
view=t,this.lastKeyCode=0,this.lastKeyTime=0,this.lastTouchTime=0,this.lastFocusTime=0,this.lastScrollTop=0,this.lastScrollLeft=
0,this.pendingIOSKey=void 0,this.tabFocusMode=-1,this.lastSelectionOrigin=null,this.lastSelectionTime=0,this.lastContextMenu=
0,this.scrollHandlers=[],this.handlers=Object.create(null),this.composing=-1,this.compositionFirstChange=null,this.compositionEndedAt=
0,this.compositionPendingKey=!1,this.compositionPendingChange=!1,this.mouseSelection=null,this.draggedContent=null,this.
handleEvent=this.handleEvent.bind(this),this.notifiedFocused=t.hasFocus,E.safari&&t.contentDOM.addEventListener("input",
()=>null),E.gecko&&Jc(t.contentDOM.ownerDocument)}handleEvent(t){!jc(this.view,t)||this.ignoreDuringComposition(t)||t.type==
"keydown"&&this.keydown(t)||(this.view.updateState!=0?Promise.resolve().then(()=>this.runHandlers(t.type,t)):this.runHandlers(
t.type,t))}runHandlers(t,e){let i=this.handlers[t];if(i){for(let s of i.observers)s(this.view,e);for(let s of i.handlers){
if(e.defaultPrevented)break;if(s(this.view,e)){e.preventDefault();break}}}}ensureHandlers(t){let e=Hc(t),i=this.handlers,
s=this.view.contentDOM;for(let r in e)if(r!="scroll"){let o=!e[r].handlers.length,l=i[r];l&&o!=!l.handlers.length&&(s.removeEventListener(
r,this.handleEvent),l=null),l||s.addEventListener(r,this.handleEvent,{passive:o})}for(let r in i)r!="scroll"&&!e[r]&&s.removeEventListener(
r,this.handleEvent);this.handlers=e}keydown(t){if(this.lastKeyCode=t.keyCode,this.lastKeyTime=Date.now(),t.keyCode==9&&this.
tabFocusMode>-1&&(!this.tabFocusMode||Date.now()<=this.tabFocusMode))return!0;if(this.tabFocusMode>0&&t.keyCode!=27&&ya.
indexOf(t.keyCode)<0&&(this.tabFocusMode=-1),E.android&&E.chrome&&!t.synthetic&&(t.keyCode==13||t.keyCode==8))return this.
view.observer.delayAndroidKey(t.key,t.keyCode),!0;let e;return E.ios&&!t.synthetic&&!t.altKey&&!t.metaKey&&((e=ba.find(i=>i.
keyCode==t.keyCode))&&!t.ctrlKey||Fc.indexOf(t.key)>-1&&t.ctrlKey&&!t.shiftKey)?(this.pendingIOSKey=e||t,setTimeout(()=>this.
flushIOSKey(),250),!0):(t.keyCode!=229&&this.view.observer.forceFlush(),!1)}flushIOSKey(t){let e=this.pendingIOSKey;return!e||
e.key=="Enter"&&t&&t.from<t.to&&/^\S+$/.test(t.insert.toString())?!1:(this.pendingIOSKey=void 0,je(this.view.contentDOM,
e.key,e.keyCode,e instanceof KeyboardEvent?e:void 0))}ignoreDuringComposition(t){return!/^key/.test(t.type)||t.synthetic?
!1:this.composing>0?!0:E.safari&&!E.ios&&this.compositionPendingKey&&Date.now()-this.compositionEndedAt<100?(this.compositionPendingKey=
!1,!0):!1}startMouseSelection(t){this.mouseSelection&&this.mouseSelection.destroy(),this.mouseSelection=t}update(t){this.
view.observer.update(t),this.mouseSelection&&this.mouseSelection.update(t),this.draggedContent&&t.docChanged&&(this.draggedContent=
this.draggedContent.map(t.changes)),t.transactions.length&&(this.lastKeyCode=this.lastSelectionTime=0)}destroy(){this.mouseSelection&&
this.mouseSelection.destroy()}};function ul(n,t){return(e,i)=>{try{return t.call(n,i,e)}catch(s){Bt(e.state,s)}}}function Hc(n){
let t=Object.create(null);function e(i){return t[i]||(t[i]={observers:[],handlers:[]})}for(let i of n){let s=i.spec,r=s&&
s.plugin.domEventHandlers,o=s&&s.plugin.domEventObservers;if(r)for(let l in r){let a=r[l];a&&e(l).handlers.push(ul(i.value,
a))}if(o)for(let l in o){let a=o[l];a&&e(l).observers.push(ul(i.value,a))}}for(let i in Pt)e(i).handlers.push(Pt[i]);for(let i in Mt)
e(i).observers.push(Mt[i]);return t}var ba=[{key:"Backspace",keyCode:8,inputType:"deleteContentBackward"},{key:"Enter",keyCode:13,
inputType:"insertParagraph"},{key:"Enter",keyCode:13,inputType:"insertLineBreak"},{key:"Delete",keyCode:46,inputType:"de\
leteContentForward"}],Fc="dthko",ya=[16,17,18,20,91,92,224,225],cn=6;function un(n){return Math.max(0,n)*.7+8}function Vc(n,t){
return Math.max(Math.abs(n.clientX-t.clientX),Math.abs(n.clientY-t.clientY))}var Xs=class{constructor(t,e,i,s){this.view=
t,this.startEvent=e,this.style=i,this.mustSelect=s,this.scrollSpeed={x:0,y:0},this.scrolling=-1,this.lastEvent=e,this.scrollParents=
Qf(t.contentDOM),this.atoms=t.state.facet(Di).map(o=>o(t));let r=t.contentDOM.ownerDocument;r.addEventListener("mousemov\
e",this.move=this.move.bind(this)),r.addEventListener("mouseup",this.up=this.up.bind(this)),this.extend=e.shiftKey,this.
multiple=t.state.facet(_.allowMultipleSelections)&&zc(t,e),this.dragging=qc(t,e)&&xa(e)==1?null:!1}start(t){this.dragging===
!1&&this.select(t)}move(t){if(t.buttons==0)return this.destroy();if(this.dragging||this.dragging==null&&Vc(this.startEvent,
t)<10)return;this.select(this.lastEvent=t);let e=0,i=0,s=0,r=0,o=this.view.win.innerWidth,l=this.view.win.innerHeight;this.
scrollParents.x&&({left:s,right:o}=this.scrollParents.x.getBoundingClientRect()),this.scrollParents.y&&({top:r,bottom:l}=
this.scrollParents.y.getBoundingClientRect());let a=fa(this.view);t.clientX-a.left<=s+cn?e=-un(s-t.clientX):t.clientX+a.
right>=o-cn&&(e=un(t.clientX-o)),t.clientY-a.top<=r+cn?i=-un(r-t.clientY):t.clientY+a.bottom>=l-cn&&(i=un(t.clientY-l)),
this.setScrollSpeed(e,i)}up(t){this.dragging==null&&this.select(this.lastEvent),this.dragging||t.preventDefault(),this.destroy()}destroy(){
this.setScrollSpeed(0,0);let t=this.view.contentDOM.ownerDocument;t.removeEventListener("mousemove",this.move),t.removeEventListener(
"mouseup",this.up),this.view.inputState.mouseSelection=this.view.inputState.draggedContent=null}setScrollSpeed(t,e){this.
scrollSpeed={x:t,y:e},t||e?this.scrolling<0&&(this.scrolling=setInterval(()=>this.scroll(),50)):this.scrolling>-1&&(clearInterval(
this.scrolling),this.scrolling=-1)}scroll(){let{x:t,y:e}=this.scrollSpeed;t&&this.scrollParents.x&&(this.scrollParents.x.
scrollLeft+=t,t=0),e&&this.scrollParents.y&&(this.scrollParents.y.scrollTop+=e,e=0),(t||e)&&this.view.win.scrollBy(t,e),
this.dragging===!1&&this.select(this.lastEvent)}select(t){let{view:e}=this,i=pa(this.atoms,this.style.get(t,this.extend,
this.multiple));(this.mustSelect||!i.eq(e.state.selection,this.dragging===!1))&&this.view.dispatch({selection:i,userEvent:"\
select.pointer"}),this.mustSelect=!1}update(t){t.transactions.some(e=>e.isUserEvent("input.type"))?this.destroy():this.style.
update(t)&&setTimeout(()=>this.select(this.lastEvent),20)}};function zc(n,t){let e=n.state.facet(Yl);return e.length?e[0](
t):E.mac?t.metaKey:t.ctrlKey}function Wc(n,t){let e=n.state.facet(Jl);return e.length?e[0](t):E.mac?!t.altKey:!t.ctrlKey}
function qc(n,t){let{main:e}=n.state.selection;if(e.empty)return!1;let i=yi(n.root);if(!i||i.rangeCount==0)return!0;let s=i.
getRangeAt(0).getClientRects();for(let r=0;r<s.length;r++){let o=s[r];if(o.left<=t.clientX&&o.right>=t.clientX&&o.top<=t.
clientY&&o.bottom>=t.clientY)return!0}return!1}function jc(n,t){if(!t.bubbles)return!0;if(t.defaultPrevented)return!1;for(let e=t.
target,i;e!=n.contentDOM;e=e.parentNode)if(!e||e.nodeType==11||(i=U.get(e))&&i.ignoreEvent(t))return!1;return!0}var Pt=Object.
create(null),Mt=Object.create(null),ka=E.ie&&E.ie_version<15||E.ios&&E.webkit_version<604;function Kc(n){let t=n.dom.parentNode;
if(!t)return;let e=t.appendChild(document.createElement("textarea"));e.style.cssText="position: fixed; left: -10000px; t\
op: 10px",e.focus(),setTimeout(()=>{n.focus(),e.remove(),wa(n,e.value)},50)}function Pn(n,t,e){for(let i of n.facet(t))e=
i(e,n);return e}function wa(n,t){t=Pn(n.state,pr,t);let{state:e}=n,i,s=1,r=e.toText(t),o=r.lines==e.selection.ranges.length;
if(Ys!=null&&e.selection.ranges.every(a=>a.empty)&&Ys==r.toString()){let a=-1;i=e.changeByRange(f=>{let h=e.doc.lineAt(f.
from);if(h.from==a)return{range:f};a=h.from;let c=e.toText((o?r.line(s++).text:t)+e.lineBreak);return{changes:{from:h.from,
insert:c},range:C.cursor(f.from+c.length)}})}else o?i=e.changeByRange(a=>{let f=r.line(s++);return{changes:{from:a.from,
to:a.to,insert:f.text},range:C.cursor(a.from+f.length)}}):i=e.replaceSelection(r);n.dispatch(i,{userEvent:"input.paste",
scrollIntoView:!0})}Mt.scroll=n=>{n.inputState.lastScrollTop=n.scrollDOM.scrollTop,n.inputState.lastScrollLeft=n.scrollDOM.
scrollLeft};Pt.keydown=(n,t)=>(n.inputState.setSelectionOrigin("select"),t.keyCode==27&&n.inputState.tabFocusMode!=0&&(n.
inputState.tabFocusMode=Date.now()+2e3),!1);Mt.touchstart=(n,t)=>{n.inputState.lastTouchTime=Date.now(),n.inputState.setSelectionOrigin(
"select.pointer")};Mt.touchmove=n=>{n.inputState.setSelectionOrigin("select.pointer")};Pt.mousedown=(n,t)=>{if(n.observer.
flush(),n.inputState.lastTouchTime>Date.now()-2e3)return!1;let e=null;for(let i of n.state.facet(Ql))if(e=i(n,t),e)break;
if(!e&&t.button==0&&(e=_c(n,t)),e){let i=!n.hasFocus;n.inputState.startMouseSelection(new Xs(n,t,e,i)),i&&n.observer.ignore(
()=>{Rl(n.contentDOM);let r=n.root.activeElement;r&&!r.contains(n.contentDOM)&&r.blur()});let s=n.inputState.mouseSelection;
if(s)return s.start(t),s.dragging===!1}else n.inputState.setSelectionOrigin("select.pointer");return!1};function dl(n,t,e,i){
if(i==1)return C.cursor(t,e);if(i==2)return Cc(n.state,t,e);{let s=ot.find(n.docView,t),r=n.state.doc.lineAt(s?s.posAtEnd:
t),o=s?s.posAtStart:r.from,l=s?s.posAtEnd:r.to;return l<n.state.doc.length&&l==r.to&&l++,C.range(o,l)}}var pl=(n,t,e)=>t>=
e.top&&t<=e.bottom&&n>=e.left&&n<=e.right;function $c(n,t,e,i){let s=ot.find(n.docView,t);if(!s)return 1;let r=t-s.posAtStart;
if(r==0)return 1;if(r==s.length)return-1;let o=s.coordsAt(r,-1);if(o&&pl(e,i,o))return-1;let l=s.coordsAt(r,1);return l&&
pl(e,i,l)?1:o&&o.bottom>=i?-1:1}function ml(n,t){let e=n.posAtCoords({x:t.clientX,y:t.clientY},!1);return{pos:e,bias:$c(
n,e,t.clientX,t.clientY)}}var Uc=E.ie&&E.ie_version<=11,gl=null,bl=0,yl=0;function xa(n){if(!Uc)return n.detail;let t=gl,
e=yl;return gl=n,yl=Date.now(),bl=!t||e>Date.now()-400&&Math.abs(t.clientX-n.clientX)<2&&Math.abs(t.clientY-n.clientY)<2?
(bl+1)%3:1}function _c(n,t){let e=ml(n,t),i=xa(t),s=n.state.selection;return{update(r){r.docChanged&&(e.pos=r.changes.mapPos(
e.pos),s=s.map(r.changes))},get(r,o,l){let a=ml(n,r),f,h=dl(n,a.pos,a.bias,i);if(e.pos!=a.pos&&!o){let c=dl(n,e.pos,e.bias,
i),u=Math.min(c.from,h.from),d=Math.max(c.to,h.to);h=u<h.from?C.range(u,d):C.range(d,u)}return o?s.replaceRange(s.main.extend(
h.from,h.to)):l&&i==1&&s.ranges.length>1&&(f=Gc(s,a.pos))?f:l?s.addRange(h):C.create([h])}}}function Gc(n,t){for(let e=0;e<
n.ranges.length;e++){let{from:i,to:s}=n.ranges[e];if(i<=t&&s>=t)return C.create(n.ranges.slice(0,e).concat(n.ranges.slice(
e+1)),n.mainIndex==e?0:n.mainIndex-(n.mainIndex>e?1:0))}return null}Pt.dragstart=(n,t)=>{let{selection:{main:e}}=n.state;
if(t.target.draggable){let s=n.docView.nearest(t.target);if(s&&s.isWidget){let r=s.posAtStart,o=r+s.length;(r>=e.to||o<=
e.from)&&(e=C.range(r,o))}}let{inputState:i}=n;return i.mouseSelection&&(i.mouseSelection.dragging=!0),i.draggedContent=
e,t.dataTransfer&&(t.dataTransfer.setData("Text",Pn(n.state,mr,n.state.sliceDoc(e.from,e.to))),t.dataTransfer.effectAllowed=
"copyMove"),!1};Pt.dragend=n=>(n.inputState.draggedContent=null,!1);function kl(n,t,e,i){if(e=Pn(n.state,pr,e),!e)return;
let s=n.posAtCoords({x:t.clientX,y:t.clientY},!1),{draggedContent:r}=n.inputState,o=i&&r&&Wc(n,t)?{from:r.from,to:r.to}:
null,l={from:s,insert:e},a=n.state.changes(o?[o,l]:l);n.focus(),n.dispatch({changes:a,selection:{anchor:a.mapPos(s,-1),head:a.
mapPos(s,1)},userEvent:o?"move.drop":"input.drop"}),n.inputState.draggedContent=null}Pt.drop=(n,t)=>{if(!t.dataTransfer)
return!1;if(n.state.readOnly)return!0;let e=t.dataTransfer.files;if(e&&e.length){let i=Array(e.length),s=0,r=()=>{++s==e.
length&&kl(n,t,i.filter(o=>o!=null).join(n.state.lineBreak),!1)};for(let o=0;o<e.length;o++){let l=new FileReader;l.onerror=
r,l.onload=()=>{/[\x00-\x08\x0e-\x1f]{2}/.test(l.result)||(i[o]=l.result),r()},l.readAsText(e[o])}return!0}else{let i=t.
dataTransfer.getData("Text");if(i)return kl(n,t,i,!0),!0}return!1};Pt.paste=(n,t)=>{if(n.state.readOnly)return!0;n.observer.
flush();let e=ka?null:t.clipboardData;return e?(wa(n,e.getData("text/plain")||e.getData("text/uri-list")),!0):(Kc(n),!1)};
function Xc(n,t){let e=n.dom.parentNode;if(!e)return;let i=e.appendChild(document.createElement("textarea"));i.style.cssText=
"position: fixed; left: -10000px; top: 10px",i.value=t,i.focus(),i.selectionEnd=t.length,i.selectionStart=0,setTimeout(()=>{
i.remove(),n.focus()},50)}function Yc(n){let t=[],e=[],i=!1;for(let s of n.selection.ranges)s.empty||(t.push(n.sliceDoc(
s.from,s.to)),e.push(s));if(!t.length){let s=-1;for(let{from:r}of n.selection.ranges){let o=n.doc.lineAt(r);o.number>s&&
(t.push(o.text),e.push({from:o.from,to:Math.min(n.doc.length,o.to+1)})),s=o.number}i=!0}return{text:Pn(n,mr,t.join(n.lineBreak)),
ranges:e,linewise:i}}var Ys=null;Pt.copy=Pt.cut=(n,t)=>{let{text:e,ranges:i,linewise:s}=Yc(n.state);if(!e&&!s)return!1;Ys=
s?e:null,t.type=="cut"&&!n.state.readOnly&&n.dispatch({changes:i,scrollIntoView:!0,userEvent:"delete.cut"});let r=ka?null:
t.clipboardData;return r?(r.clearData(),r.setData("text/plain",e),!0):(Xc(n,e),!1)};var Sa=St.define();function va(n,t){
let e=[];for(let i of n.facet(ea)){let s=i(n,t);s&&e.push(s)}return e.length?n.update({effects:e,annotations:Sa.of(!0)}):
null}function Ca(n){setTimeout(()=>{let t=n.hasFocus;if(t!=n.inputState.notifiedFocused){let e=va(n.state,t);e?n.dispatch(
e):n.update([])}},10)}Mt.focus=n=>{n.inputState.lastFocusTime=Date.now(),!n.scrollDOM.scrollTop&&(n.inputState.lastScrollTop||
n.inputState.lastScrollLeft)&&(n.scrollDOM.scrollTop=n.inputState.lastScrollTop,n.scrollDOM.scrollLeft=n.inputState.lastScrollLeft),
Ca(n)};Mt.blur=n=>{n.observer.clearSelectionRange(),Ca(n)};Mt.compositionstart=Mt.compositionupdate=n=>{n.observer.editContext||
(n.inputState.compositionFirstChange==null&&(n.inputState.compositionFirstChange=!0),n.inputState.composing<0&&(n.inputState.
composing=0))};Mt.compositionend=n=>{n.observer.editContext||(n.inputState.composing=-1,n.inputState.compositionEndedAt=
Date.now(),n.inputState.compositionPendingKey=!0,n.inputState.compositionPendingChange=n.observer.pendingRecords().length>
0,n.inputState.compositionFirstChange=null,E.chrome&&E.android?n.observer.flushSoon():n.inputState.compositionPendingChange?
Promise.resolve().then(()=>n.observer.flush()):setTimeout(()=>{n.inputState.composing<0&&n.docView.hasComposition&&n.update(
[])},50))};Mt.contextmenu=n=>{n.inputState.lastContextMenu=Date.now()};Pt.beforeinput=(n,t)=>{var e,i;if(t.inputType=="i\
nsertReplacementText"&&n.observer.editContext){let r=(e=t.dataTransfer)===null||e===void 0?void 0:e.getData("text/plain"),
o=t.getTargetRanges();if(r&&o.length){let l=o[0],a=n.posAtDOM(l.startContainer,l.startOffset),f=n.posAtDOM(l.endContainer,
l.endOffset);return br(n,{from:a,to:f,insert:n.state.toText(r)},null),!0}}let s;if(E.chrome&&E.android&&(s=ba.find(r=>r.
inputType==t.inputType))&&(n.observer.delayAndroidKey(s.key,s.keyCode),s.key=="Backspace"||s.key=="Delete")){let r=((i=window.
visualViewport)===null||i===void 0?void 0:i.height)||0;setTimeout(()=>{var o;(((o=window.visualViewport)===null||o===void 0?
void 0:o.height)||0)>r+10&&n.hasFocus&&(n.contentDOM.blur(),n.focus())},100)}return E.ios&&t.inputType=="deleteContentFo\
rward"&&n.observer.flushSoon(),E.safari&&t.inputType=="insertText"&&n.inputState.composing>=0&&setTimeout(()=>Mt.compositionend(
n,t),20),!1};var wl=new Set;function Jc(n){wl.has(n)||(wl.add(n),n.addEventListener("copy",()=>{}),n.addEventListener("c\
ut",()=>{}))}var xl=["pre-wrap","normal","pre-line","break-spaces"],$e=!1;function Sl(){$e=!1}var Js=class{constructor(t){
this.lineWrapping=t,this.doc=z.empty,this.heightSamples={},this.lineHeight=14,this.charWidth=7,this.textHeight=14,this.lineLength=
30}heightForGap(t,e){let i=this.doc.lineAt(e).number-this.doc.lineAt(t).number+1;return this.lineWrapping&&(i+=Math.max(
0,Math.ceil((e-t-i*this.lineLength*.5)/this.lineLength))),this.lineHeight*i}heightForLine(t){return this.lineWrapping?(1+
Math.max(0,Math.ceil((t-this.lineLength)/Math.max(1,this.lineLength-5))))*this.lineHeight:this.lineHeight}setDoc(t){return this.
doc=t,this}mustRefreshForWrapping(t){return xl.indexOf(t)>-1!=this.lineWrapping}mustRefreshForHeights(t){let e=!1;for(let i=0;i<
t.length;i++){let s=t[i];s<0?i++:this.heightSamples[Math.floor(s*10)]||(e=!0,this.heightSamples[Math.floor(s*10)]=!0)}return e}refresh(t,e,i,s,r,o){
let l=xl.indexOf(t)>-1,a=Math.round(e)!=Math.round(this.lineHeight)||this.lineWrapping!=l;if(this.lineWrapping=l,this.lineHeight=
e,this.charWidth=i,this.textHeight=s,this.lineLength=r,a){this.heightSamples={};for(let f=0;f<o.length;f++){let h=o[f];h<
0?f++:this.heightSamples[Math.floor(h*10)]=!0}}return a}},Qs=class{constructor(t,e){this.from=t,this.heights=e,this.index=
0}get more(){return this.index<this.heights.length}},Vt=class n{constructor(t,e,i,s,r){this.from=t,this.length=e,this.top=
i,this.height=s,this._content=r}get type(){return typeof this._content=="number"?gt.Text:Array.isArray(this._content)?this.
_content:this._content.type}get to(){return this.from+this.length}get bottom(){return this.top+this.height}get widget(){
return this._content instanceof oe?this._content.widget:null}get widgetLineBreaks(){return typeof this._content=="number"?
this._content:0}join(t){let e=(Array.isArray(this._content)?this._content:[this]).concat(Array.isArray(t._content)?t._content:
[t]);return new n(this.from,this.length+t.length,this.top,this.height+t.height,e)}},G=(function(n){return n[n.ByPos=0]="\
ByPos",n[n.ByHeight=1]="ByHeight",n[n.ByPosNoHeight=2]="ByPosNoHeight",n})(G||(G={})),kn=.001,bt=class n{constructor(t,e,i=2){
this.length=t,this.height=e,this.flags=i}get outdated(){return(this.flags&2)>0}set outdated(t){this.flags=(t?2:0)|this.flags&
-3}setHeight(t){this.height!=t&&(Math.abs(this.height-t)>kn&&($e=!0),this.height=t)}replace(t,e,i){return n.of(i)}decomposeLeft(t,e){
e.push(this)}decomposeRight(t,e){e.push(this)}applyChanges(t,e,i,s){let r=this,o=i.doc;for(let l=s.length-1;l>=0;l--){let{
fromA:a,toA:f,fromB:h,toB:c}=s[l],u=r.lineAt(a,G.ByPosNoHeight,i.setDoc(e),0,0),d=u.to>=f?u:r.lineAt(f,G.ByPosNoHeight,i,
0,0);for(c+=d.to-f,f=d.to;l>0&&u.from<=s[l-1].toA;)a=s[l-1].fromA,h=s[l-1].fromB,l--,a<u.from&&(u=r.lineAt(a,G.ByPosNoHeight,
i,0,0));h+=u.from-a,a=u.from;let p=tr.build(i.setDoc(o),t,h,c);r=Tn(r,r.replace(a,f,p))}return r.updateHeight(i,0)}static empty(){
return new Ct(0,0)}static of(t){if(t.length==1)return t[0];let e=0,i=t.length,s=0,r=0;for(;;)if(e==i)if(s>r*2){let l=t[e-
1];l.break?t.splice(--e,1,l.left,null,l.right):t.splice(--e,1,l.left,l.right),i+=1+l.break,s-=l.size}else if(r>s*2){let l=t[i];
l.break?t.splice(i,1,l.left,null,l.right):t.splice(i,1,l.left,l.right),i+=2+l.break,r-=l.size}else break;else if(s<r){let l=t[e++];
l&&(s+=l.size)}else{let l=t[--i];l&&(r+=l.size)}let o=0;return t[e-1]==null?(o=1,e--):t[e]==null&&(o=1,i++),new Zs(n.of(
t.slice(0,e)),o,n.of(t.slice(i)))}};function Tn(n,t){return n==t?n:(n.constructor!=t.constructor&&($e=!0),t)}bt.prototype.
size=1;var Ln=class extends bt{constructor(t,e,i){super(t,e),this.deco=i}blockAt(t,e,i,s){return new Vt(s,this.length,i,
this.height,this.deco||0)}lineAt(t,e,i,s,r){return this.blockAt(0,i,s,r)}forEachLine(t,e,i,s,r,o){t<=r+this.length&&e>=r&&
o(this.blockAt(0,i,s,r))}updateHeight(t,e=0,i=!1,s){return s&&s.from<=e&&s.more&&this.setHeight(s.heights[s.index++]),this.
outdated=!1,this}toString(){return`block(${this.length})`}},Ct=class n extends Ln{constructor(t,e){super(t,e,null),this.
collapsed=0,this.widgetHeight=0,this.breaks=0}blockAt(t,e,i,s){return new Vt(s,this.length,i,this.height,this.breaks)}replace(t,e,i){
let s=i[0];return i.length==1&&(s instanceof n||s instanceof se&&s.flags&4)&&Math.abs(this.length-s.length)<10?(s instanceof
se?s=new n(s.length,this.height):s.height=this.height,this.outdated||(s.outdated=!1),s):bt.of(i)}updateHeight(t,e=0,i=!1,s){
return s&&s.from<=e&&s.more?this.setHeight(s.heights[s.index++]):(i||this.outdated)&&this.setHeight(Math.max(this.widgetHeight,
t.heightForLine(this.length-this.collapsed))+this.breaks*t.lineHeight),this.outdated=!1,this}toString(){return`line(${this.
length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`}},se=class n extends bt{constructor(t){
super(t,0)}heightMetrics(t,e){let i=t.doc.lineAt(e).number,s=t.doc.lineAt(e+this.length).number,r=s-i+1,o,l=0;if(t.lineWrapping){
let a=Math.min(this.height,t.lineHeight*r);o=a/r,this.length>r+1&&(l=(this.height-a)/(this.length-r-1))}else o=this.height/
r;return{firstLine:i,lastLine:s,perLine:o,perChar:l}}blockAt(t,e,i,s){let{firstLine:r,lastLine:o,perLine:l,perChar:a}=this.
heightMetrics(e,s);if(e.lineWrapping){let f=s+(t<e.lineHeight?0:Math.round(Math.max(0,Math.min(1,(t-i)/this.height))*this.
length)),h=e.doc.lineAt(f),c=l+h.length*a,u=Math.max(i,t-c/2);return new Vt(h.from,h.length,u,c,0)}else{let f=Math.max(0,
Math.min(o-r,Math.floor((t-i)/l))),{from:h,length:c}=e.doc.line(r+f);return new Vt(h,c,i+l*f,l,0)}}lineAt(t,e,i,s,r){if(e==
G.ByHeight)return this.blockAt(t,i,s,r);if(e==G.ByPosNoHeight){let{from:d,to:p}=i.doc.lineAt(t);return new Vt(d,p-d,0,0,
0)}let{firstLine:o,perLine:l,perChar:a}=this.heightMetrics(i,r),f=i.doc.lineAt(t),h=l+f.length*a,c=f.number-o,u=s+l*c+a*
(f.from-r-c);return new Vt(f.from,f.length,Math.max(s,Math.min(u,s+this.height-h)),h,0)}forEachLine(t,e,i,s,r,o){t=Math.
max(t,r),e=Math.min(e,r+this.length);let{firstLine:l,perLine:a,perChar:f}=this.heightMetrics(i,r);for(let h=t,c=s;h<=e;){
let u=i.doc.lineAt(h);if(h==t){let p=u.number-l;c+=a*p+f*(t-r-p)}let d=a+f*u.length;o(new Vt(u.from,u.length,c,d,0)),c+=
d,h=u.to+1}}replace(t,e,i){let s=this.length-e;if(s>0){let r=i[i.length-1];r instanceof n?i[i.length-1]=new n(r.length+s):
i.push(null,new n(s-1))}if(t>0){let r=i[0];r instanceof n?i[0]=new n(t+r.length):i.unshift(new n(t-1),null)}return bt.of(
i)}decomposeLeft(t,e){e.push(new n(t-1),null)}decomposeRight(t,e){e.push(null,new n(this.length-t-1))}updateHeight(t,e=0,i=!1,s){
let r=e+this.length;if(s&&s.from<=e+this.length&&s.more){let o=[],l=Math.max(e,s.from),a=-1;for(s.from>e&&o.push(new n(s.
from-e-1).updateHeight(t,e));l<=r&&s.more;){let h=t.doc.lineAt(l).length;o.length&&o.push(null);let c=s.heights[s.index++];
a==-1?a=c:Math.abs(c-a)>=kn&&(a=-2);let u=new Ct(h,c);u.outdated=!1,o.push(u),l+=h+1}l<=r&&o.push(null,new n(r-l).updateHeight(
t,l));let f=bt.of(o);return(a<0||Math.abs(f.height-this.height)>=kn||Math.abs(a-this.heightMetrics(t,e).perLine)>=kn)&&($e=
!0),Tn(this,f)}else(i||this.outdated)&&(this.setHeight(t.heightForGap(e,e+this.length)),this.outdated=!1);return this}toString(){
return`gap(${this.length})`}},Zs=class extends bt{constructor(t,e,i){super(t.length+e+i.length,t.height+i.height,e|(t.outdated||
i.outdated?2:0)),this.left=t,this.right=i,this.size=t.size+i.size}get break(){return this.flags&1}blockAt(t,e,i,s){let r=i+
this.left.height;return t<r?this.left.blockAt(t,e,i,s):this.right.blockAt(t,e,r,s+this.left.length+this.break)}lineAt(t,e,i,s,r){
let o=s+this.left.height,l=r+this.left.length+this.break,a=e==G.ByHeight?t<o:t<l,f=a?this.left.lineAt(t,e,i,s,r):this.right.
lineAt(t,e,i,o,l);if(this.break||(a?f.to<l:f.from>l))return f;let h=e==G.ByPosNoHeight?G.ByPosNoHeight:G.ByPos;return a?
f.join(this.right.lineAt(l,h,i,o,l)):this.left.lineAt(l,h,i,s,r).join(f)}forEachLine(t,e,i,s,r,o){let l=s+this.left.height,
a=r+this.left.length+this.break;if(this.break)t<a&&this.left.forEachLine(t,e,i,s,r,o),e>=a&&this.right.forEachLine(t,e,i,
l,a,o);else{let f=this.lineAt(a,G.ByPos,i,s,r);t<f.from&&this.left.forEachLine(t,f.from-1,i,s,r,o),f.to>=t&&f.from<=e&&o(
f),e>f.to&&this.right.forEachLine(f.to+1,e,i,l,a,o)}}replace(t,e,i){let s=this.left.length+this.break;if(e<s)return this.
balanced(this.left.replace(t,e,i),this.right);if(t>this.left.length)return this.balanced(this.left,this.right.replace(t-
s,e-s,i));let r=[];t>0&&this.decomposeLeft(t,r);let o=r.length;for(let l of i)r.push(l);if(t>0&&vl(r,o-1),e<this.length){
let l=r.length;this.decomposeRight(e,r),vl(r,l)}return bt.of(r)}decomposeLeft(t,e){let i=this.left.length;if(t<=i)return this.
left.decomposeLeft(t,e);e.push(this.left),this.break&&(i++,t>=i&&e.push(null)),t>i&&this.right.decomposeLeft(t-i,e)}decomposeRight(t,e){
let i=this.left.length,s=i+this.break;if(t>=s)return this.right.decomposeRight(t-s,e);t<i&&this.left.decomposeRight(t,e),
this.break&&t<s&&e.push(null),e.push(this.right)}balanced(t,e){return t.size>2*e.size||e.size>2*t.size?bt.of(this.break?
[t,null,e]:[t,e]):(this.left=Tn(this.left,t),this.right=Tn(this.right,e),this.setHeight(t.height+e.height),this.outdated=
t.outdated||e.outdated,this.size=t.size+e.size,this.length=t.length+this.break+e.length,this)}updateHeight(t,e=0,i=!1,s){
let{left:r,right:o}=this,l=e+r.length+this.break,a=null;return s&&s.from<=e+r.length&&s.more?a=r=r.updateHeight(t,e,i,s):
r.updateHeight(t,e,i),s&&s.from<=l+o.length&&s.more?a=o=o.updateHeight(t,l,i,s):o.updateHeight(t,l,i),a?this.balanced(r,
o):(this.height=this.left.height+this.right.height,this.outdated=!1,this)}toString(){return this.left+(this.break?" ":"-")+
this.right}};function vl(n,t){let e,i;n[t]==null&&(e=n[t-1])instanceof se&&(i=n[t+1])instanceof se&&n.splice(t-1,3,new se(
e.length+1+i.length))}var Qc=5,tr=class n{constructor(t,e){this.pos=t,this.oracle=e,this.nodes=[],this.lineStart=-1,this.
lineEnd=-1,this.covering=null,this.writtenTo=t}get isCovered(){return this.covering&&this.nodes[this.nodes.length-1]==this.
covering}span(t,e){if(this.lineStart>-1){let i=Math.min(e,this.lineEnd),s=this.nodes[this.nodes.length-1];s instanceof Ct?
s.length+=i-this.pos:(i>this.pos||!this.isCovered)&&this.nodes.push(new Ct(i-this.pos,-1)),this.writtenTo=i,e>i&&(this.nodes.
push(null),this.writtenTo++,this.lineStart=-1)}this.pos=e}point(t,e,i){if(t<e||i.heightRelevant){let s=i.widget?i.widget.
estimatedHeight:0,r=i.widget?i.widget.lineBreaks:0;s<0&&(s=this.oracle.lineHeight);let o=e-t;i.block?this.addBlock(new Ln(
o,s,i)):(o||r||s>=Qc)&&this.addLineDeco(s,r,o)}else e>t&&this.span(t,e);this.lineEnd>-1&&this.lineEnd<this.pos&&(this.lineEnd=
this.oracle.doc.lineAt(this.pos).to)}enterLine(){if(this.lineStart>-1)return;let{from:t,to:e}=this.oracle.doc.lineAt(this.
pos);this.lineStart=t,this.lineEnd=e,this.writtenTo<t&&((this.writtenTo<t-1||this.nodes[this.nodes.length-1]==null)&&this.
nodes.push(this.blankContent(this.writtenTo,t-1)),this.nodes.push(null)),this.pos>t&&this.nodes.push(new Ct(this.pos-t,-1)),
this.writtenTo=this.pos}blankContent(t,e){let i=new se(e-t);return this.oracle.doc.lineAt(t).to==e&&(i.flags|=4),i}ensureLine(){
this.enterLine();let t=this.nodes.length?this.nodes[this.nodes.length-1]:null;if(t instanceof Ct)return t;let e=new Ct(0,
-1);return this.nodes.push(e),e}addBlock(t){this.enterLine();let e=t.deco;e&&e.startSide>0&&!this.isCovered&&this.ensureLine(),
this.nodes.push(t),this.writtenTo=this.pos=this.pos+t.length,e&&e.endSide>0&&(this.covering=t)}addLineDeco(t,e,i){let s=this.
ensureLine();s.length+=i,s.collapsed+=i,s.widgetHeight=Math.max(s.widgetHeight,t),s.breaks+=e,this.writtenTo=this.pos=this.
pos+i}finish(t){let e=this.nodes.length==0?null:this.nodes[this.nodes.length-1];this.lineStart>-1&&!(e instanceof Ct)&&!this.
isCovered?this.nodes.push(new Ct(0,-1)):(this.writtenTo<this.pos||e==null)&&this.nodes.push(this.blankContent(this.writtenTo,
this.pos));let i=t;for(let s of this.nodes)s instanceof Ct&&s.updateHeight(this.oracle,i),i+=s?s.length:1;return this.nodes}static build(t,e,i,s){
let r=new n(i,t);return et.spans(e,i,s,r,0),r.finish(i)}};function Zc(n,t,e){let i=new er;return et.compare(n,t,e,i,0),i.
changes}var er=class{constructor(){this.changes=[]}compareRange(){}comparePoint(t,e,i,s){(t<e||i&&i.heightRelevant||s&&s.
heightRelevant)&&yn(t,e,this.changes,5)}};function tu(n,t){let e=n.getBoundingClientRect(),i=n.ownerDocument,s=i.defaultView||
window,r=Math.max(0,e.left),o=Math.min(s.innerWidth,e.right),l=Math.max(0,e.top),a=Math.min(s.innerHeight,e.bottom);for(let f=n.
parentNode;f&&f!=i.body;)if(f.nodeType==1){let h=f,c=window.getComputedStyle(h);if((h.scrollHeight>h.clientHeight||h.scrollWidth>
h.clientWidth)&&c.overflow!="visible"){let u=h.getBoundingClientRect();r=Math.max(r,u.left),o=Math.min(o,u.right),l=Math.
max(l,u.top),a=Math.min(f==n.parentNode?s.innerHeight:a,u.bottom)}f=c.position=="absolute"||c.position=="fixed"?h.offsetParent:
h.parentNode}else if(f.nodeType==11)f=f.host;else break;return{left:r-e.left,right:Math.max(r,o)-e.left,top:l-(e.top+t),
bottom:Math.max(l,a)-(e.top+t)}}function eu(n){let t=n.getBoundingClientRect(),e=n.ownerDocument.defaultView||window;return t.
left<e.innerWidth&&t.right>0&&t.top<e.innerHeight&&t.bottom>0}function iu(n,t){let e=n.getBoundingClientRect();return{left:0,
right:e.right-e.left,top:t,bottom:e.bottom-(e.top+t)}}var bi=class{constructor(t,e,i,s){this.from=t,this.to=e,this.size=
i,this.displaySize=s}static same(t,e){if(t.length!=e.length)return!1;for(let i=0;i<t.length;i++){let s=t[i],r=e[i];if(s.
from!=r.from||s.to!=r.to||s.size!=r.size)return!1}return!0}draw(t,e){return V.replace({widget:new ir(this.displaySize*(e?
t.scaleY:t.scaleX),e)}).range(this.from,this.to)}},ir=class extends At{constructor(t,e){super(),this.size=t,this.vertical=
e}eq(t){return t.size==this.size&&t.vertical==this.vertical}toDOM(){let t=document.createElement("div");return this.vertical?
t.style.height=this.size+"px":(t.style.width=this.size+"px",t.style.height="2px",t.style.display="inline-block"),t}get estimatedHeight(){
return this.vertical?this.size:-1}},En=class{constructor(t){this.state=t,this.pixelViewport={left:0,right:window.innerWidth,
top:0,bottom:0},this.inView=!0,this.paddingTop=0,this.paddingBottom=0,this.contentDOMWidth=0,this.contentDOMHeight=0,this.
editorHeight=0,this.editorWidth=0,this.scrollTop=0,this.scrolledToBottom=!1,this.scaleX=1,this.scaleY=1,this.scrollAnchorPos=
0,this.scrollAnchorHeight=-1,this.scaler=Cl,this.scrollTarget=null,this.printing=!1,this.mustMeasureContent=!0,this.defaultTextDirection=
J.LTR,this.visibleRanges=[],this.mustEnforceCursorAssoc=!1;let e=t.facet(gr).some(i=>typeof i!="function"&&i.class=="cm-\
lineWrapping");this.heightOracle=new Js(e),this.stateDeco=t.facet(vi).filter(i=>typeof i!="function"),this.heightMap=bt.
empty().applyChanges(this.stateDeco,z.empty,this.heightOracle.setDoc(t.doc),[new Wt(0,0,0,t.doc.length)]);for(let i=0;i<
2&&(this.viewport=this.getViewport(0,null),!!this.updateForViewport());i++);this.updateViewportLines(),this.lineGaps=this.
ensureLineGaps([]),this.lineGapDeco=V.set(this.lineGaps.map(i=>i.draw(this,!1))),this.computeVisibleRanges()}updateForViewport(){
let t=[this.viewport],{main:e}=this.state.selection;for(let i=0;i<=1;i++){let s=i?e.head:e.anchor;if(!t.some(({from:r,to:o})=>s>=
r&&s<=o)){let{from:r,to:o}=this.lineBlockAt(s);t.push(new qe(r,o))}}return this.viewports=t.sort((i,s)=>i.from-s.from),this.
updateScaler()}updateScaler(){let t=this.scaler;return this.scaler=this.heightMap.height<=7e6?Cl:new nr(this.heightOracle,
this.heightMap,this.viewports),t.eq(this.scaler)?0:2}updateViewportLines(){this.viewportLines=[],this.heightMap.forEachLine(
this.viewport.from,this.viewport.to,this.heightOracle.setDoc(this.state.doc),0,0,t=>{this.viewportLines.push(ci(t,this.scaler))})}update(t,e=null){
this.state=t.state;let i=this.stateDeco;this.stateDeco=this.state.facet(vi).filter(h=>typeof h!="function");let s=t.changedRanges,
r=Wt.extendWithRanges(s,Zc(i,this.stateDeco,t?t.changes:ft.empty(this.state.doc.length))),o=this.heightMap.height,l=this.
scrolledToBottom?null:this.scrollAnchorAt(this.scrollTop);Sl(),this.heightMap=this.heightMap.applyChanges(this.stateDeco,
t.startState.doc,this.heightOracle.setDoc(this.state.doc),r),(this.heightMap.height!=o||$e)&&(t.flags|=2),l?(this.scrollAnchorPos=
t.changes.mapPos(l.from,-1),this.scrollAnchorHeight=l.top):(this.scrollAnchorPos=-1,this.scrollAnchorHeight=o);let a=r.length?
this.mapViewport(this.viewport,t.changes):this.viewport;(e&&(e.range.head<a.from||e.range.head>a.to)||!this.viewportIsAppropriate(
a))&&(a=this.getViewport(0,e));let f=a.from!=this.viewport.from||a.to!=this.viewport.to;this.viewport=a,t.flags|=this.updateForViewport(),
(f||!t.changes.empty||t.flags&2)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.from>
4e3)&&this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps,t.changes))),t.flags|=this.computeVisibleRanges(
t.changes),e&&(this.scrollTarget=e),!this.mustEnforceCursorAssoc&&t.selectionSet&&t.view.lineWrapping&&t.state.selection.
main.empty&&t.state.selection.main.assoc&&!t.state.facet(na)&&(this.mustEnforceCursorAssoc=!0)}measure(t){let e=t.contentDOM,
i=window.getComputedStyle(e),s=this.heightOracle,r=i.whiteSpace;this.defaultTextDirection=i.direction=="rtl"?J.RTL:J.LTR;
let o=this.heightOracle.mustRefreshForWrapping(r),l=e.getBoundingClientRect(),a=o||this.mustMeasureContent||this.contentDOMHeight!=
l.height;this.contentDOMHeight=l.height,this.mustMeasureContent=!1;let f=0,h=0;if(l.width&&l.height){let{scaleX:B,scaleY:k}=Pl(
e,l);(B>.005&&Math.abs(this.scaleX-B)>.005||k>.005&&Math.abs(this.scaleY-k)>.005)&&(this.scaleX=B,this.scaleY=k,f|=16,o=
a=!0)}let c=(parseInt(i.paddingTop)||0)*this.scaleY,u=(parseInt(i.paddingBottom)||0)*this.scaleY;(this.paddingTop!=c||this.
paddingBottom!=u)&&(this.paddingTop=c,this.paddingBottom=u,f|=18),this.editorWidth!=t.scrollDOM.clientWidth&&(s.lineWrapping&&
(a=!0),this.editorWidth=t.scrollDOM.clientWidth,f|=16);let d=t.scrollDOM.scrollTop*this.scaleY;this.scrollTop!=d&&(this.
scrollAnchorHeight=-1,this.scrollTop=d),this.scrolledToBottom=Nl(t.scrollDOM);let p=(this.printing?iu:tu)(e,this.paddingTop),
g=p.top-this.pixelViewport.top,y=p.bottom-this.pixelViewport.bottom;this.pixelViewport=p;let w=this.pixelViewport.bottom>
this.pixelViewport.top&&this.pixelViewport.right>this.pixelViewport.left;if(w!=this.inView&&(this.inView=w,w&&(a=!0)),!this.
inView&&!this.scrollTarget&&!eu(t.dom))return 0;let M=l.width;if((this.contentDOMWidth!=M||this.editorHeight!=t.scrollDOM.
clientHeight)&&(this.contentDOMWidth=l.width,this.editorHeight=t.scrollDOM.clientHeight,f|=16),a){let B=t.docView.measureVisibleLineHeights(
this.viewport);if(s.mustRefreshForHeights(B)&&(o=!0),o||s.lineWrapping&&Math.abs(M-this.contentDOMWidth)>s.charWidth){let{
lineHeight:k,charWidth:b,textHeight:m}=t.docView.measureTextSize();o=k>0&&s.refresh(r,k,b,m,Math.max(5,M/b),B),o&&(t.docView.
minWidth=0,f|=16)}g>0&&y>0?h=Math.max(g,y):g<0&&y<0&&(h=Math.min(g,y)),Sl();for(let k of this.viewports){let b=k.from==this.
viewport.from?B:t.docView.measureVisibleLineHeights(k);this.heightMap=(o?bt.empty().applyChanges(this.stateDeco,z.empty,
this.heightOracle,[new Wt(0,0,0,t.state.doc.length)]):this.heightMap).updateHeight(s,0,o,new Qs(k.from,b))}$e&&(f|=2)}let L=!this.
viewportIsAppropriate(this.viewport,h)||this.scrollTarget&&(this.scrollTarget.range.head<this.viewport.from||this.scrollTarget.
range.head>this.viewport.to);return L&&(f&2&&(f|=this.updateScaler()),this.viewport=this.getViewport(h,this.scrollTarget),
f|=this.updateForViewport()),(f&2||L)&&this.updateViewportLines(),(this.lineGaps.length||this.viewport.to-this.viewport.
from>4e3)&&this.updateLineGaps(this.ensureLineGaps(o?[]:this.lineGaps,t)),f|=this.computeVisibleRanges(),this.mustEnforceCursorAssoc&&
(this.mustEnforceCursorAssoc=!1,t.docView.enforceCursorAssoc()),f}get visibleTop(){return this.scaler.fromDOM(this.pixelViewport.
top)}get visibleBottom(){return this.scaler.fromDOM(this.pixelViewport.bottom)}getViewport(t,e){let i=.5-Math.max(-.5,Math.
min(.5,t/1e3/2)),s=this.heightMap,r=this.heightOracle,{visibleTop:o,visibleBottom:l}=this,a=new qe(s.lineAt(o-i*1e3,G.ByHeight,
r,0,0).from,s.lineAt(l+(1-i)*1e3,G.ByHeight,r,0,0).to);if(e){let{head:f}=e.range;if(f<a.from||f>a.to){let h=Math.min(this.
editorHeight,this.pixelViewport.bottom-this.pixelViewport.top),c=s.lineAt(f,G.ByPos,r,0,0),u;e.y=="center"?u=(c.top+c.bottom)/
2-h/2:e.y=="start"||e.y=="nearest"&&f<a.from?u=c.top:u=c.bottom-h,a=new qe(s.lineAt(u-1e3/2,G.ByHeight,r,0,0).from,s.lineAt(
u+h+1e3/2,G.ByHeight,r,0,0).to)}}return a}mapViewport(t,e){let i=e.mapPos(t.from,-1),s=e.mapPos(t.to,1);return new qe(this.
heightMap.lineAt(i,G.ByPos,this.heightOracle,0,0).from,this.heightMap.lineAt(s,G.ByPos,this.heightOracle,0,0).to)}viewportIsAppropriate({
from:t,to:e},i=0){if(!this.inView)return!0;let{top:s}=this.heightMap.lineAt(t,G.ByPos,this.heightOracle,0,0),{bottom:r}=this.
heightMap.lineAt(e,G.ByPos,this.heightOracle,0,0),{visibleTop:o,visibleBottom:l}=this;return(t==0||s<=o-Math.max(10,Math.
min(-i,250)))&&(e==this.state.doc.length||r>=l+Math.max(10,Math.min(i,250)))&&s>o-2*1e3&&r<l+2*1e3}mapLineGaps(t,e){if(!t.
length||e.empty)return t;let i=[];for(let s of t)e.touchesRange(s.from,s.to)||i.push(new bi(e.mapPos(s.from),e.mapPos(s.
to),s.size,s.displaySize));return i}ensureLineGaps(t,e){let i=this.heightOracle.lineWrapping,s=i?1e4:2e3,r=s>>1,o=s<<1;if(this.
defaultTextDirection!=J.LTR&&!i)return[];let l=[],a=(h,c,u,d)=>{if(c-h<r)return;let p=this.state.selection.main,g=[p.from];
p.empty||g.push(p.to);for(let w of g)if(w>h&&w<c){a(h,w-10,u,d),a(w+10,c,u,d);return}let y=su(t,w=>w.from>=u.from&&w.to<=
u.to&&Math.abs(w.from-h)<r&&Math.abs(w.to-c)<r&&!g.some(M=>w.from<M&&w.to>M));if(!y){if(c<u.to&&e&&i&&e.visibleRanges.some(
L=>L.from<=c&&L.to>=c)){let L=e.moveToLineBoundary(C.cursor(c),!1,!0).head;L>h&&(c=L)}let w=this.gapSize(u,h,c,d),M=i||w<
2e6?w:2e6;y=new bi(h,c,w,M)}l.push(y)},f=h=>{if(h.length<o||h.type!=gt.Text)return;let c=nu(h.from,h.to,this.stateDeco);
if(c.total<o)return;let u=this.scrollTarget?this.scrollTarget.range.head:null,d,p;if(i){let g=s/this.heightOracle.lineLength*
this.heightOracle.lineHeight,y,w;if(u!=null){let M=pn(c,u),L=((this.visibleBottom-this.visibleTop)/2+g)/h.height;y=M-L,w=
M+L}else y=(this.visibleTop-h.top-g)/h.height,w=(this.visibleBottom-h.top+g)/h.height;d=dn(c,y),p=dn(c,w)}else{let g=c.total*
this.heightOracle.charWidth,y=s*this.heightOracle.charWidth,w=0;if(g>2e6)for(let b of t)b.from>=h.from&&b.from<h.to&&b.size!=
b.displaySize&&b.from*this.heightOracle.charWidth+w<this.pixelViewport.left&&(w=b.size-b.displaySize);let M=this.pixelViewport.
left+w,L=this.pixelViewport.right+w,B,k;if(u!=null){let b=pn(c,u),m=((L-M)/2+y)/g;B=b-m,k=b+m}else B=(M-y)/g,k=(L+y)/g;d=
dn(c,B),p=dn(c,k)}d>h.from&&a(h.from,d,h,c),p<h.to&&a(p,h.to,h,c)};for(let h of this.viewportLines)Array.isArray(h.type)?
h.type.forEach(f):f(h);return l}gapSize(t,e,i,s){let r=pn(s,i)-pn(s,e);return this.heightOracle.lineWrapping?t.height*r:
s.total*this.heightOracle.charWidth*r}updateLineGaps(t){bi.same(t,this.lineGaps)||(this.lineGaps=t,this.lineGapDeco=V.set(
t.map(e=>e.draw(this,this.heightOracle.lineWrapping))))}computeVisibleRanges(t){let e=this.stateDeco;this.lineGaps.length&&
(e=e.concat(this.lineGapDeco));let i=[];et.spans(e,this.viewport.from,this.viewport.to,{span(r,o){i.push({from:r,to:o})},
point(){}},20);let s=0;if(i.length!=this.visibleRanges.length)s=12;else for(let r=0;r<i.length&&!(s&8);r++){let o=this.visibleRanges[r],
l=i[r];(o.from!=l.from||o.to!=l.to)&&(s|=4,t&&t.mapPos(o.from,-1)==l.from&&t.mapPos(o.to,1)==l.to||(s|=8))}return this.visibleRanges=
i,s}lineBlockAt(t){return t>=this.viewport.from&&t<=this.viewport.to&&this.viewportLines.find(e=>e.from<=t&&e.to>=t)||ci(
this.heightMap.lineAt(t,G.ByPos,this.heightOracle,0,0),this.scaler)}lineBlockAtHeight(t){return t>=this.viewportLines[0].
top&&t<=this.viewportLines[this.viewportLines.length-1].bottom&&this.viewportLines.find(e=>e.top<=t&&e.bottom>=t)||ci(this.
heightMap.lineAt(this.scaler.fromDOM(t),G.ByHeight,this.heightOracle,0,0),this.scaler)}scrollAnchorAt(t){let e=this.lineBlockAtHeight(
t+8);return e.from>=this.viewport.from||this.viewportLines[0].top-t>200?e:this.viewportLines[0]}elementAtHeight(t){return ci(
this.heightMap.blockAt(this.scaler.fromDOM(t),this.heightOracle,0,0),this.scaler)}get docHeight(){return this.scaler.toDOM(
this.heightMap.height)}get contentHeight(){return this.docHeight+this.paddingTop+this.paddingBottom}},qe=class{constructor(t,e){
this.from=t,this.to=e}};function nu(n,t,e){let i=[],s=n,r=0;return et.spans(e,n,t,{span(){},point(o,l){o>s&&(i.push({from:s,
to:o}),r+=o-s),s=l}},20),s<t&&(i.push({from:s,to:t}),r+=t-s),{total:r,ranges:i}}function dn({total:n,ranges:t},e){if(e<=
0)return t[0].from;if(e>=1)return t[t.length-1].to;let i=Math.floor(n*e);for(let s=0;;s++){let{from:r,to:o}=t[s],l=o-r;if(i<=
l)return r+i;i-=l}}function pn(n,t){let e=0;for(let{from:i,to:s}of n.ranges){if(t<=s){e+=t-i;break}e+=s-i}return e/n.total}
function su(n,t){for(let e of n)if(t(e))return e}var Cl={toDOM(n){return n},fromDOM(n){return n},scale:1,eq(n){return n==
this}},nr=class n{constructor(t,e,i){let s=0,r=0,o=0;this.viewports=i.map(({from:l,to:a})=>{let f=e.lineAt(l,G.ByPos,t,0,
0).top,h=e.lineAt(a,G.ByPos,t,0,0).bottom;return s+=h-f,{from:l,to:a,top:f,bottom:h,domTop:0,domBottom:0}}),this.scale=(7e6-
s)/(e.height-s);for(let l of this.viewports)l.domTop=o+(l.top-r)*this.scale,o=l.domBottom=l.domTop+(l.bottom-l.top),r=l.
bottom}toDOM(t){for(let e=0,i=0,s=0;;e++){let r=e<this.viewports.length?this.viewports[e]:null;if(!r||t<r.top)return s+(t-
i)*this.scale;if(t<=r.bottom)return r.domTop+(t-r.top);i=r.bottom,s=r.domBottom}}fromDOM(t){for(let e=0,i=0,s=0;;e++){let r=e<
this.viewports.length?this.viewports[e]:null;if(!r||t<r.domTop)return i+(t-s)/this.scale;if(t<=r.domBottom)return r.top+
(t-r.domTop);i=r.bottom,s=r.domBottom}}eq(t){return t instanceof n?this.scale==t.scale&&this.viewports.length==t.viewports.
length&&this.viewports.every((e,i)=>e.from==t.viewports[i].from&&e.to==t.viewports[i].to):!1}};function ci(n,t){if(t.scale==
1)return n;let e=t.toDOM(n.top),i=t.toDOM(n.bottom);return new Vt(n.from,n.length,e,i-e,Array.isArray(n._content)?n._content.
map(s=>ci(s,t)):n._content)}var mn=I.define({combine:n=>n.join(" ")}),sr=I.define({combine:n=>n.indexOf(!0)>-1}),rr=vt.newName(),
Aa=vt.newName(),Ma=vt.newName(),Da={"&light":"."+Aa,"&dark":"."+Ma};function or(n,t,e){return new vt(t,{finish(i){return/&/.
test(i)?i.replace(/&\w*/,s=>{if(s=="&")return n;if(!e||!e[s])throw new RangeError(`Unsupported selector: ${s}`);return e[s]}):
n+" "+i}})}var ru=or("."+rr,{"&":{position:"relative !important",boxSizing:"border-box","&.cm-focused":{outline:"1px dot\
ted #212121"},display:"flex !important",flexDirection:"column"},".cm-scroller":{display:"flex !important",alignItems:"fl\
ex-start !important",fontFamily:"monospace",lineHeight:1.4,height:"100%",overflowX:"auto",position:"relative",zIndex:0,overflowAnchor:"\
none"},".cm-content":{margin:0,flexGrow:2,flexShrink:0,display:"block",whiteSpace:"pre",wordWrap:"normal",boxSizing:"bor\
der-box",minHeight:"100%",padding:"4px 0",outline:"none","&[contenteditable=true]":{WebkitUserModify:"read-write-plainte\
xt-only"}},".cm-lineWrapping":{whiteSpace_fallback:"pre-wrap",whiteSpace:"break-spaces",wordBreak:"break-word",overflowWrap:"\
anywhere",flexShrink:1},"&light .cm-content":{caretColor:"black"},"&dark .cm-content":{caretColor:"white"},".cm-line":{display:"\
block",padding:"0 2px 0 6px"},".cm-layer":{position:"absolute",left:0,top:0,contain:"size style","& > *":{position:"abso\
lute"}},"&light .cm-selectionBackground":{background:"#d9d9d9"},"&dark .cm-selectionBackground":{background:"#222"},"&li\
ght.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#d7d4f0"},"&dark.cm-focused > .\
cm-scroller > .cm-selectionLayer .cm-selectionBackground":{background:"#233"},".cm-cursorLayer":{pointerEvents:"none"},"\
&.cm-focused > .cm-scroller > .cm-cursorLayer":{animation:"steps(1) cm-blink 1.2s infinite"},"@keyframes cm-blink":{"0%":{},
"50%":{opacity:0},"100%":{}},"@keyframes cm-blink2":{"0%":{},"50%":{opacity:0},"100%":{}},".cm-cursor, .cm-dropCursor":{
borderLeft:"1.2px solid black",marginLeft:"-0.6px",pointerEvents:"none"},".cm-cursor":{display:"none"},"&dark .cm-cursor":{
borderLeftColor:"#ddd"},".cm-dropCursor":{position:"absolute"},"&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor":{
display:"block"},".cm-iso":{unicodeBidi:"isolate"},".cm-announced":{position:"fixed",top:"-10000px"},"@media print":{".c\
m-announced":{display:"none"}},"&light .cm-activeLine":{backgroundColor:"#cceeff44"},"&dark .cm-activeLine":{backgroundColor:"\
#99eeff33"},"&light .cm-specialChar":{color:"red"},"&dark .cm-specialChar":{color:"#f78"},".cm-gutters":{flexShrink:0,display:"\
flex",height:"100%",boxSizing:"border-box",zIndex:200},".cm-gutters-before":{insetInlineStart:0},".cm-gutters-after":{insetInlineEnd:0},
"&light .cm-gutters":{backgroundColor:"#f5f5f5",color:"#6c6c6c",border:"0px solid #ddd","&.cm-gutters-before":{borderRightWidth:"\
1px"},"&.cm-gutters-after":{borderLeftWidth:"1px"}},"&dark .cm-gutters":{backgroundColor:"#333338",color:"#ccc"},".cm-gu\
tter":{display:"flex !important",flexDirection:"column",flexShrink:0,boxSizing:"border-box",minHeight:"100%",overflow:"h\
idden"},".cm-gutterElement":{boxSizing:"border-box"},".cm-lineNumbers .cm-gutterElement":{padding:"0 3px 0 5px",minWidth:"\
20px",textAlign:"right",whiteSpace:"nowrap"},"&light .cm-activeLineGutter":{backgroundColor:"#e2f2ff"},"&dark .cm-active\
LineGutter":{backgroundColor:"#222227"},".cm-panels":{boxSizing:"border-box",position:"sticky",left:0,right:0,zIndex:300},
"&light .cm-panels":{backgroundColor:"#f5f5f5",color:"black"},"&light .cm-panels-top":{borderBottom:"1px solid #ddd"},"&\
light .cm-panels-bottom":{borderTop:"1px solid #ddd"},"&dark .cm-panels":{backgroundColor:"#333338",color:"white"},".cm-\
dialog":{padding:"2px 19px 4px 6px",position:"relative","& label":{fontSize:"80%"}},".cm-dialog-close":{position:"absolu\
te",top:"3px",right:"4px",backgroundColor:"inherit",border:"none",font:"inherit",fontSize:"14px",padding:"0"},".cm-tab":{
display:"inline-block",overflow:"hidden",verticalAlign:"bottom"},".cm-widgetBuffer":{verticalAlign:"text-top",height:"1e\
m",width:0,display:"inline"},".cm-placeholder":{color:"#888",display:"inline-block",verticalAlign:"top",userSelect:"none"},
".cm-highlightSpace":{backgroundImage:"radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",backgroundPosition:"\
center"},".cm-highlightTab":{backgroundImage:`url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200\
" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>'\
)`,backgroundSize:"auto 100%",backgroundPosition:"right 90%",backgroundRepeat:"no-repeat"},".cm-trailingSpace":{backgroundColor:"\
#ff332255"},".cm-button":{verticalAlign:"middle",color:"inherit",fontSize:"70%",padding:".2em 1em",borderRadius:"1px"},"\
&light .cm-button":{backgroundImage:"linear-gradient(#eff1f5, #d9d9df)",border:"1px solid #888","&:active":{backgroundImage:"\
linear-gradient(#b4b4b4, #d0d3d6)"}},"&dark .cm-button":{backgroundImage:"linear-gradient(#393939, #111)",border:"1px so\
lid #888","&:active":{backgroundImage:"linear-gradient(#111, #333)"}},".cm-textfield":{verticalAlign:"middle",color:"inh\
erit",fontSize:"70%",border:"1px solid silver",padding:".2em .5em"},"&light .cm-textfield":{backgroundColor:"white"},"&d\
ark .cm-textfield":{border:"1px solid #555",backgroundColor:"inherit"}},Da),ou={childList:!0,characterData:!0,subtree:!0,
attributes:!0,characterDataOldValue:!0},Os=E.ie&&E.ie_version<=11,lr=class{constructor(t){this.view=t,this.active=!1,this.
editContext=null,this.selectionRange=new Hs,this.selectionChanged=!1,this.delayedFlush=-1,this.resizeTimeout=-1,this.queue=
[],this.delayedAndroidKey=null,this.flushingAndroidKey=-1,this.lastChange=0,this.scrollTargets=[],this.intersection=null,
this.resizeScroll=null,this.intersecting=!1,this.gapIntersection=null,this.gaps=[],this.printQuery=null,this.parentCheck=
-1,this.dom=t.contentDOM,this.observer=new MutationObserver(e=>{for(let i of e)this.queue.push(i);(E.ie&&E.ie_version<=11||
E.ios&&t.composing)&&e.some(i=>i.type=="childList"&&i.removedNodes.length||i.type=="characterData"&&i.oldValue.length>i.
target.nodeValue.length)?this.flushSoon():this.flush()}),window.EditContext&&E.android&&t.constructor.EDIT_CONTEXT!==!1&&
!(E.chrome&&E.chrome_version<126)&&(this.editContext=new ar(t),t.state.facet(Zt)&&(t.contentDOM.editContext=this.editContext.
editContext)),Os&&(this.onCharData=e=>{this.queue.push({target:e.target,type:"characterData",oldValue:e.prevValue}),this.
flushSoon()}),this.onSelectionChange=this.onSelectionChange.bind(this),this.onResize=this.onResize.bind(this),this.onPrint=
this.onPrint.bind(this),this.onScroll=this.onScroll.bind(this),window.matchMedia&&(this.printQuery=window.matchMedia("pr\
int")),typeof ResizeObserver=="function"&&(this.resizeScroll=new ResizeObserver(()=>{var e;((e=this.view.docView)===null||
e===void 0?void 0:e.lastUpdate)<Date.now()-75&&this.onResize()}),this.resizeScroll.observe(t.scrollDOM)),this.addWindowListeners(
this.win=t.win),this.start(),typeof IntersectionObserver=="function"&&(this.intersection=new IntersectionObserver(e=>{this.
parentCheck<0&&(this.parentCheck=setTimeout(this.listenForScroll.bind(this),1e3)),e.length>0&&e[e.length-1].intersectionRatio>
0!=this.intersecting&&(this.intersecting=!this.intersecting,this.intersecting!=this.view.inView&&this.onScrollChanged(document.
createEvent("Event")))},{threshold:[0,.001]}),this.intersection.observe(this.dom),this.gapIntersection=new IntersectionObserver(
e=>{e.length>0&&e[e.length-1].intersectionRatio>0&&this.onScrollChanged(document.createEvent("Event"))},{})),this.listenForScroll(),
this.readSelectionRange()}onScrollChanged(t){this.view.inputState.runHandlers("scroll",t),this.intersecting&&this.view.measure()}onScroll(t){
this.intersecting&&this.flush(!1),this.editContext&&this.view.requestMeasure(this.editContext.measureReq),this.onScrollChanged(
t)}onResize(){this.resizeTimeout<0&&(this.resizeTimeout=setTimeout(()=>{this.resizeTimeout=-1,this.view.requestMeasure()},
50))}onPrint(t){(t.type=="change"||!t.type)&&!t.matches||(this.view.viewState.printing=!0,this.view.measure(),setTimeout(
()=>{this.view.viewState.printing=!1,this.view.requestMeasure()},500))}updateGaps(t){if(this.gapIntersection&&(t.length!=
this.gaps.length||this.gaps.some((e,i)=>e!=t[i]))){this.gapIntersection.disconnect();for(let e of t)this.gapIntersection.
observe(e);this.gaps=t}}onSelectionChange(t){let e=this.selectionChanged;if(!this.readSelectionRange()||this.delayedAndroidKey)
return;let{view:i}=this,s=this.selectionRange;if(i.state.facet(Zt)?i.root.activeElement!=this.dom:!bn(this.dom,s))return;
let r=s.anchorNode&&i.docView.nearest(s.anchorNode);if(r&&r.ignoreEvent(t)){e||(this.selectionChanged=!1);return}(E.ie&&
E.ie_version<=11||E.android&&E.chrome)&&!i.state.selection.main.empty&&s.focusNode&&ui(s.focusNode,s.focusOffset,s.anchorNode,
s.anchorOffset)?this.flushSoon():this.flush(!1)}readSelectionRange(){let{view:t}=this,e=yi(t.root);if(!e)return!1;let i=E.
safari&&t.root.nodeType==11&&t.root.activeElement==this.dom&&lu(this.view,e)||e;if(!i||this.selectionRange.eq(i))return!1;
let s=bn(this.dom,i);return s&&!this.selectionChanged&&t.inputState.lastFocusTime>Date.now()-200&&t.inputState.lastTouchTime<
Date.now()-300&&tc(this.dom,i)?(this.view.inputState.lastFocusTime=0,t.docView.updateSelection(),!1):(this.selectionRange.
setRange(i),s&&(this.selectionChanged=!0),!0)}setSelectionRange(t,e){this.selectionRange.set(t.node,t.offset,e.node,e.offset),
this.selectionChanged=!1}clearSelectionRange(){this.selectionRange.set(null,0,null,0)}listenForScroll(){this.parentCheck=
-1;let t=0,e=null;for(let i=this.dom;i;)if(i.nodeType==1)!e&&t<this.scrollTargets.length&&this.scrollTargets[t]==i?t++:e||
(e=this.scrollTargets.slice(0,t)),e&&e.push(i),i=i.assignedSlot||i.parentNode;else if(i.nodeType==11)i=i.host;else break;
if(t<this.scrollTargets.length&&!e&&(e=this.scrollTargets.slice(0,t)),e){for(let i of this.scrollTargets)i.removeEventListener(
"scroll",this.onScroll);for(let i of this.scrollTargets=e)i.addEventListener("scroll",this.onScroll)}}ignore(t){if(!this.
active)return t();try{return this.stop(),t()}finally{this.start(),this.clear()}}start(){this.active||(this.observer.observe(
this.dom,ou),Os&&this.dom.addEventListener("DOMCharacterDataModified",this.onCharData),this.active=!0)}stop(){this.active&&
(this.active=!1,this.observer.disconnect(),Os&&this.dom.removeEventListener("DOMCharacterDataModified",this.onCharData))}clear(){
this.processRecords(),this.queue.length=0,this.selectionChanged=!1}delayAndroidKey(t,e){var i;if(!this.delayedAndroidKey){
let s=()=>{let r=this.delayedAndroidKey;r&&(this.clearDelayedAndroidKey(),this.view.inputState.lastKeyCode=r.keyCode,this.
view.inputState.lastKeyTime=Date.now(),!this.flush()&&r.force&&je(this.dom,r.key,r.keyCode))};this.flushingAndroidKey=this.
view.win.requestAnimationFrame(s)}(!this.delayedAndroidKey||t=="Enter")&&(this.delayedAndroidKey={key:t,keyCode:e,force:this.
lastChange<Date.now()-50||!!(!((i=this.delayedAndroidKey)===null||i===void 0)&&i.force)})}clearDelayedAndroidKey(){this.
win.cancelAnimationFrame(this.flushingAndroidKey),this.delayedAndroidKey=null,this.flushingAndroidKey=-1}flushSoon(){this.
delayedFlush<0&&(this.delayedFlush=this.view.win.requestAnimationFrame(()=>{this.delayedFlush=-1,this.flush()}))}forceFlush(){
this.delayedFlush>=0&&(this.view.win.cancelAnimationFrame(this.delayedFlush),this.delayedFlush=-1),this.flush()}pendingRecords(){
for(let t of this.observer.takeRecords())this.queue.push(t);return this.queue}processRecords(){let t=this.pendingRecords();
t.length&&(this.queue=[]);let e=-1,i=-1,s=!1;for(let r of t){let o=this.readMutation(r);o&&(o.typeOver&&(s=!0),e==-1?{from:e,
to:i}=o:(e=Math.min(o.from,e),i=Math.max(o.to,i)))}return{from:e,to:i,typeOver:s}}readChange(){let{from:t,to:e,typeOver:i}=this.
processRecords(),s=this.selectionChanged&&bn(this.dom,this.selectionRange);if(t<0&&!s)return null;t>-1&&(this.lastChange=
Date.now()),this.view.inputState.lastFocusTime=0,this.selectionChanged=!1;let r=new _s(this.view,t,e,i);return this.view.
docView.domChanged={newSel:r.newSel?r.newSel.main:null},r}flush(t=!0){if(this.delayedFlush>=0||this.delayedAndroidKey)return!1;
t&&this.readSelectionRange();let e=this.readChange();if(!e)return this.view.requestMeasure(),!1;let i=this.view.state,s=ma(
this.view,e);return this.view.state==i&&(e.domChanged||e.newSel&&!e.newSel.main.eq(this.view.state.selection.main))&&this.
view.update([]),s}readMutation(t){let e=this.view.docView.nearest(t.target);if(!e||e.ignoreMutation(t))return null;if(e.
markDirty(t.type=="attributes"),t.type=="attributes"&&(e.flags|=4),t.type=="childList"){let i=Al(e,t.previousSibling||t.
target.previousSibling,-1),s=Al(e,t.nextSibling||t.target.nextSibling,1);return{from:i?e.posAfter(i):e.posAtStart,to:s?e.
posBefore(s):e.posAtEnd,typeOver:!1}}else return t.type=="characterData"?{from:e.posAtStart,to:e.posAtEnd,typeOver:t.target.
nodeValue==t.oldValue}:null}setWindow(t){t!=this.win&&(this.removeWindowListeners(this.win),this.win=t,this.addWindowListeners(
this.win))}addWindowListeners(t){t.addEventListener("resize",this.onResize),this.printQuery?this.printQuery.addEventListener?
this.printQuery.addEventListener("change",this.onPrint):this.printQuery.addListener(this.onPrint):t.addEventListener("be\
foreprint",this.onPrint),t.addEventListener("scroll",this.onScroll),t.document.addEventListener("selectionchange",this.onSelectionChange)}removeWindowListeners(t){
t.removeEventListener("scroll",this.onScroll),t.removeEventListener("resize",this.onResize),this.printQuery?this.printQuery.
removeEventListener?this.printQuery.removeEventListener("change",this.onPrint):this.printQuery.removeListener(this.onPrint):
t.removeEventListener("beforeprint",this.onPrint),t.document.removeEventListener("selectionchange",this.onSelectionChange)}update(t){
this.editContext&&(this.editContext.update(t),t.startState.facet(Zt)!=t.state.facet(Zt)&&(t.view.contentDOM.editContext=
t.state.facet(Zt)?this.editContext.editContext:null))}destroy(){var t,e,i;this.stop(),(t=this.intersection)===null||t===
void 0||t.disconnect(),(e=this.gapIntersection)===null||e===void 0||e.disconnect(),(i=this.resizeScroll)===null||i===void 0||
i.disconnect();for(let s of this.scrollTargets)s.removeEventListener("scroll",this.onScroll);this.removeWindowListeners(
this.win),clearTimeout(this.parentCheck),clearTimeout(this.resizeTimeout),this.win.cancelAnimationFrame(this.delayedFlush),
this.win.cancelAnimationFrame(this.flushingAndroidKey),this.editContext&&(this.view.contentDOM.editContext=null,this.editContext.
destroy())}};function Al(n,t,e){for(;t;){let i=U.get(t);if(i&&i.parent==n)return i;let s=t.parentNode;t=s!=n.dom?s:e>0?t.
nextSibling:t.previousSibling}return null}function Ml(n,t){let e=t.startContainer,i=t.startOffset,s=t.endContainer,r=t.endOffset,
o=n.docView.domAtPos(n.state.selection.main.anchor);return ui(o.node,o.offset,s,r)&&([e,i,s,r]=[s,r,e,i]),{anchorNode:e,
anchorOffset:i,focusNode:s,focusOffset:r}}function lu(n,t){if(t.getComposedRanges){let s=t.getComposedRanges(n.root)[0];
if(s)return Ml(n,s)}let e=null;function i(s){s.preventDefault(),s.stopImmediatePropagation(),e=s.getTargetRanges()[0]}return n.
contentDOM.addEventListener("beforeinput",i,!0),n.dom.ownerDocument.execCommand("indent"),n.contentDOM.removeEventListener(
"beforeinput",i,!0),e?Ml(n,e):null}var ar=class{constructor(t){this.from=0,this.to=0,this.pendingContextChange=null,this.
handlers=Object.create(null),this.composing=null,this.resetRange(t.state);let e=this.editContext=new window.EditContext(
{text:t.state.doc.sliceString(this.from,this.to),selectionStart:this.toContextPos(Math.max(this.from,Math.min(this.to,t.
state.selection.main.anchor))),selectionEnd:this.toContextPos(t.state.selection.main.head)});this.handlers.textupdate=i=>{
let s=t.state.selection.main,{anchor:r,head:o}=s,l=this.toEditorPos(i.updateRangeStart),a=this.toEditorPos(i.updateRangeEnd);
t.inputState.composing>=0&&!this.composing&&(this.composing={contextBase:i.updateRangeStart,editorBase:l,drifted:!1});let f=a-
l>i.text.length;l==this.from&&r<this.from?l=r:a==this.to&&r>this.to&&(a=r);let h=ga(t.state.sliceDoc(l,a),i.text,(f?s.from:
s.to)-l,f?"end":null);if(!h){let u=C.single(this.toEditorPos(i.selectionStart),this.toEditorPos(i.selectionEnd));u.main.
eq(s)||t.dispatch({selection:u,userEvent:"select"});return}let c={from:h.from+l,to:h.toA+l,insert:z.of(i.text.slice(h.from,
h.toB).split(`
`))};if((E.mac||E.android)&&c.from==o-1&&/^\. ?$/.test(i.text)&&t.contentDOM.getAttribute("autocorrect")=="off"&&(c={from:l,
to:a,insert:z.of([i.text.replace("."," ")])}),this.pendingContextChange=c,!t.state.readOnly){let u=this.to-this.from+(c.
to-c.from+c.insert.length);br(t,c,C.single(this.toEditorPos(i.selectionStart,u),this.toEditorPos(i.selectionEnd,u)))}this.
pendingContextChange&&(this.revertPending(t.state),this.setSelection(t.state)),c.from<c.to&&!c.insert.length&&t.inputState.
composing>=0&&!/[\\p{Alphabetic}\\p{Number}_]/.test(e.text.slice(Math.max(0,i.updateRangeStart-1),Math.min(e.text.length,
i.updateRangeStart+1)))&&this.handlers.compositionend(i)},this.handlers.characterboundsupdate=i=>{let s=[],r=null;for(let o=this.
toEditorPos(i.rangeStart),l=this.toEditorPos(i.rangeEnd);o<l;o++){let a=t.coordsForChar(o);r=a&&new DOMRect(a.left,a.top,
a.right-a.left,a.bottom-a.top)||r||new DOMRect,s.push(r)}e.updateCharacterBounds(i.rangeStart,s)},this.handlers.textformatupdate=
i=>{let s=[];for(let r of i.getTextFormats()){let o=r.underlineStyle,l=r.underlineThickness;if(!/none/i.test(o)&&!/none/i.
test(l)){let a=this.toEditorPos(r.rangeStart),f=this.toEditorPos(r.rangeEnd);if(a<f){let h=`text-decoration: underline ${/^[a-z]/.
test(o)?o+" ":o=="Dashed"?"dashed ":o=="Squiggle"?"wavy ":""}${/thin/i.test(l)?1:2}px`;s.push(V.mark({attributes:{style:h}}).
range(a,f))}}}t.dispatch({effects:ra.of(V.set(s))})},this.handlers.compositionstart=()=>{t.inputState.composing<0&&(t.inputState.
composing=0,t.inputState.compositionFirstChange=!0)},this.handlers.compositionend=()=>{if(t.inputState.composing=-1,t.inputState.
compositionFirstChange=null,this.composing){let{drifted:i}=this.composing;this.composing=null,i&&this.reset(t.state)}};for(let i in this.
handlers)e.addEventListener(i,this.handlers[i]);this.measureReq={read:i=>{this.editContext.updateControlBounds(i.contentDOM.
getBoundingClientRect());let s=yi(i.root);s&&s.rangeCount&&this.editContext.updateSelectionBounds(s.getRangeAt(0).getBoundingClientRect())}}}applyEdits(t){
let e=0,i=!1,s=this.pendingContextChange;return t.changes.iterChanges((r,o,l,a,f)=>{if(i)return;let h=f.length-(o-r);if(s&&
o>=s.to)if(s.from==r&&s.to==o&&s.insert.eq(f)){s=this.pendingContextChange=null,e+=h,this.to+=h;return}else s=null,this.
revertPending(t.state);if(r+=e,o+=e,o<=this.from)this.from+=h,this.to+=h;else if(r<this.to){if(r<this.from||o>this.to||this.
to-this.from+f.length>3e4){i=!0;return}this.editContext.updateText(this.toContextPos(r),this.toContextPos(o),f.toString()),
this.to+=h}e+=h}),s&&!i&&this.revertPending(t.state),!i}update(t){let e=this.pendingContextChange,i=t.startState.selection.
main;this.composing&&(this.composing.drifted||!t.changes.touchesRange(i.from,i.to)&&t.transactions.some(s=>!s.isUserEvent(
"input.type")&&s.changes.touchesRange(this.from,this.to)))?(this.composing.drifted=!0,this.composing.editorBase=t.changes.
mapPos(this.composing.editorBase)):!this.applyEdits(t)||!this.rangeIsValid(t.state)?(this.pendingContextChange=null,this.
reset(t.state)):(t.docChanged||t.selectionSet||e)&&this.setSelection(t.state),(t.geometryChanged||t.docChanged||t.selectionSet)&&
t.view.requestMeasure(this.measureReq)}resetRange(t){let{head:e}=t.selection.main;this.from=Math.max(0,e-1e4),this.to=Math.
min(t.doc.length,e+1e4)}reset(t){this.resetRange(t),this.editContext.updateText(0,this.editContext.text.length,t.doc.sliceString(
this.from,this.to)),this.setSelection(t)}revertPending(t){let e=this.pendingContextChange;this.pendingContextChange=null,
this.editContext.updateText(this.toContextPos(e.from),this.toContextPos(e.from+e.insert.length),t.doc.sliceString(e.from,
e.to))}setSelection(t){let{main:e}=t.selection,i=this.toContextPos(Math.max(this.from,Math.min(this.to,e.anchor))),s=this.
toContextPos(e.head);(this.editContext.selectionStart!=i||this.editContext.selectionEnd!=s)&&this.editContext.updateSelection(
i,s)}rangeIsValid(t){let{head:e}=t.selection.main;return!(this.from>0&&e-this.from<500||this.to<t.doc.length&&this.to-e<
500||this.to-this.from>1e4*3)}toEditorPos(t,e=this.to-this.from){t=Math.min(t,e);let i=this.composing;return i&&i.drifted?
i.editorBase+(t-i.contextBase):t+this.from}toContextPos(t){let e=this.composing;return e&&e.drifted?e.contextBase+(t-e.editorBase):
t-this.from}destroy(){for(let t in this.handlers)this.editContext.removeEventListener(t,this.handlers[t])}},R=class n{get state(){
return this.viewState.state}get viewport(){return this.viewState.viewport}get visibleRanges(){return this.viewState.visibleRanges}get inView(){
return this.viewState.inView}get composing(){return!!this.inputState&&this.inputState.composing>0}get compositionStarted(){
return!!this.inputState&&this.inputState.composing>=0}get root(){return this._root}get win(){return this.dom.ownerDocument.
defaultView||window}constructor(t={}){var e;this.plugins=[],this.pluginMap=new Map,this.editorAttrs={},this.contentAttrs=
{},this.bidiCache=[],this.destroyed=!1,this.updateState=2,this.measureScheduled=-1,this.measureRequests=[],this.contentDOM=
document.createElement("div"),this.scrollDOM=document.createElement("div"),this.scrollDOM.tabIndex=-1,this.scrollDOM.className=
"cm-scroller",this.scrollDOM.appendChild(this.contentDOM),this.announceDOM=document.createElement("div"),this.announceDOM.
className="cm-announced",this.announceDOM.setAttribute("aria-live","polite"),this.dom=document.createElement("div"),this.
dom.appendChild(this.announceDOM),this.dom.appendChild(this.scrollDOM),t.parent&&t.parent.appendChild(this.dom);let{dispatch:i}=t;
this.dispatchTransactions=t.dispatchTransactions||i&&(s=>s.forEach(r=>i(r,this)))||(s=>this.update(s)),this.dispatch=this.
dispatch.bind(this),this._root=t.root||Zf(t.parent)||document,this.viewState=new En(t.state||_.create(t)),t.scrollTo&&t.
scrollTo.is(fn)&&(this.viewState.scrollTarget=t.scrollTo.value.clip(this.viewState.state)),this.plugins=this.state.facet(
We).map(s=>new mi(s));for(let s of this.plugins)s.update(this);this.observer=new lr(this),this.inputState=new Gs(this),this.
inputState.ensureHandlers(this.plugins),this.docView=new Mn(this),this.mountStyles(),this.updateAttrs(),this.updateState=
0,this.requestMeasure(),!((e=document.fonts)===null||e===void 0)&&e.ready&&document.fonts.ready.then(()=>this.requestMeasure())}dispatch(...t){
let e=t.length==1&&t[0]instanceof Y?t:t.length==1&&Array.isArray(t[0])?t[0]:[this.state.update(...t)];this.dispatchTransactions(
e,this)}update(t){if(this.updateState!=0)throw new Error("Calls to EditorView.update are not allowed while an update is \
in progress");let e=!1,i=!1,s,r=this.state;for(let u of t){if(u.startState!=r)throw new RangeError("Trying to update sta\
te with a transaction that doesn't start from the previous state.");r=u.state}if(this.destroyed){this.viewState.state=r;
return}let o=this.hasFocus,l=0,a=null;t.some(u=>u.annotation(Sa))?(this.inputState.notifiedFocused=o,l=1):o!=this.inputState.
notifiedFocused&&(this.inputState.notifiedFocused=o,a=va(r,o),a||(l=1));let f=this.observer.delayedAndroidKey,h=null;if(f?
(this.observer.clearDelayedAndroidKey(),h=this.observer.readChange(),(h&&!this.state.doc.eq(r.doc)||!this.state.selection.
eq(r.selection))&&(h=null)):this.observer.clear(),r.facet(_.phrases)!=this.state.facet(_.phrases))return this.setState(r);
s=An.create(this,r,t),s.flags|=l;let c=this.viewState.scrollTarget;try{this.updateState=2;for(let u of t){if(c&&(c=c.map(
u.changes)),u.scrollIntoView){let{main:d}=u.state.selection;c=new pi(d.empty?d:C.cursor(d.head,d.head>d.anchor?-1:1))}for(let d of u.
effects)d.is(fn)&&(c=d.value.clip(this.state))}this.viewState.update(s,c),this.bidiCache=On.update(this.bidiCache,s.changes),
s.empty||(this.updatePlugins(s),this.inputState.update(s)),e=this.docView.update(s),this.state.facet(hi)!=this.styleModules&&
this.mountStyles(),i=this.updateAttrs(),this.showAnnouncements(t),this.docView.updateSelection(e,t.some(u=>u.isUserEvent(
"select.pointer")))}finally{this.updateState=0}if(s.startState.facet(mn)!=s.state.facet(mn)&&(this.viewState.mustMeasureContent=
!0),(e||i||c||this.viewState.mustEnforceCursorAssoc||this.viewState.mustMeasureContent)&&this.requestMeasure(),e&&this.docViewUpdate(),
!s.empty)for(let u of this.state.facet(js))try{u(s)}catch(d){Bt(this.state,d,"update listener")}(a||h)&&Promise.resolve().
then(()=>{a&&this.state==a.startState&&this.dispatch(a),h&&!ma(this,h)&&f.force&&je(this.contentDOM,f.key,f.keyCode)})}setState(t){
if(this.updateState!=0)throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");if(this.
destroyed){this.viewState.state=t;return}this.updateState=2;let e=this.hasFocus;try{for(let i of this.plugins)i.destroy(
this);this.viewState=new En(t),this.plugins=t.facet(We).map(i=>new mi(i)),this.pluginMap.clear();for(let i of this.plugins)
i.update(this);this.docView.destroy(),this.docView=new Mn(this),this.inputState.ensureHandlers(this.plugins),this.mountStyles(),
this.updateAttrs(),this.bidiCache=[]}finally{this.updateState=0}e&&this.focus(),this.requestMeasure()}updatePlugins(t){let e=t.
startState.facet(We),i=t.state.facet(We);if(e!=i){let s=[];for(let r of i){let o=e.indexOf(r);if(o<0)s.push(new mi(r));else{
let l=this.plugins[o];l.mustUpdate=t,s.push(l)}}for(let r of this.plugins)r.mustUpdate!=t&&r.destroy(this);this.plugins=
s,this.pluginMap.clear()}else for(let s of this.plugins)s.mustUpdate=t;for(let s=0;s<this.plugins.length;s++)this.plugins[s].
update(this);e!=i&&this.inputState.ensureHandlers(this.plugins)}docViewUpdate(){for(let t of this.plugins){let e=t.value;
if(e&&e.docViewUpdate)try{e.docViewUpdate(this)}catch(i){Bt(this.state,i,"doc view update listener")}}}measure(t=!0){if(this.
destroyed)return;if(this.measureScheduled>-1&&this.win.cancelAnimationFrame(this.measureScheduled),this.observer.delayedAndroidKey){
this.measureScheduled=-1,this.requestMeasure();return}this.measureScheduled=0,t&&this.observer.forceFlush();let e=null,i=this.
scrollDOM,s=i.scrollTop*this.scaleY,{scrollAnchorPos:r,scrollAnchorHeight:o}=this.viewState;Math.abs(s-this.viewState.scrollTop)>
1&&(o=-1),this.viewState.scrollAnchorHeight=-1;try{for(let l=0;;l++){if(o<0)if(Nl(i))r=-1,o=this.viewState.heightMap.height;else{
let d=this.viewState.scrollAnchorAt(s);r=d.from,o=d.top}this.updateState=1;let a=this.viewState.measure(this);if(!a&&!this.
measureRequests.length&&this.viewState.scrollTarget==null)break;if(l>5){console.warn(this.measureRequests.length?"Measur\
e loop restarted more than 5 times":"Viewport failed to stabilize");break}let f=[];a&4||([this.measureRequests,f]=[f,this.
measureRequests]);let h=f.map(d=>{try{return d.read(this)}catch(p){return Bt(this.state,p),Dl}}),c=An.create(this,this.state,
[]),u=!1;c.flags|=a,e?e.flags|=a:e=c,this.updateState=2,c.empty||(this.updatePlugins(c),this.inputState.update(c),this.updateAttrs(),
u=this.docView.update(c),u&&this.docViewUpdate());for(let d=0;d<f.length;d++)if(h[d]!=Dl)try{let p=f[d];p.write&&p.write(
h[d],this)}catch(p){Bt(this.state,p)}if(u&&this.docView.updateSelection(!0),!c.viewportChanged&&this.measureRequests.length==
0){if(this.viewState.editorHeight)if(this.viewState.scrollTarget){this.docView.scrollIntoView(this.viewState.scrollTarget),
this.viewState.scrollTarget=null,o=-1;continue}else{let p=(r<0?this.viewState.heightMap.height:this.viewState.lineBlockAt(
r).top)-o;if(p>1||p<-1){s=s+p,i.scrollTop=s/this.scaleY,o=-1;continue}}break}}}finally{this.updateState=0,this.measureScheduled=
-1}if(e&&!e.empty)for(let l of this.state.facet(js))l(e)}get themeClasses(){return rr+" "+(this.state.facet(sr)?Ma:Aa)+"\
 "+this.state.facet(mn)}updateAttrs(){let t=Tl(this,oa,{class:"cm-editor"+(this.hasFocus?" cm-focused ":" ")+this.themeClasses}),
e={spellcheck:"false",autocorrect:"off",autocapitalize:"off",writingsuggestions:"false",translate:"no",contenteditable:this.
state.facet(Zt)?"true":"false",class:"cm-content",style:`${E.tabSize}: ${this.state.tabSize}`,role:"textbox","aria-multi\
line":"true"};this.state.readOnly&&(e["aria-readonly"]="true"),Tl(this,gr,e);let i=this.observer.ignore(()=>{let s=Vs(this.
contentDOM,this.contentAttrs,e),r=Vs(this.dom,this.editorAttrs,t);return s||r});return this.editorAttrs=t,this.contentAttrs=
e,i}showAnnouncements(t){let e=!0;for(let i of t)for(let s of i.effects)if(s.is(n.announce)){e&&(this.announceDOM.textContent=
""),e=!1;let r=this.announceDOM.appendChild(document.createElement("div"));r.textContent=s.value}}mountStyles(){this.styleModules=
this.state.facet(hi);let t=this.state.facet(n.cspNonce);vt.mount(this.root,this.styleModules.concat(ru).reverse(),t?{nonce:t}:
void 0)}readMeasured(){if(this.updateState==2)throw new Error("Reading the editor layout isn't allowed during an update");
this.updateState==0&&this.measureScheduled>-1&&this.measure(!1)}requestMeasure(t){if(this.measureScheduled<0&&(this.measureScheduled=
this.win.requestAnimationFrame(()=>this.measure())),t){if(this.measureRequests.indexOf(t)>-1)return;if(t.key!=null){for(let e=0;e<
this.measureRequests.length;e++)if(this.measureRequests[e].key===t.key){this.measureRequests[e]=t;return}}this.measureRequests.
push(t)}}plugin(t){let e=this.pluginMap.get(t);return(e===void 0||e&&e.plugin!=t)&&this.pluginMap.set(t,e=this.plugins.find(
i=>i.plugin==t)||null),e&&e.update(this).value}get documentTop(){return this.contentDOM.getBoundingClientRect().top+this.
viewState.paddingTop}get documentPadding(){return{top:this.viewState.paddingTop,bottom:this.viewState.paddingBottom}}get scaleX(){
return this.viewState.scaleX}get scaleY(){return this.viewState.scaleY}elementAtHeight(t){return this.readMeasured(),this.
viewState.elementAtHeight(t)}lineBlockAtHeight(t){return this.readMeasured(),this.viewState.lineBlockAtHeight(t)}get viewportLineBlocks(){
return this.viewState.viewportLines}lineBlockAt(t){return this.viewState.lineBlockAt(t)}get contentHeight(){return this.
viewState.contentHeight}moveByChar(t,e,i){return Es(this,t,cl(this,t,e,i))}moveByGroup(t,e){return Es(this,t,cl(this,t,e,
i=>Ec(this,t.head,i)))}visualLineSide(t,e){let i=this.bidiSpans(t),s=this.textDirectionAt(t.from),r=i[e?i.length-1:0];return C.
cursor(r.side(e,s)+t.from,r.forward(!e,s)?1:-1)}moveToLineBoundary(t,e,i=!0){return Lc(this,t,e,i)}moveVertically(t,e,i){
return Es(this,t,Oc(this,t,e,i))}domAtPos(t){return this.docView.domAtPos(t)}posAtDOM(t,e=0){return this.docView.posFromDOM(
t,e)}posAtCoords(t,e=!0){return this.readMeasured(),ua(this,t,e)}coordsAtPos(t,e=1){this.readMeasured();let i=this.docView.
coordsAt(t,e);if(!i||i.left==i.right)return i;let s=this.state.doc.lineAt(t),r=this.bidiSpans(s),o=r[zt.find(r,t-s.from,
-1,e)];return Mi(i,o.dir==J.LTR==e>0)}coordsForChar(t){return this.readMeasured(),this.docView.coordsForChar(t)}get defaultCharacterWidth(){
return this.viewState.heightOracle.charWidth}get defaultLineHeight(){return this.viewState.heightOracle.lineHeight}get textDirection(){
return this.viewState.defaultTextDirection}textDirectionAt(t){return!this.state.facet(ia)||t<this.viewport.from||t>this.
viewport.to?this.textDirection:(this.readMeasured(),this.docView.textDirectionAt(t))}get lineWrapping(){return this.viewState.
heightOracle.lineWrapping}bidiSpans(t){if(t.length>au)return Gl(t.length);let e=this.textDirectionAt(t.from),i;for(let r of this.
bidiCache)if(r.from==t.from&&r.dir==e&&(r.fresh||_l(r.isolates,i=ol(this,t))))return r.order;i||(i=ol(this,t));let s=dc(
t.text,e,i);return this.bidiCache.push(new On(t.from,t.to,e,i,!0,s)),s}get hasFocus(){var t;return(this.dom.ownerDocument.
hasFocus()||E.safari&&((t=this.inputState)===null||t===void 0?void 0:t.lastContextMenu)>Date.now()-3e4)&&this.root.activeElement==
this.contentDOM}focus(){this.observer.ignore(()=>{Rl(this.contentDOM),this.docView.updateSelection()})}setRoot(t){this._root!=
t&&(this._root=t,this.observer.setWindow((t.nodeType==9?t:t.ownerDocument).defaultView||window),this.mountStyles())}destroy(){
this.root.activeElement==this.contentDOM&&this.contentDOM.blur();for(let t of this.plugins)t.destroy(this);this.plugins=
[],this.inputState.destroy(),this.docView.destroy(),this.dom.remove(),this.observer.destroy(),this.measureScheduled>-1&&
this.win.cancelAnimationFrame(this.measureScheduled),this.destroyed=!0}static scrollIntoView(t,e={}){return fn.of(new pi(
typeof t=="number"?C.cursor(t):t,e.y,e.x,e.yMargin,e.xMargin))}scrollSnapshot(){let{scrollTop:t,scrollLeft:e}=this.scrollDOM,
i=this.viewState.scrollAnchorAt(t);return fn.of(new pi(C.cursor(i.from),"start","start",i.top-t,e,!0))}setTabFocusMode(t){
t==null?this.inputState.tabFocusMode=this.inputState.tabFocusMode<0?0:-1:typeof t=="boolean"?this.inputState.tabFocusMode=
t?0:-1:this.inputState.tabFocusMode!=0&&(this.inputState.tabFocusMode=Date.now()+t)}static domEventHandlers(t){return Kt.
define(()=>({}),{eventHandlers:t})}static domEventObservers(t){return Kt.define(()=>({}),{eventObservers:t})}static theme(t,e){
let i=vt.newName(),s=[mn.of(i),hi.of(or(`.${i}`,t))];return e&&e.dark&&s.push(sr.of(!0)),s}static baseTheme(t){return li.
lowest(hi.of(or("."+rr,t,Da)))}static findFromDOM(t){var e;let i=t.querySelector(".cm-content"),s=i&&U.get(i)||U.get(t);
return((e=s?.rootView)===null||e===void 0?void 0:e.view)||null}};R.styleModule=hi;R.inputHandler=ta;R.clipboardInputFilter=
pr;R.clipboardOutputFilter=mr;R.scrollHandler=sa;R.focusChangeEffect=ea;R.perLineTextDirection=ia;R.exceptionSink=Zl;R.updateListener=
js;R.editable=Zt;R.mouseSelectionStyle=Ql;R.dragMovesSelection=Jl;R.clickAddsSelectionRange=Yl;R.decorations=vi;R.outerDecorations=
la;R.atomicRanges=Di;R.bidiIsolatedRanges=aa;R.scrollMargins=ha;R.darkTheme=sr;R.cspNonce=I.define({combine:n=>n.length?
n[0]:""});R.contentAttributes=gr;R.editorAttributes=oa;R.lineWrapping=R.contentAttributes.of({class:"cm-lineWrapping"});
R.announce=K.define();var au=4096,Dl={},On=class n{constructor(t,e,i,s,r,o){this.from=t,this.to=e,this.dir=i,this.isolates=
s,this.fresh=r,this.order=o}static update(t,e){if(e.empty&&!t.some(r=>r.fresh))return t;let i=[],s=t.length?t[t.length-1].
dir:J.LTR;for(let r=Math.max(0,t.length-10);r<t.length;r++){let o=t[r];o.dir==s&&!e.touchesRange(o.from,o.to)&&i.push(new n(
e.mapPos(o.from,1),e.mapPos(o.to,-1),o.dir,o.isolates,!1,o.order))}return i}};function Tl(n,t,e){for(let i=n.state.facet(
t),s=i.length-1;s>=0;s--){let r=i[s],o=typeof r=="function"?r(n):r;o&&Fs(o,e)}return e}var hu=E.mac?"mac":E.windows?"win":
E.linux?"linux":"key";function fu(n,t){let e=n.split(/-(?!$)/),i=e[e.length-1];i=="Space"&&(i=" ");let s,r,o,l;for(let a=0;a<
e.length-1;++a){let f=e[a];if(/^(cmd|meta|m)$/i.test(f))l=!0;else if(/^a(lt)?$/i.test(f))s=!0;else if(/^(c|ctrl|control)$/i.
test(f))r=!0;else if(/^s(hift)?$/i.test(f))o=!0;else if(/^mod$/i.test(f))t=="mac"?l=!0:r=!0;else throw new Error("Unreco\
gnized modifier name: "+f)}return s&&(i="Alt-"+i),r&&(i="Ctrl-"+i),l&&(i="Meta-"+i),o&&(i="Shift-"+i),i}function gn(n,t,e){
return t.altKey&&(n="Alt-"+n),t.ctrlKey&&(n="Ctrl-"+n),t.metaKey&&(n="Meta-"+n),e!==!1&&t.shiftKey&&(n="Shift-"+n),n}var cu=li.
default(R.domEventHandlers({keydown(n,t){return mu(uu(t.state),n,t,"editor")}})),yr=I.define({enables:cu}),Ll=new WeakMap;
function uu(n){let t=n.facet(yr),e=Ll.get(t);return e||Ll.set(t,e=pu(t.reduce((i,s)=>i.concat(s),[]))),e}var ne=null,du=4e3;function pu(n,t=hu){let e=Object.create(null),i=Object.create(null),s=(o,l)=>{let a=i[o];if(a==null)i[o]=
l;else if(a!=l)throw new Error("Key binding "+o+" is used both as a regular binding and as a multi-stroke prefix")},r=(o,l,a,f,h)=>{
var c,u;let d=e[o]||(e[o]=Object.create(null)),p=l.split(/ (?!$)/).map(w=>fu(w,t));for(let w=1;w<p.length;w++){let M=p.slice(
0,w).join(" ");s(M,!0),d[M]||(d[M]={preventDefault:!0,stopPropagation:!1,run:[L=>{let B=ne={view:L,prefix:M,scope:o};return setTimeout(
()=>{ne==B&&(ne=null)},du),!0}]})}let g=p.join(" ");s(g,!1);let y=d[g]||(d[g]={preventDefault:!1,stopPropagation:!1,run:((u=
(c=d._any)===null||c===void 0?void 0:c.run)===null||u===void 0?void 0:u.slice())||[]});a&&y.run.push(a),f&&(y.preventDefault=
!0),h&&(y.stopPropagation=!0)};for(let o of n){let l=o.scope?o.scope.split(" "):["editor"];if(o.any)for(let f of l){let h=e[f]||
(e[f]=Object.create(null));h._any||(h._any={preventDefault:!1,stopPropagation:!1,run:[]});let{any:c}=o;for(let u in h)h[u].
run.push(d=>c(d,hr))}let a=o[t]||o.key;if(a)for(let f of l)r(f,a,o.run,o.preventDefault,o.stopPropagation),o.shift&&r(f,
"Shift-"+a,o.shift,o.preventDefault,o.stopPropagation)}return e}var hr=null;function mu(n,t,e,i){hr=t;let s=Qo(t),r=No(s,
0),o=Ho(r)==s.length&&s!=" ",l="",a=!1,f=!1,h=!1;ne&&ne.view==e&&ne.scope==i&&(l=ne.prefix+" ",ya.indexOf(t.keyCode)<0&&
(f=!0,ne=null));let c=new Set,u=y=>{if(y){for(let w of y.run)if(!c.has(w)&&(c.add(w),w(e)))return y.stopPropagation&&(h=
!0),!0;y.preventDefault&&(y.stopPropagation&&(h=!0),f=!0)}return!1},d=n[i],p,g;return d&&(u(d[l+gn(s,t,!o)])?a=!0:o&&(t.
altKey||t.metaKey||t.ctrlKey)&&!(E.windows&&t.ctrlKey&&t.altKey)&&!(E.mac&&t.altKey&&!(t.ctrlKey||t.metaKey))&&(p=Qt[t.keyCode])&&
p!=s?(u(d[l+gn(p,t,!0)])||t.shiftKey&&(g=ze[t.keyCode])!=s&&g!=p&&u(d[l+gn(g,t,!1)]))&&(a=!0):o&&t.shiftKey&&u(d[l+gn(s,
t,!0)])&&(a=!0),!a&&u(d._any)&&(a=!0)),f&&(a=!0),a&&h&&t.stopPropagation(),hr=null,a}var Ci=class n{constructor(t,e,i,s,r){
this.className=t,this.left=e,this.top=i,this.width=s,this.height=r}draw(){let t=document.createElement("div");return t.className=
this.className,this.adjust(t),t}update(t,e){return e.className!=this.className?!1:(this.adjust(t),!0)}adjust(t){t.style.
left=this.left+"px",t.style.top=this.top+"px",this.width!=null&&(t.style.width=this.width+"px"),t.style.height=this.height+
"px"}eq(t){return this.left==t.left&&this.top==t.top&&this.width==t.width&&this.height==t.height&&this.className==t.className}static forRange(t,e,i){
if(i.empty){let s=t.coordsAtPos(i.head,i.assoc||1);if(!s)return[];let r=Ta(t);return[new n(e,s.left-r.left,s.top-r.top,null,
s.bottom-s.top)]}else return gu(t,e,i)}};function Ta(n){let t=n.scrollDOM.getBoundingClientRect();return{left:(n.textDirection==
J.LTR?t.left:t.right-n.scrollDOM.clientWidth*n.scaleX)-n.scrollDOM.scrollLeft*n.scaleX,top:t.top-n.scrollDOM.scrollTop*n.
scaleY}}function El(n,t,e,i){let s=n.coordsAtPos(t,e*2);if(!s)return i;let r=n.dom.getBoundingClientRect(),o=(s.top+s.bottom)/
2,l=n.posAtCoords({x:r.left+1,y:o}),a=n.posAtCoords({x:r.right-1,y:o});return l==null||a==null?i:{from:Math.max(i.from,Math.
min(l,a)),to:Math.min(i.to,Math.max(l,a))}}function gu(n,t,e){if(e.to<=n.viewport.from||e.from>=n.viewport.to)return[];let i=Math.
max(e.from,n.viewport.from),s=Math.min(e.to,n.viewport.to),r=n.textDirection==J.LTR,o=n.contentDOM,l=o.getBoundingClientRect(),
a=Ta(n),f=o.querySelector(".cm-line"),h=f&&window.getComputedStyle(f),c=l.left+(h?parseInt(h.paddingLeft)+Math.min(0,parseInt(
h.textIndent)):0),u=l.right-(h?parseInt(h.paddingRight):0),d=$s(n,i,1),p=$s(n,s,-1),g=d.type==gt.Text?d:null,y=p.type==gt.
Text?p:null;if(g&&(n.lineWrapping||d.widgetLineBreaks)&&(g=El(n,i,1,g)),y&&(n.lineWrapping||p.widgetLineBreaks)&&(y=El(n,
s,-1,y)),g&&y&&g.from==y.from&&g.to==y.to)return M(L(e.from,e.to,g));{let k=g?L(e.from,null,g):B(d,!1),b=y?L(null,e.to,y):
B(p,!0),m=[];return(g||d).to<(y||p).from-(g&&y?1:0)||d.widgetLineBreaks>1&&k.bottom+n.defaultLineHeight/2<b.top?m.push(w(
c,k.bottom,u,b.top)):k.bottom<b.top&&n.elementAtHeight((k.bottom+b.top)/2).type==gt.Text&&(k.bottom=b.top=(k.bottom+b.top)/
2),M(k).concat(m).concat(M(b))}function w(k,b,m,x){return new Ci(t,k-a.left,b-a.top,m-k,x-b)}function M({top:k,bottom:b,
horizontal:m}){let x=[];for(let v=0;v<m.length;v+=2)x.push(w(m[v],k,m[v+1],b));return x}function L(k,b,m){let x=1e9,v=-1e9,
P=[];function A(F,q,Z,ht,wt){let tt=n.coordsAtPos(F,F==m.to?-2:2),j=n.coordsAtPos(Z,Z==m.from?2:-2);!tt||!j||(x=Math.min(
tt.top,j.top,x),v=Math.max(tt.bottom,j.bottom,v),wt==J.LTR?P.push(r&&q?c:tt.left,r&&ht?u:j.right):P.push(!r&&ht?c:j.left,
!r&&q?u:tt.right))}let O=k??m.from,H=b??m.to;for(let F of n.visibleRanges)if(F.to>O&&F.from<H)for(let q=Math.max(F.from,
O),Z=Math.min(F.to,H);;){let ht=n.state.doc.lineAt(q);for(let wt of n.bidiSpans(ht)){let tt=wt.from+ht.from,j=wt.to+ht.from;
if(tt>=Z)break;j>q&&A(Math.max(tt,q),k==null&&tt<=O,Math.min(j,Z),b==null&&j>=H,wt.dir)}if(q=ht.to+1,q>=Z)break}return P.
length==0&&A(O,k==null,H,b==null,n.textDirection),{top:x,bottom:v,horizontal:P}}function B(k,b){let m=l.top+(b?k.top:k.bottom);
return{top:m,bottom:m,horizontal:[]}}}function bu(n,t){return n.constructor==t.constructor&&n.eq(t)}var fr=class{constructor(t,e){
this.view=t,this.layer=e,this.drawn=[],this.scaleX=1,this.scaleY=1,this.measureReq={read:this.measure.bind(this),write:this.
draw.bind(this)},this.dom=t.scrollDOM.appendChild(document.createElement("div")),this.dom.classList.add("cm-layer"),e.above&&
this.dom.classList.add("cm-layer-above"),e.class&&this.dom.classList.add(e.class),this.scale(),this.dom.setAttribute("ar\
ia-hidden","true"),this.setOrder(t.state),t.requestMeasure(this.measureReq),e.mount&&e.mount(this.dom,t)}update(t){t.startState.
facet(wn)!=t.state.facet(wn)&&this.setOrder(t.state),(this.layer.update(t,this.dom)||t.geometryChanged)&&(this.scale(),t.
view.requestMeasure(this.measureReq))}docViewUpdate(t){this.layer.updateOnDocViewUpdate!==!1&&t.requestMeasure(this.measureReq)}setOrder(t){
let e=0,i=t.facet(wn);for(;e<i.length&&i[e]!=this.layer;)e++;this.dom.style.zIndex=String((this.layer.above?150:-1)-e)}measure(){
return this.layer.markers(this.view)}scale(){let{scaleX:t,scaleY:e}=this.view;(t!=this.scaleX||e!=this.scaleY)&&(this.scaleX=
t,this.scaleY=e,this.dom.style.transform=`scale(${1/t}, ${1/e})`)}draw(t){if(t.length!=this.drawn.length||t.some((e,i)=>!bu(
e,this.drawn[i]))){let e=this.dom.firstChild,i=0;for(let s of t)s.update&&e&&s.constructor&&this.drawn[i].constructor&&s.
update(e,this.drawn[i])?(e=e.nextSibling,i++):this.dom.insertBefore(s.draw(),e);for(;e;){let s=e.nextSibling;e.remove(),
e=s}this.drawn=t,E.safari&&E.safari_version>=26&&(this.dom.style.display=this.dom.firstChild?"":"none")}}destroy(){this.
layer.destroy&&this.layer.destroy(this.dom,this.view),this.dom.remove()}},wn=I.define();function La(n){return[Kt.define(
t=>new fr(t,n)),wn.of(n)]}var Ai=I.define({combine(n){return ai(n,{cursorBlinkRate:1200,drawRangeCursor:!0},{cursorBlinkRate:(t,e)=>Math.
min(t,e),drawRangeCursor:(t,e)=>t||e})}});function Ea(n={}){return[Ai.of(n),yu,ku,wu,na.of(!0)]}function Oa(n){return n.startState.facet(Ai)!=n.state.facet(Ai)}var yu=La({above:!0,markers(n){let{state:t}=n,e=t.facet(
Ai),i=[];for(let s of t.selection.ranges){let r=s==t.selection.main;if(s.empty||e.drawRangeCursor){let o=r?"cm-cursor cm\
-cursor-primary":"cm-cursor cm-cursor-secondary",l=s.empty?s:C.cursor(s.head,s.head>s.anchor?-1:1);for(let a of Ci.forRange(
n,o,l))i.push(a)}}return i},update(n,t){n.transactions.some(i=>i.selection)&&(t.style.animationName=t.style.animationName==
"cm-blink"?"cm-blink2":"cm-blink");let e=Oa(n);return e&&Ol(n.state,t),n.docChanged||n.selectionSet||e},mount(n,t){Ol(t.
state,n)},class:"cm-cursorLayer"});function Ol(n,t){t.style.animationDuration=n.facet(Ai).cursorBlinkRate+"ms"}var ku=La(
{above:!1,markers(n){return n.state.selection.ranges.map(t=>t.empty?[]:Ci.forRange(n,"cm-selectionBackground",t)).reduce(
(t,e)=>t.concat(e))},update(n,t){return n.docChanged||n.selectionSet||n.viewportChanged||Oa(n)},class:"cm-selectionLayer"}),
wu=li.highest(R.theme({".cm-line":{"& ::selection, &::selection":{backgroundColor:"transparent !important"},caretColor:"\
transparent !important"},".cm-content":{caretColor:"transparent !important","& :focus":{caretColor:"initial !important",
"&::selection, & ::selection":{backgroundColor:"Highlight !important"}}}}));var Qp=/x/.unicode!=null?"gu":"g";var cr=class extends At{constructor(t){super(),this.content=t}toDOM(t){let e=document.createElement("span");return e.className=
"cm-placeholder",e.style.pointerEvents="none",e.appendChild(typeof this.content=="string"?document.createTextNode(this.content):
typeof this.content=="function"?this.content(t):this.content.cloneNode(!0)),e.setAttribute("aria-hidden","true"),e}coordsAt(t){
let e=t.firstChild?Ke(t.firstChild):[];if(!e.length)return null;let i=window.getComputedStyle(t.parentNode),s=Mi(e[0],i.
direction!="rtl"),r=parseInt(i.lineHeight);return s.bottom-s.top>r*1.5?{left:s.left,right:s.right,top:s.top,bottom:s.top+
r}:s}ignoreEvent(){return!1}};function Ba(n){let t=Kt.fromClass(class{constructor(e){this.view=e,this.placeholder=n?V.set(
[V.widget({widget:new cr(n),side:1}).range(0)]):V.none}get decorations(){return this.view.state.doc.length?V.none:this.placeholder}},
{decorations:e=>e.decorations});return typeof n=="string"?[t,R.contentAttributes.of({"aria-placeholder":n})]:t}var te=class extends Jt{compare(t){return this==t||this.constructor==t.constructor&&this.eq(t)}eq(t){return!1}destroy(t){}};
te.prototype.elementClass="";te.prototype.toDOM=void 0;te.prototype.mapMode=dt.TrackBefore;te.prototype.startSide=te.prototype.
endSide=-1;te.prototype.point=!0;var xu=0,Ti=class{constructor(t,e){this.from=t,this.to=e}},N=class{constructor(t={}){this.id=xu++,this.perNode=!!t.perNode,
this.deserialize=t.deserialize||(()=>{throw new Error("This node type doesn't define a deserialize function")}),this.combine=
t.combine||null}add(t){if(this.perNode)throw new RangeError("Can't add per-node props to node types");return typeof t!="\
function"&&(t=nt.match(t)),e=>{let i=t(e);return i===void 0?null:[this,i]}}};N.closedBy=new N({deserialize:n=>n.split(" ")});
N.openedBy=new N({deserialize:n=>n.split(" ")});N.group=new N({deserialize:n=>n.split(" ")});N.isolate=new N({deserialize:n=>{
if(n&&n!="rtl"&&n!="ltr"&&n!="auto")throw new RangeError("Invalid value for isolate: "+n);return n||"auto"}});N.contextHash=
new N({perNode:!0});N.lookAhead=new N({perNode:!0});N.mounted=new N({perNode:!0});var Ae=class{constructor(t,e,i,s=!1){this.
tree=t,this.overlay=e,this.parser=i,this.bracketed=s}static get(t){return t&&t.props&&t.props[N.mounted.id]}},Su=Object.
create(null),nt=class n{constructor(t,e,i,s=0){this.name=t,this.props=e,this.id=i,this.flags=s}static define(t){let e=t.
props&&t.props.length?Object.create(null):Su,i=(t.top?1:0)|(t.skipped?2:0)|(t.error?4:0)|(t.name==null?8:0),s=new n(t.name||
"",e,t.id,i);if(t.props){for(let r of t.props)if(Array.isArray(r)||(r=r(s)),r){if(r[0].perNode)throw new RangeError("Can\
't store a per-node prop on a node type");e[r[0].id]=r[1]}}return s}prop(t){return this.props[t.id]}get isTop(){return(this.
flags&1)>0}get isSkipped(){return(this.flags&2)>0}get isError(){return(this.flags&4)>0}get isAnonymous(){return(this.flags&
8)>0}is(t){if(typeof t=="string"){if(this.name==t)return!0;let e=this.prop(N.group);return e?e.indexOf(t)>-1:!1}return this.
id==t}static match(t){let e=Object.create(null);for(let i in t)for(let s of i.split(" "))e[s]=t[i];return i=>{for(let s=i.
prop(N.group),r=-1;r<(s?s.length:0);r++){let o=e[r<0?i.name:s[r]];if(o)return o}}}};nt.none=new nt("",Object.create(null),
0,8);var Ue=class n{constructor(t){this.types=t;for(let e=0;e<t.length;e++)if(t[e].id!=e)throw new RangeError("Node type\
 ids should correspond to array positions when creating a node set")}extend(...t){let e=[];for(let i of this.types){let s=null;
for(let r of t){let o=r(i);if(o){s||(s=Object.assign({},i.props));let l=o[1],a=o[0];a.combine&&a.id in s&&(l=a.combine(s[a.
id],l)),s[a.id]=l}}e.push(s?new nt(i.name,s,i.id,i.flags):i)}return new n(e)}},Rn=new WeakMap,Pa=new WeakMap,Q;(function(n){
n[n.ExcludeBuffers=1]="ExcludeBuffers",n[n.IncludeAnonymous=2]="IncludeAnonymous",n[n.IgnoreMounts=4]="IgnoreMounts",n[n.
IgnoreOverlays=8]="IgnoreOverlays",n[n.EnterBracketed=16]="EnterBracketed"})(Q||(Q={}));var X=class n{constructor(t,e,i,s,r){
if(this.type=t,this.children=e,this.positions=i,this.length=s,this.props=null,r&&r.length){this.props=Object.create(null);
for(let[o,l]of r)this.props[typeof o=="number"?o:o.id]=l}}toString(){let t=Ae.get(this);if(t&&!t.overlay)return t.tree.toString();
let e="";for(let i of this.children){let s=i.toString();s&&(e&&(e+=","),e+=s)}return this.type.name?(/\W/.test(this.type.
name)&&!this.type.isError?JSON.stringify(this.type.name):this.type.name)+(e.length?"("+e+")":""):e}cursor(t=0){return new Oi(
this.topNode,t)}cursorAt(t,e=0,i=0){let s=Rn.get(this)||this.topNode,r=new Oi(s);return r.moveTo(t,e),Rn.set(this,r._tree),
r}get topNode(){return new $t(this,0,0,null)}resolve(t,e=0){let i=Li(Rn.get(this)||this.topNode,t,e,!1);return Rn.set(this,
i),i}resolveInner(t,e=0){let i=Li(Pa.get(this)||this.topNode,t,e,!0);return Pa.set(this,i),i}resolveStack(t,e=0){return vu(
this,t,e)}iterate(t){let{enter:e,leave:i,from:s=0,to:r=this.length}=t,o=t.mode||0,l=(o&Q.IncludeAnonymous)>0;for(let a=this.
cursor(o|Q.IncludeAnonymous);;){let f=!1;if(a.from<=r&&a.to>=s&&(!l&&a.type.isAnonymous||e(a)!==!1)){if(a.firstChild())continue;
f=!0}for(;f&&i&&(l||!a.type.isAnonymous)&&i(a),!a.nextSibling();){if(!a.parent())return;f=!0}}}prop(t){return t.perNode?
this.props?this.props[t.id]:void 0:this.type.prop(t)}get propValues(){let t=[];if(this.props)for(let e in this.props)t.push(
[+e,this.props[e]]);return t}balance(t={}){return this.children.length<=8?this:Ar(nt.none,this.children,this.positions,0,
this.children.length,0,this.length,(e,i,s)=>new n(this.type,e,i,s,this.propValues),t.makeTree||((e,i,s)=>new n(nt.none,e,
i,s)))}static build(t){return Cu(t)}};X.empty=new X(nt.none,[],[],0);var kr=class n{constructor(t,e){this.buffer=t,this.
index=e}get id(){return this.buffer[this.index-4]}get start(){return this.buffer[this.index-3]}get end(){return this.buffer[this.
index-2]}get size(){return this.buffer[this.index-1]}get pos(){return this.index}next(){this.index-=4}fork(){return new n(
this.buffer,this.index)}},ae=class n{constructor(t,e,i){this.buffer=t,this.length=e,this.set=i}get type(){return nt.none}toString(){
let t=[];for(let e=0;e<this.buffer.length;)t.push(this.childString(e)),e=this.buffer[e+3];return t.join(",")}childString(t){
let e=this.buffer[t],i=this.buffer[t+3],s=this.set.types[e],r=s.name;if(/\W/.test(r)&&!s.isError&&(r=JSON.stringify(r)),
t+=4,i==t)return r;let o=[];for(;t<i;)o.push(this.childString(t)),t=this.buffer[t+3];return r+"("+o.join(",")+")"}findChild(t,e,i,s,r){
let{buffer:o}=this,l=-1;for(let a=t;a!=e&&!(Na(r,s,o[a+1],o[a+2])&&(l=a,i>0));a=o[a+3]);return l}slice(t,e,i){let s=this.
buffer,r=new Uint16Array(e-t),o=0;for(let l=t,a=0;l<e;){r[a++]=s[l++],r[a++]=s[l++]-i;let f=r[a++]=s[l++]-i;r[a++]=s[l++]-
t,o=Math.max(o,f)}return new n(r,o,this.set)}};function Na(n,t,e,i){switch(n){case-2:return e<t;case-1:return i>=t&&e<t;case 0:
return e<t&&i>t;case 1:return e<=t&&i>t;case 2:return i>t;case 4:return!0}}function Li(n,t,e,i){for(var s;n.from==n.to||
(e<1?n.from>=t:n.from>t)||(e>-1?n.to<=t:n.to<t);){let o=!i&&n instanceof $t&&n.index<0?null:n.parent;if(!o)return n;n=o}
let r=i?0:Q.IgnoreOverlays;if(i)for(let o=n,l=o.parent;l;o=l,l=o.parent)o instanceof $t&&o.index<0&&((s=l.enter(t,e,r))===
null||s===void 0?void 0:s.from)!=o.from&&(n=l);for(;;){let o=n.enter(t,e,r);if(!o)return n;n=o}}var Nn=class{cursor(t=0){
return new Oi(this,t)}getChild(t,e=null,i=null){let s=Ra(this,t,e,i);return s.length?s[0]:null}getChildren(t,e=null,i=null){
return Ra(this,t,e,i)}resolve(t,e=0){return Li(this,t,e,!1)}resolveInner(t,e=0){return Li(this,t,e,!0)}matchContext(t){return wr(
this.parent,t)}enterUnfinishedNodesBefore(t){let e=this.childBefore(t),i=this;for(;e;){let s=e.lastChild;if(!s||s.to!=e.
to)break;s.type.isError&&s.from==s.to?(i=e,e=s.prevSibling):e=s}return i}get node(){return this}get next(){return this.parent}},
$t=class n extends Nn{constructor(t,e,i,s){super(),this._tree=t,this.from=e,this.index=i,this._parent=s}get type(){return this.
_tree.type}get name(){return this._tree.type.name}get to(){return this.from+this._tree.length}nextChild(t,e,i,s,r=0){for(let o=this;;){
for(let{children:l,positions:a}=o._tree,f=e>0?l.length:-1;t!=f;t+=e){let h=l[t],c=a[t]+o.from,u;if(!(!(r&Q.EnterBracketed&&
h instanceof X&&(u=Ae.get(h))&&!u.overlay&&u.bracketed&&i>=c&&i<=c+h.length)&&!Na(s,i,c,c+h.length))){if(h instanceof ae){
if(r&Q.ExcludeBuffers)continue;let d=h.findChild(0,h.buffer.length,e,i-c,s);if(d>-1)return new Ei(new xr(o,h,t,c),null,d)}else if(r&
Q.IncludeAnonymous||!h.type.isAnonymous||Cr(h)){let d;if(!(r&Q.IgnoreMounts)&&(d=Ae.get(h))&&!d.overlay)return new n(d.tree,
c,t,o);let p=new n(h,c,t,o);return r&Q.IncludeAnonymous||!p.type.isAnonymous?p:p.nextChild(e<0?h.children.length-1:0,e,i,
s,r)}}}if(r&Q.IncludeAnonymous||!o.type.isAnonymous||(o.index>=0?t=o.index+e:t=e<0?-1:o._parent._tree.children.length,o=
o._parent,!o))return null}}get firstChild(){return this.nextChild(0,1,0,4)}get lastChild(){return this.nextChild(this._tree.
children.length-1,-1,0,4)}childAfter(t){return this.nextChild(0,1,t,2)}childBefore(t){return this.nextChild(this._tree.children.
length-1,-1,t,-2)}prop(t){return this._tree.prop(t)}enter(t,e,i=0){let s;if(!(i&Q.IgnoreOverlays)&&(s=Ae.get(this._tree))&&
s.overlay){let r=t-this.from,o=i&Q.EnterBracketed&&s.bracketed;for(let{from:l,to:a}of s.overlay)if((e>0||o?l<=r:l<r)&&(e<
0||o?a>=r:a>r))return new n(s.tree,s.overlay[0].from+this.from,-1,this)}return this.nextChild(0,1,t,e,i)}nextSignificantParent(){
let t=this;for(;t.type.isAnonymous&&t._parent;)t=t._parent;return t}get parent(){return this._parent?this._parent.nextSignificantParent():
null}get nextSibling(){return this._parent&&this.index>=0?this._parent.nextChild(this.index+1,1,0,4):null}get prevSibling(){
return this._parent&&this.index>=0?this._parent.nextChild(this.index-1,-1,0,4):null}get tree(){return this._tree}toTree(){
return this._tree}toString(){return this._tree.toString()}};function Ra(n,t,e,i){let s=n.cursor(),r=[];if(!s.firstChild())
return r;if(e!=null){for(let o=!1;!o;)if(o=s.type.is(e),!s.nextSibling())return r}for(;;){if(i!=null&&s.type.is(i))return r;
if(s.type.is(t)&&r.push(s.node),!s.nextSibling())return i==null?r:[]}}function wr(n,t,e=t.length-1){for(let i=n;e>=0;i=i.
parent){if(!i)return!1;if(!i.type.isAnonymous){if(t[e]&&t[e]!=i.name)return!1;e--}}return!0}var xr=class{constructor(t,e,i,s){
this.parent=t,this.buffer=e,this.index=i,this.start=s}},Ei=class n extends Nn{get name(){return this.type.name}get from(){
return this.context.start+this.context.buffer.buffer[this.index+1]}get to(){return this.context.start+this.context.buffer.
buffer[this.index+2]}constructor(t,e,i){super(),this.context=t,this._parent=e,this.index=i,this.type=t.buffer.set.types[t.
buffer.buffer[i]]}child(t,e,i){let{buffer:s}=this.context,r=s.findChild(this.index+4,s.buffer[this.index+3],t,e-this.context.
start,i);return r<0?null:new n(this.context,this,r)}get firstChild(){return this.child(1,0,4)}get lastChild(){return this.
child(-1,0,4)}childAfter(t){return this.child(1,t,2)}childBefore(t){return this.child(-1,t,-2)}prop(t){return this.type.
prop(t)}enter(t,e,i=0){if(i&Q.ExcludeBuffers)return null;let{buffer:s}=this.context,r=s.findChild(this.index+4,s.buffer[this.
index+3],e>0?1:-1,t-this.context.start,e);return r<0?null:new n(this.context,this,r)}get parent(){return this._parent||this.
context.parent.nextSignificantParent()}externalSibling(t){return this._parent?null:this.context.parent.nextChild(this.context.
index+t,t,0,4)}get nextSibling(){let{buffer:t}=this.context,e=t.buffer[this.index+3];return e<(this._parent?t.buffer[this.
_parent.index+3]:t.buffer.length)?new n(this.context,this._parent,e):this.externalSibling(1)}get prevSibling(){let{buffer:t}=this.
context,e=this._parent?this._parent.index+4:0;return this.index==e?this.externalSibling(-1):new n(this.context,this._parent,
t.findChild(e,this.index,-1,0,4))}get tree(){return null}toTree(){let t=[],e=[],{buffer:i}=this.context,s=this.index+4,r=i.
buffer[this.index+3];if(r>s){let o=i.buffer[this.index+1];t.push(i.slice(s,r,o)),e.push(0)}return new X(this.type,t,e,this.
to-this.from)}toString(){return this.context.buffer.childString(this.index)}};function Ha(n){if(!n.length)return null;let t=0,
e=n[0];for(let r=1;r<n.length;r++){let o=n[r];(o.from>e.from||o.to<e.to)&&(e=o,t=r)}let i=e instanceof $t&&e.index<0?null:
e.parent,s=n.slice();return i?s[t]=i:s.splice(t,1),new Sr(s,e)}var Sr=class{constructor(t,e){this.heads=t,this.node=e}get next(){
return Ha(this.heads)}};function vu(n,t,e){let i=n.resolveInner(t,e),s=null;for(let r=i instanceof $t?i:i.context.parent;r;r=
r.parent)if(r.index<0){let o=r.parent;(s||(s=[i])).push(o.resolve(t,e)),r=o}else{let o=Ae.get(r.tree);if(o&&o.overlay&&o.
overlay[0].from<=t&&o.overlay[o.overlay.length-1].to>=t){let l=new $t(o.tree,o.overlay[0].from+r.from,-1,r);(s||(s=[i])).
push(Li(l,t,e,!1))}}return s?Ha(s):i}var Oi=class{get name(){return this.type.name}constructor(t,e=0){if(this.buffer=null,
this.stack=[],this.index=0,this.bufferNode=null,this.mode=e&~Q.EnterBracketed,t instanceof $t)this.yieldNode(t);else{this.
_tree=t.context.parent,this.buffer=t.context;for(let i=t._parent;i;i=i._parent)this.stack.unshift(i.index);this.bufferNode=
t,this.yieldBuf(t.index)}}yieldNode(t){return t?(this._tree=t,this.type=t.type,this.from=t.from,this.to=t.to,!0):!1}yieldBuf(t,e){
this.index=t;let{start:i,buffer:s}=this.buffer;return this.type=e||s.set.types[s.buffer[t]],this.from=i+s.buffer[t+1],this.
to=i+s.buffer[t+2],!0}yield(t){return t?t instanceof $t?(this.buffer=null,this.yieldNode(t)):(this.buffer=t.context,this.
yieldBuf(t.index,t.type)):!1}toString(){return this.buffer?this.buffer.buffer.childString(this.index):this._tree.toString()}enterChild(t,e,i){
if(!this.buffer)return this.yield(this._tree.nextChild(t<0?this._tree._tree.children.length-1:0,t,e,i,this.mode));let{buffer:s}=this.
buffer,r=s.findChild(this.index+4,s.buffer[this.index+3],t,e-this.buffer.start,i);return r<0?!1:(this.stack.push(this.index),
this.yieldBuf(r))}firstChild(){return this.enterChild(1,0,4)}lastChild(){return this.enterChild(-1,0,4)}childAfter(t){return this.
enterChild(1,t,2)}childBefore(t){return this.enterChild(-1,t,-2)}enter(t,e,i=this.mode){return this.buffer?i&Q.ExcludeBuffers?
!1:this.enterChild(1,t,e):this.yield(this._tree.enter(t,e,i))}parent(){if(!this.buffer)return this.yieldNode(this.mode&Q.
IncludeAnonymous?this._tree._parent:this._tree.parent);if(this.stack.length)return this.yieldBuf(this.stack.pop());let t=this.
mode&Q.IncludeAnonymous?this.buffer.parent:this.buffer.parent.nextSignificantParent();return this.buffer=null,this.yieldNode(
t)}sibling(t){if(!this.buffer)return this._tree._parent?this.yield(this._tree.index<0?null:this._tree._parent.nextChild(
this._tree.index+t,t,0,4,this.mode)):!1;let{buffer:e}=this.buffer,i=this.stack.length-1;if(t<0){let s=i<0?0:this.stack[i]+
4;if(this.index!=s)return this.yieldBuf(e.findChild(s,this.index,-1,0,4))}else{let s=e.buffer[this.index+3];if(s<(i<0?e.
buffer.length:e.buffer[this.stack[i]+3]))return this.yieldBuf(s)}return i<0?this.yield(this.buffer.parent.nextChild(this.
buffer.index+t,t,0,4,this.mode)):!1}nextSibling(){return this.sibling(1)}prevSibling(){return this.sibling(-1)}atLastNode(t){
let e,i,{buffer:s}=this;if(s){if(t>0){if(this.index<s.buffer.buffer.length)return!1}else for(let r=0;r<this.index;r++)if(s.
buffer.buffer[r+3]<this.index)return!1;({index:e,parent:i}=s)}else({index:e,_parent:i}=this._tree);for(;i;{index:e,_parent:i}=
i)if(e>-1)for(let r=e+t,o=t<0?-1:i._tree.children.length;r!=o;r+=t){let l=i._tree.children[r];if(this.mode&Q.IncludeAnonymous||
l instanceof ae||!l.type.isAnonymous||Cr(l))return!1}return!0}move(t,e){if(e&&this.enterChild(t,0,4))return!0;for(;;){if(this.
sibling(t))return!0;if(this.atLastNode(t)||!this.parent())return!1}}next(t=!0){return this.move(1,t)}prev(t=!0){return this.
move(-1,t)}moveTo(t,e=0){for(;(this.from==this.to||(e<1?this.from>=t:this.from>t)||(e>-1?this.to<=t:this.to<t))&&this.parent();)
;for(;this.enterChild(1,t,e););return this}get node(){if(!this.buffer)return this._tree;let t=this.bufferNode,e=null,i=0;
if(t&&t.context==this.buffer)t:for(let s=this.index,r=this.stack.length;r>=0;){for(let o=t;o;o=o._parent)if(o.index==s){
if(s==this.index)return o;e=o,i=r+1;break t}s=this.stack[--r]}for(let s=i;s<this.stack.length;s++)e=new Ei(this.buffer,e,
this.stack[s]);return this.bufferNode=new Ei(this.buffer,e,this.index)}get tree(){return this.buffer?null:this._tree._tree}iterate(t,e){
for(let i=0;;){let s=!1;if(this.type.isAnonymous||t(this)!==!1){if(this.firstChild()){i++;continue}this.type.isAnonymous||
(s=!0)}for(;;){if(s&&e&&e(this),s=this.type.isAnonymous,!i)return;if(this.nextSibling())break;this.parent(),i--,s=!0}}}matchContext(t){
if(!this.buffer)return wr(this.node.parent,t);let{buffer:e}=this.buffer,{types:i}=e.set;for(let s=t.length-1,r=this.stack.
length-1;s>=0;r--){if(r<0)return wr(this._tree,t,s);let o=i[e.buffer[this.stack[r]]];if(!o.isAnonymous){if(t[s]&&t[s]!=o.
name)return!1;s--}}return!0}};function Cr(n){return n.children.some(t=>t instanceof ae||!t.type.isAnonymous||Cr(t))}function Cu(n){
var t;let{buffer:e,nodeSet:i,maxBufferLength:s=1024,reused:r=[],minRepeatType:o=i.types.length}=n,l=Array.isArray(e)?new kr(
e,e.length):e,a=i.types,f=0,h=0;function c(k,b,m,x,v,P){let{id:A,start:O,end:H,size:F}=l,q=h,Z=f;if(F<0)if(l.next(),F==-1){
let Xt=r[A];m.push(Xt),x.push(O-k);return}else if(F==-3){f=A;return}else if(F==-4){h=A;return}else throw new RangeError(
`Unrecognized record size: ${F}`);let ht=a[A],wt,tt,j=O-k;if(H-O<=s&&(tt=y(l.pos-b,v))){let Xt=new Uint16Array(tt.size-tt.
skip),xt=l.pos-tt.size,Ht=Xt.length;for(;l.pos>xt;)Ht=w(tt.start,Xt,Ht);wt=new ae(Xt,H-tt.start,i),j=tt.start-k}else{let Xt=l.
pos-F;l.next();let xt=[],Ht=[],pe=A>=o?A:-1,Pe=0,Xi=H,os=q;for(;l.pos>Xt;)pe>=0&&l.id==pe&&l.size>=0?(l.end<=Xi-s&&(p(xt,
Ht,O,Pe,l.end,Xi,pe,os,Z),Pe=xt.length,Xi=l.end,os=h),l.next()):P>2500?u(O,Xt,xt,Ht):c(O,Xt,xt,Ht,pe,P+1);if(pe>=0&&Pe>0&&
Pe<xt.length&&p(xt,Ht,O,Pe,O,Xi,pe,os,Z),xt.reverse(),Ht.reverse(),pe>-1&&Pe>0){let So=d(ht,Z);wt=Ar(ht,xt,Ht,0,xt.length,
0,H-O,So,So)}else wt=g(ht,xt,Ht,H-O,q-H,Z)}m.push(wt),x.push(j)}function u(k,b,m,x){let v=[],P=0,A=-1;for(;l.pos>b;){let{
id:O,start:H,end:F,size:q}=l;if(q>4)l.next();else{if(A>-1&&H<A)break;A<0&&(A=F-s),v.push(O,H,F),P++,l.next()}}if(P){let O=new Uint16Array(
P*4),H=v[v.length-2];for(let F=v.length-3,q=0;F>=0;F-=3)O[q++]=v[F],O[q++]=v[F+1]-H,O[q++]=v[F+2]-H,O[q++]=q;m.push(new ae(
O,v[2]-H,i)),x.push(H-k)}}function d(k,b){return(m,x,v)=>{let P=0,A=m.length-1,O,H;if(A>=0&&(O=m[A])instanceof X){if(!A&&
O.type==k&&O.length==v)return O;(H=O.prop(N.lookAhead))&&(P=x[A]+O.length+H-v)}return g(k,m,x,v,P,b)}}function p(k,b,m,x,v,P,A,O,H){
let F=[],q=[];for(;k.length>x;)F.push(k.pop()),q.push(b.pop()+m-v);k.push(g(i.types[A],F,q,P-v,O-P,H)),b.push(v-m)}function g(k,b,m,x,v,P,A){
if(P){let O=[N.contextHash,P];A=A?[O].concat(A):[O]}if(v>25){let O=[N.lookAhead,v];A=A?[O].concat(A):[O]}return new X(k,
b,m,x,A)}function y(k,b){let m=l.fork(),x=0,v=0,P=0,A=m.end-s,O={size:0,start:0,skip:0};t:for(let H=m.pos-k;m.pos>H;){let F=m.
size;if(m.id==b&&F>=0){O.size=x,O.start=v,O.skip=P,P+=4,x+=4,m.next();continue}let q=m.pos-F;if(F<0||q<H||m.start<A)break;
let Z=m.id>=o?4:0,ht=m.start;for(m.next();m.pos>q;){if(m.size<0)if(m.size==-3||m.size==-4)Z+=4;else break t;else m.id>=o&&
(Z+=4);m.next()}v=ht,x+=F,P+=Z}return(b<0||x==k)&&(O.size=x,O.start=v,O.skip=P),O.size>4?O:void 0}function w(k,b,m){let{
id:x,start:v,end:P,size:A}=l;if(l.next(),A>=0&&x<o){let O=m;if(A>4){let H=l.pos-(A-4);for(;l.pos>H;)m=w(k,b,m)}b[--m]=O,
b[--m]=P-k,b[--m]=v-k,b[--m]=x}else A==-3?f=x:A==-4&&(h=x);return m}let M=[],L=[];for(;l.pos>0;)c(n.start||0,n.bufferStart||
0,M,L,-1,0);let B=(t=n.length)!==null&&t!==void 0?t:M.length?L[0]+M[0].length:0;return new X(a[n.topID],M.reverse(),L.reverse(),
B)}var Ia=new WeakMap;function In(n,t){if(!n.isAnonymous||t instanceof ae||t.type!=n)return 1;let e=Ia.get(t);if(e==null){
e=1;for(let i of t.children){if(i.type!=n||!(i instanceof X)){e=1;break}e+=In(n,i)}Ia.set(t,e)}return e}function Ar(n,t,e,i,s,r,o,l,a){
let f=0;for(let p=i;p<s;p++)f+=In(n,t[p]);let h=Math.ceil(f*1.5/8),c=[],u=[];function d(p,g,y,w,M){for(let L=y;L<w;){let B=L,
k=g[L],b=In(n,p[L]);for(L++;L<w;L++){let m=In(n,p[L]);if(b+m>=h)break;b+=m}if(L==B+1){if(b>h){let m=p[B];d(m.children,m.
positions,0,m.children.length,g[B]+M);continue}c.push(p[B])}else{let m=g[L-1]+p[L-1].length-k;c.push(Ar(n,p,g,B,L,k,m,null,
a))}u.push(k+M-r)}}return d(t,e,i,s,0),(l||a)(c,u,o)}var Me=class n{constructor(t,e,i,s,r=!1,o=!1){this.from=t,this.to=e,this.tree=i,this.offset=s,this.open=(r?1:0)|(o?2:0)}get openStart(){
return(this.open&1)>0}get openEnd(){return(this.open&2)>0}static addTree(t,e=[],i=!1){let s=[new n(0,t.length,t,0,!1,i)];
for(let r of e)r.to>t.length&&s.push(r);return s}static applyChanges(t,e,i=128){if(!e.length)return t;let s=[],r=1,o=t.length?
t[0]:null;for(let l=0,a=0,f=0;;l++){let h=l<e.length?e[l]:null,c=h?h.fromA:1e9;if(c-a>=i)for(;o&&o.from<c;){let u=o;if(a>=
u.from||c<=u.to||f){let d=Math.max(u.from,a)-f,p=Math.min(u.to,c)-f;u=d>=p?null:new n(d,p,u.tree,u.offset+f,l>0,!!h)}if(u&&
s.push(u),o.to>c)break;o=r<t.length?t[r++]:null}if(!h)break;a=h.toA,f=h.toA-h.toB}return s}},_e=class{startParse(t,e,i){
return typeof t=="string"&&(t=new vr(t)),i=i?i.length?i.map(s=>new Ti(s.from,s.to)):[new Ti(0,0)]:[new Ti(0,t.length)],this.
createParse(t,e||[],i)}parse(t,e,i){let s=this.startParse(t,e,i);for(;;){let r=s.advance();if(r)return r}}},vr=class{constructor(t){
this.string=t}get length(){return this.string.length}chunk(t){return this.string.slice(t)}get lineChunks(){return!1}read(t,e){
return this.string.slice(t,e)}};var em=new N({perNode:!0});var Au=0,yt=class n{constructor(t,e,i,s){this.name=t,this.set=e,this.base=i,this.modified=s,this.id=Au++}toString(){let{
name:t}=this;for(let e of this.modified)e.name&&(t=`${e.name}(${t})`);return t}static define(t,e){let i=typeof t=="strin\
g"?t:"?";if(t instanceof n&&(e=t),e?.base)throw new Error("Can not derive from a modified tag");let s=new n(i,[],null,[]);
if(s.set.push(s),e)for(let r of e.set)s.set.push(r);return s}static defineModifier(t){let e=new zn(t);return i=>i.modified.
indexOf(e)>-1?i:zn.get(i.base||i,i.modified.concat(e).sort((s,r)=>s.id-r.id))}},Mu=0,zn=class n{constructor(t){this.name=
t,this.instances=[],this.id=Mu++}static get(t,e){if(!e.length)return t;let i=e[0].instances.find(l=>l.base==t&&Du(e,l.modified));
if(i)return i;let s=[],r=new yt(t.name,s,t,e);for(let l of e)l.instances.push(r);let o=Tu(e);for(let l of t.set)if(!l.modified.
length)for(let a of o)s.push(n.get(l,a));return r}};function Du(n,t){return n.length==t.length&&n.every((e,i)=>e==t[i])}
function Tu(n){let t=[[]];for(let e=0;e<n.length;e++)for(let i=0,s=t.length;i<s;i++)t.push(t[i].concat(n[e]));return t.sort(
(e,i)=>i.length-e.length)}function Pi(n){let t=Object.create(null);for(let e in n){let i=n[e];Array.isArray(i)||(i=[i]);
for(let s of e.split(" "))if(s){let r=[],o=2,l=s;for(let c=0;;){if(l=="..."&&c>0&&c+3==s.length){o=1;break}let u=/^"(?:[^"\\]|\\.)*?"|[^\/!]+/.
exec(l);if(!u)throw new RangeError("Invalid path: "+s);if(r.push(u[0]=="*"?"":u[0][0]=='"'?JSON.parse(u[0]):u[0]),c+=u[0].
length,c==s.length)break;let d=s[c++];if(c==s.length&&d=="!"){o=0;break}if(d!="/")throw new RangeError("Invalid path: "+
s);l=s.slice(c)}let a=r.length-1,f=r[a];if(!f)throw new RangeError("Invalid path: "+s);let h=new Ge(i,o,a>0?r.slice(0,a):
null);t[f]=h.sort(t[f])}}return Lu.add(t)}var Lu=new N({combine(n,t){let e,i,s;for(;n||t;){if(!n||t&&n.depth<=t.depth?(s=
t,t=t.next):(s=n,n=n.next),e&&e.mode==s.mode&&!s.context&&!e.context)continue;let r=new Ge(s.tags,s.mode,s.context);e?e.
next=r:i=r,e=r}return i}}),Ge=class{constructor(t,e,i,s){this.tags=t,this.mode=e,this.context=i,this.next=s}get opaque(){
return this.mode==0}get inherit(){return this.mode==1}sort(t){return!t||t.depth<this.depth?(this.next=t,this):(t.next=this.
sort(t.next),t)}get depth(){return this.context?this.context.length:0}};Ge.empty=new Ge([],2,null);function Tr(n,t){let e=Object.
create(null);for(let r of n)if(!Array.isArray(r.tag))e[r.tag.id]=r.class;else for(let o of r.tag)e[o.id]=r.class;let{scope:i,
all:s=null}=t||{};return{style:r=>{let o=s;for(let l of r)for(let a of l.set){let f=e[a.id];if(f){o=o?o+" "+f:f;break}}return o},
scope:i}}var T=yt.define,Hn=T(),he=T(),Fa=T(he),Va=T(he),fe=T(),Fn=T(fe),Mr=T(fe),Gt=T(),De=T(Gt),Ut=T(),_t=T(),Dr=T(),Bi=T(Dr),Vn=T(),
S={comment:Hn,lineComment:T(Hn),blockComment:T(Hn),docComment:T(Hn),name:he,variableName:T(he),typeName:Fa,tagName:T(Fa),
propertyName:Va,attributeName:T(Va),className:T(he),labelName:T(he),namespace:T(he),macroName:T(he),literal:fe,string:Fn,
docString:T(Fn),character:T(Fn),attributeValue:T(Fn),number:Mr,integer:T(Mr),float:T(Mr),bool:T(fe),regexp:T(fe),escape:T(
fe),color:T(fe),url:T(fe),keyword:Ut,self:T(Ut),null:T(Ut),atom:T(Ut),unit:T(Ut),modifier:T(Ut),operatorKeyword:T(Ut),controlKeyword:T(
Ut),definitionKeyword:T(Ut),moduleKeyword:T(Ut),operator:_t,derefOperator:T(_t),arithmeticOperator:T(_t),logicOperator:T(
_t),bitwiseOperator:T(_t),compareOperator:T(_t),updateOperator:T(_t),definitionOperator:T(_t),typeOperator:T(_t),controlOperator:T(
_t),punctuation:Dr,separator:T(Dr),bracket:Bi,angleBracket:T(Bi),squareBracket:T(Bi),paren:T(Bi),brace:T(Bi),content:Gt,
heading:De,heading1:T(De),heading2:T(De),heading3:T(De),heading4:T(De),heading5:T(De),heading6:T(De),contentSeparator:T(
Gt),list:T(Gt),quote:T(Gt),emphasis:T(Gt),strong:T(Gt),link:T(Gt),monospace:T(Gt),strikethrough:T(Gt),inserted:T(),deleted:T(),
changed:T(),invalid:T(),meta:Vn,documentMeta:T(Vn),annotation:T(Vn),processingInstruction:T(Vn),definition:yt.defineModifier(
"definition"),constant:yt.defineModifier("constant"),function:yt.defineModifier("function"),standard:yt.defineModifier("\
standard"),local:yt.defineModifier("local"),special:yt.defineModifier("special")};for(let n in S){let t=S[n];t instanceof
yt&&(t.name=n)}var sm=Tr([{tag:S.link,class:"tok-link"},{tag:S.heading,class:"tok-heading"},{tag:S.emphasis,class:"tok-e\
mphasis"},{tag:S.strong,class:"tok-strong"},{tag:S.keyword,class:"tok-keyword"},{tag:S.atom,class:"tok-atom"},{tag:S.bool,
class:"tok-bool"},{tag:S.url,class:"tok-url"},{tag:S.labelName,class:"tok-labelName"},{tag:S.inserted,class:"tok-inserte\
d"},{tag:S.deleted,class:"tok-deleted"},{tag:S.literal,class:"tok-literal"},{tag:S.string,class:"tok-string"},{tag:S.number,
class:"tok-number"},{tag:[S.regexp,S.escape,S.special(S.string)],class:"tok-string2"},{tag:S.variableName,class:"tok-var\
iableName"},{tag:S.local(S.variableName),class:"tok-variableName tok-local"},{tag:S.definition(S.variableName),class:"to\
k-variableName tok-definition"},{tag:S.special(S.variableName),class:"tok-variableName2"},{tag:S.definition(S.propertyName),
class:"tok-propertyName tok-definition"},{tag:S.typeName,class:"tok-typeName"},{tag:S.namespace,class:"tok-namespace"},{
tag:S.className,class:"tok-className"},{tag:S.macroName,class:"tok-macroName"},{tag:S.propertyName,class:"tok-propertyNa\
me"},{tag:S.operator,class:"tok-operator"},{tag:S.comment,class:"tok-comment"},{tag:S.meta,class:"tok-meta"},{tag:S.invalid,
class:"tok-invalid"},{tag:S.punctuation,class:"tok-punctuation"}]);var Lr,Ii=new N;var Eu=new N,Dt=class{constructor(t,e,i=[],s=""){this.data=t,this.name=s,_.prototype.hasOwnProperty("tree")||Object.defineProperty(
_.prototype,"tree",{get(){return ee(this)}}),this.parser=e,this.extension=[Xe.of(this),_.languageData.of((r,o,l)=>{let a=za(
r,o,l),f=a.type.prop(Ii);if(!f)return[];let h=r.facet(f),c=a.type.prop(Eu);if(c){let u=a.resolve(o-a.from,l);for(let d of c)
if(d.test(u,r)){let p=r.facet(d.facet);return d.type=="replace"?p:p.concat(h)}}return h})].concat(i)}isActiveAt(t,e,i=-1){
return za(t,e,i).type.prop(Ii)==this.data}findRegions(t){let e=t.facet(Xe);if(e?.data==this.data)return[{from:0,to:t.doc.
length}];if(!e||!e.allowsNesting)return[];let i=[],s=(r,o)=>{if(r.prop(Ii)==this.data){i.push({from:o,to:o+r.length});return}
let l=r.prop(N.mounted);if(l){if(l.tree.prop(Ii)==this.data){if(l.overlay)for(let a of l.overlay)i.push({from:a.from+o,to:a.
to+o});else i.push({from:o,to:o+r.length});return}else if(l.overlay){let a=i.length;if(s(l.tree,l.overlay[0].from+o),i.length>
a)return}}for(let a=0;a<r.children.length;a++){let f=r.children[a];f instanceof X&&s(f,r.positions[a]+o)}};return s(ee(t),
0),i}get allowsNesting(){return!0}};Dt.setState=K.define();function za(n,t,e){let i=n.facet(Xe),s=ee(n).topNode;if(!i||i.
allowsNesting)for(let r=s;r;r=r.enter(t,e,Q.ExcludeBuffers|Q.EnterBracketed))r.type.isTop&&(s=r);return s}function ee(n){let t=n.field(Dt.state,!1);return t?t.tree:X.empty}var Br=class{constructor(t){this.doc=t,this.cursorPos=0,this.string="",this.cursor=t.iter()}get length(){return this.doc.
length}syncTo(t){return this.string=this.cursor.next(t-this.cursorPos).value,this.cursorPos=t+this.string.length,this.cursorPos-
this.string.length}chunk(t){return this.syncTo(t),this.string}get lineChunks(){return!0}read(t,e){let i=this.cursorPos-this.
string.length;return t<i||e>=this.cursorPos?this.doc.sliceString(t,e):this.string.slice(t-i,e-i)}},Ri=null,Pr=class n{constructor(t,e,i=[],s,r,o,l,a){
this.parser=t,this.state=e,this.fragments=i,this.tree=s,this.treeLen=r,this.viewport=o,this.skipped=l,this.scheduleOn=a,
this.parse=null,this.tempSkipped=[]}static create(t,e,i){return new n(t,e,[],X.empty,0,i,[],null)}startParse(){return this.
parser.startParse(new Br(this.state.doc),this.fragments)}work(t,e){return e!=null&&e>=this.state.doc.length&&(e=void 0),
this.tree!=X.empty&&this.isDone(e??this.state.doc.length)?(this.takeTree(),!0):this.withContext(()=>{var i;if(typeof t==
"number"){let s=Date.now()+t;t=()=>Date.now()>s}for(this.parse||(this.parse=this.startParse()),e!=null&&(this.parse.stoppedAt==
null||this.parse.stoppedAt>e)&&e<this.state.doc.length&&this.parse.stopAt(e);;){let s=this.parse.advance();if(s)if(this.
fragments=this.withoutTempSkipped(Me.addTree(s,this.fragments,this.parse.stoppedAt!=null)),this.treeLen=(i=this.parse.stoppedAt)!==
null&&i!==void 0?i:this.state.doc.length,this.tree=s,this.parse=null,this.treeLen<(e??this.state.doc.length))this.parse=
this.startParse();else return!0;if(t())return!1}})}takeTree(){let t,e;this.parse&&(t=this.parse.parsedPos)>=this.treeLen&&
((this.parse.stoppedAt==null||this.parse.stoppedAt>t)&&this.parse.stopAt(t),this.withContext(()=>{for(;!(e=this.parse.advance());)
;}),this.treeLen=t,this.tree=e,this.fragments=this.withoutTempSkipped(Me.addTree(this.tree,this.fragments,!0)),this.parse=
null)}withContext(t){let e=Ri;Ri=this;try{return t()}finally{Ri=e}}withoutTempSkipped(t){for(let e;e=this.tempSkipped.pop();)
t=Wa(t,e.from,e.to);return t}changes(t,e){let{fragments:i,tree:s,treeLen:r,viewport:o,skipped:l}=this;if(this.takeTree(),
!t.empty){let a=[];if(t.iterChangedRanges((f,h,c,u)=>a.push({fromA:f,toA:h,fromB:c,toB:u})),i=Me.applyChanges(i,a),s=X.empty,
r=0,o={from:t.mapPos(o.from,-1),to:t.mapPos(o.to,1)},this.skipped.length){l=[];for(let f of this.skipped){let h=t.mapPos(
f.from,1),c=t.mapPos(f.to,-1);h<c&&l.push({from:h,to:c})}}}return new n(this.parser,e,i,s,r,o,l,this.scheduleOn)}updateViewport(t){
if(this.viewport.from==t.from&&this.viewport.to==t.to)return!1;this.viewport=t;let e=this.skipped.length;for(let i=0;i<this.
skipped.length;i++){let{from:s,to:r}=this.skipped[i];s<t.to&&r>t.from&&(this.fragments=Wa(this.fragments,s,r),this.skipped.
splice(i--,1))}return this.skipped.length>=e?!1:(this.reset(),!0)}reset(){this.parse&&(this.takeTree(),this.parse=null)}skipUntilInView(t,e){
this.skipped.push({from:t,to:e})}static getSkippingParser(t){return new class extends _e{createParse(e,i,s){let r=s[0].from,
o=s[s.length-1].to;return{parsedPos:r,advance(){let a=Ri;if(a){for(let f of s)a.tempSkipped.push(f);t&&(a.scheduleOn=a.scheduleOn?
Promise.all([a.scheduleOn,t]):t)}return this.parsedPos=o,new X(nt.none,[],[],o-r)},stoppedAt:null,stopAt(){}}}}}isDone(t){
t=Math.min(t,this.state.doc.length);let e=this.fragments;return this.treeLen>=t&&e.length&&e[0].from==0&&e[0].to>=t}static get(){
return Ri}};function Wa(n,t,e){return Me.applyChanges(n,[{fromA:t,toA:e,fromB:t,toB:e}])}var Ni=class n{constructor(t){this.
context=t,this.tree=t.tree}apply(t){if(!t.docChanged&&this.tree==this.context.tree)return this;let e=this.context.changes(
t.changes,t.state),i=this.context.treeLen==t.startState.doc.length?void 0:Math.max(t.changes.mapPos(this.context.treeLen),
e.viewport.to);return e.work(20,i)||e.takeTree(),new n(e)}static init(t){let e=Math.min(3e3,t.doc.length),i=Pr.create(t.
facet(Xe).parser,t,{from:0,to:e});return i.work(20,e)||i.takeTree(),new n(i)}};Dt.state=rt.define({create:Ni.init,update(n,t){
for(let e of t.effects)if(e.is(Dt.setState))return e.value;return t.startState.facet(Xe)!=t.state.facet(Xe)?Ni.init(t.state):
n.apply(t)}});var $a=n=>{let t=setTimeout(()=>n(),500);return()=>clearTimeout(t)};typeof requestIdleCallback<"u"&&($a=n=>{
let t=-1,e=setTimeout(()=>{t=requestIdleCallback(n,{timeout:400})},100);return()=>t<0?clearTimeout(e):cancelIdleCallback(
t)});var Er=typeof navigator<"u"&&(!((Lr=navigator.scheduling)===null||Lr===void 0)&&Lr.isInputPending)?()=>navigator.scheduling.
isInputPending():null,Ou=Kt.fromClass(class{constructor(t){this.view=t,this.working=null,this.workScheduled=0,this.chunkEnd=
-1,this.chunkBudget=-1,this.work=this.work.bind(this),this.scheduleWork()}update(t){let e=this.view.state.field(Dt.state).
context;(e.updateViewport(t.view.viewport)||this.view.viewport.to>e.treeLen)&&this.scheduleWork(),(t.docChanged||t.selectionSet)&&
(this.view.hasFocus&&(this.chunkBudget+=50),this.scheduleWork()),this.checkAsyncSchedule(e)}scheduleWork(){if(this.working)
return;let{state:t}=this.view,e=t.field(Dt.state);(e.tree!=e.context.tree||!e.context.isDone(t.doc.length))&&(this.working=
$a(this.work))}work(t){this.working=null;let e=Date.now();if(this.chunkEnd<e&&(this.chunkEnd<0||this.view.hasFocus)&&(this.
chunkEnd=e+3e4,this.chunkBudget=3e3),this.chunkBudget<=0)return;let{state:i,viewport:{to:s}}=this.view,r=i.field(Dt.state);
if(r.tree==r.context.tree&&r.context.isDone(s+1e5))return;let o=Date.now()+Math.min(this.chunkBudget,100,t&&!Er?Math.max(
25,t.timeRemaining()-5):1e9),l=r.context.treeLen<s&&i.doc.length>s+1e3,a=r.context.work(()=>Er&&Er()||Date.now()>o,s+(l?
0:1e5));this.chunkBudget-=Date.now()-e,(a||this.chunkBudget<=0)&&(r.context.takeTree(),this.view.dispatch({effects:Dt.setState.
of(new Ni(r.context))})),this.chunkBudget>0&&!(a&&!l)&&this.scheduleWork(),this.checkAsyncSchedule(r.context)}checkAsyncSchedule(t){
t.scheduleOn&&(this.workScheduled++,t.scheduleOn.then(()=>this.scheduleWork()).catch(e=>Bt(this.view.state,e)).then(()=>this.
workScheduled--),t.scheduleOn=null)}destroy(){this.working&&this.working()}isWorking(){return!!(this.working||this.workScheduled>
0)}},{eventHandlers:{focus(){this.scheduleWork()}}}),Xe=I.define({combine(n){return n.length?n[0]:null},enables:n=>[Dt.state,
Ou,R.contentAttributes.compute([n],t=>{let e=t.facet(n);return e&&e.name?{"data-language":e.name}:{}})]});var Bu=I.define(),Wn=I.define({combine:n=>{if(!n.length)return"  ";let t=n[0];if(!t||/\S/.test(t)||Array.from(t).some(e=>e!=
t[0]))throw new Error("Invalid indent unit: "+JSON.stringify(n[0]));return t}});function Hi(n){let t=n.facet(Wn);return t.
charCodeAt(0)==9?n.tabSize*t.length:t.length}function Fi(n,t){let e="",i=n.tabSize,s=n.facet(Wn)[0];if(s=="	"){for(;t>=i;)
e+="	",t-=i;s=" "}for(let r=0;r<t;r++)e+=s;return e}function Fr(n,t){n instanceof _&&(n=new Te(n));for(let i of n.state.
facet(Bu)){let s=i(n,t);if(s!==void 0)return s}let e=ee(n.state);return e.length>=t?Ru(n,e,t):null}var Te=class{constructor(t,e={}){this.state=t,this.options=e,this.unit=Hi(t)}lineAt(t,e=1){let i=this.state.doc.lineAt(t),
{simulateBreak:s,simulateDoubleBreak:r}=this.options;return s!=null&&s>=i.from&&s<=i.to?r&&s==t?{text:"",from:t}:(e<0?s<
t:s<=t)?{text:i.text.slice(s-i.from),from:s}:{text:i.text.slice(0,s-i.from),from:i.from}:i}textAfterPos(t,e=1){if(this.options.
simulateDoubleBreak&&t==this.options.simulateBreak)return"";let{text:i,from:s}=this.lineAt(t,e);return i.slice(t-s,Math.
min(i.length,t+100-s))}column(t,e=1){let{text:i,from:s}=this.lineAt(t,e),r=this.countColumn(i,t-s),o=this.options.overrideIndentation?
this.options.overrideIndentation(s):-1;return o>-1&&(r+=o-this.countColumn(i,i.search(/\S|$/))),r}countColumn(t,e=t.length){
return ke(t,this.state.tabSize,e)}lineIndent(t,e=1){let{text:i,from:s}=this.lineAt(t,e),r=this.options.overrideIndentation;
if(r){let o=r(s);if(o>-1)return o}return this.countColumn(i,i.search(/\S|$/))}get simulatedBreak(){return this.options.simulateBreak||
null}},Pu=new N;function Ru(n,t,e){let i=t.resolveStack(e),s=t.resolveInner(e,-1).resolve(e,0).enterUnfinishedNodesBefore(
e);if(s!=i.node){let r=[];for(let o=s;o&&!(o.from<i.node.from||o.to>i.node.to||o.from==i.node.from&&o.type==i.node.type);o=
o.parent)r.push(o);for(let o=r.length-1;o>=0;o--)i={node:r[o],next:i}}return Ua(i,n,e)}function Ua(n,t,e){for(let i=n;i;i=
i.next){let s=Nu(i.node);if(s)return s(Rr.create(t,e,i))}return 0}function Iu(n){return n.pos==n.options.simulateBreak&&
n.options.simulateDoubleBreak}function Nu(n){let t=n.type.prop(Pu);if(t)return t;let e=n.firstChild,i;if(e&&(i=e.type.prop(
N.closedBy))){let s=n.lastChild,r=s&&i.indexOf(s.name)>-1;return o=>zu(o,!0,1,void 0,r&&!Iu(o)?s.from:void 0)}return n.parent==
null?Hu:null}function Hu(){return 0}var Rr=class n extends Te{constructor(t,e,i){super(t.state,t.options),this.base=t,this.
pos=e,this.context=i}get node(){return this.context.node}static create(t,e,i){return new n(t,e,i)}get textAfter(){return this.
textAfterPos(this.pos)}get baseIndent(){return this.baseIndentFor(this.node)}baseIndentFor(t){let e=this.state.doc.lineAt(
t.from);for(;;){let i=t.resolve(e.from);for(;i.parent&&i.parent.from==i.from;)i=i.parent;if(Fu(i,t))break;e=this.state.doc.
lineAt(i.from)}return this.lineIndent(e.from)}continue(){return Ua(this.context.next,this.base,this.pos)}};function Fu(n,t){
for(let e=t;e;e=e.parent)if(n==e)return!0;return!1}function Vu(n){let t=n.node,e=t.childAfter(t.from),i=t.lastChild;if(!e)
return null;let s=n.options.simulateBreak,r=n.state.doc.lineAt(e.from),o=s==null||s<=r.from?r.to:Math.min(r.to,s);for(let l=e.
to;;){let a=t.childAfter(l);if(!a||a==i)return null;if(!a.type.isSkipped){if(a.from>=o)return null;let f=/^ */.exec(r.text.
slice(e.to-r.from))[0].length;return{from:e.from,to:e.to+f}}l=a.to}}function zu(n,t,e,i,s){let r=n.textAfter,o=r.match(/^\s*/)[0].length,l=i&&r.slice(o,o+i.length)==i||s==n.pos+o,a=t?Vu(n):
null;return a?l?n.column(a.from):n.column(a.to):n.baseIndent+(l?0:n.unit*e)}var Ir=class n{constructor(t,e){this.specs=t;let i;function s(l){let a=vt.newName();return(i||(i=Object.create(null)))["\
."+a]=l,a}let r=typeof e.all=="string"?e.all:e.all?s(e.all):void 0,o=e.scope;this.scope=o instanceof Dt?l=>l.prop(Ii)==o.
data:o?l=>l==o:void 0,this.style=Tr(t.map(l=>({tag:l.tag,class:l.class||s(Object.assign({},l,{tag:null}))})),{all:r}).style,
this.module=i?new vt(i):null,this.themeType=e.themeType}static define(t,e){return new n(t,e||{})}};var pm=Ir.define([{tag:S.meta,color:"#404740"},{tag:S.link,textDecoration:"underline"},{tag:S.heading,textDecoration:"un\
derline",fontWeight:"bold"},{tag:S.emphasis,fontStyle:"italic"},{tag:S.strong,fontWeight:"bold"},{tag:S.strikethrough,textDecoration:"\
line-through"},{tag:S.keyword,color:"#708"},{tag:[S.atom,S.bool,S.url,S.contentSeparator,S.labelName],color:"#219"},{tag:[
S.literal,S.inserted],color:"#164"},{tag:[S.string,S.deleted],color:"#a11"},{tag:[S.regexp,S.escape,S.special(S.string)],
color:"#e40"},{tag:S.definition(S.variableName),color:"#00f"},{tag:S.local(S.variableName),color:"#30a"},{tag:[S.typeName,
S.namespace],color:"#085"},{tag:S.className,color:"#167"},{tag:[S.special(S.variableName),S.macroName],color:"#256"},{tag:S.
definition(S.propertyName),color:"#00c"},{tag:S.comment,color:"#940"},{tag:S.invalid,color:"#f00"}]);var Wu=1e4,qu="()[]{}";var ju=new N;function Nr(n,t,e){let i=n.prop(t<0?N.openedBy:N.closedBy);if(i)return i;if(n.name.length==1){let s=e.indexOf(
n.name);if(s>-1&&s%2==(t<0?1:0))return[e[s+t]]}return null}function Hr(n){let t=n.type.prop(ju);return t?t(n.node):n}function Le(n,t,e,i={}){
let s=i.maxScanDistance||Wu,r=i.brackets||qu,o=ee(n),l=o.resolveInner(t,e);for(let a=l;a;a=a.parent){let f=Nr(a.type,e,r);
if(f&&a.from<a.to){let h=Hr(a);if(h&&(e>0?t>=h.from&&t<h.to:t>h.from&&t<=h.to))return Ku(n,t,e,a,h,f,r)}}return $u(n,t,e,
o,l.type,s,r)}function Ku(n,t,e,i,s,r,o){let l=i.parent,a={from:s.from,to:s.to},f=0,h=l?.cursor();if(h&&(e<0?h.childBefore(
i.from):h.childAfter(i.to)))do if(e<0?h.to<=i.from:h.from>=i.to){if(f==0&&r.indexOf(h.type.name)>-1&&h.from<h.to){let c=Hr(
h);return{start:a,end:c?{from:c.from,to:c.to}:void 0,matched:!0}}else if(Nr(h.type,e,o))f++;else if(Nr(h.type,-e,o)){if(f==
0){let c=Hr(h);return{start:a,end:c&&c.from<c.to?{from:c.from,to:c.to}:void 0,matched:!1}}f--}}while(e<0?h.prevSibling():
h.nextSibling());return{start:a,matched:!1}}function $u(n,t,e,i,s,r,o){if(e<0?!t:t==n.doc.length)return null;let l=e<0?n.
sliceDoc(t-1,t):n.sliceDoc(t,t+1),a=o.indexOf(l);if(a<0||a%2==0!=e>0)return null;let f={from:e<0?t-1:t,to:e>0?t+1:t},h=n.
doc.iterRange(t,e>0?n.doc.length:0),c=0;for(let u=0;!h.next().done&&u<=r;){let d=h.value;e<0&&(u+=d.length);let p=t+u*e;
for(let g=e>0?0:d.length-1,y=e>0?d.length:-1;g!=y;g+=e){let w=o.indexOf(d[g]);if(!(w<0||i.resolveInner(p+g,1).type!=s))if(w%
2==0==e>0)c++;else{if(c==1)return{start:f,end:{from:p+g,to:p+g+1},matched:w>>1==a>>1};c--}}e>0&&(u+=d.length)}return h.done?
{start:f,matched:!1}:null}var Uu=Object.create(null),qa=[nt.none];var ja=[],Ka=Object.create(null),_u=Object.create(null);for(let[n,t]of[["variable","variableName"],["variable-2","variab\
leName.special"],["string-2","string.special"],["def","variableName.definition"],["tag","tagName"],["attribute","attribu\
teName"],["type","typeName"],["builtin","variableName.standard"],["qualifier","modifier"],["error","invalid"],["header",
"heading"],["property","propertyName"]])_u[n]=Gu(Uu,t);function Or(n,t){ja.indexOf(n)>-1||(ja.push(n),console.warn(t))}function Gu(n,t){let e=[];for(let l of t.split(" ")){let a=[];
for(let f of l.split(".")){let h=n[f]||S[f];h?typeof h=="function"?a.length?a=a.map(h):Or(f,`Modifier ${f} used at start\
 of tag`):a.length?Or(f,`Tag ${f} used as modifier`):a=Array.isArray(h)?h:[h]:Or(f,`Unknown highlighting tag ${f}`)}for(let f of a)
e.push(f)}if(!e.length)return 0;let i=t.replace(/ /g,"_"),s=i+" "+e.map(l=>l.id),r=Ka[s];if(r)return r.id;let o=Ka[s]=nt.
define({id:qa.length,name:i,props:[Pi({[i]:e})]});return qa.push(o),o.id}var mm={rtl:V.mark({class:"cm-iso",inclusive:!0,attributes:{dir:"rtl"},bidiIsolate:J.RTL}),ltr:V.mark({class:"cm-iso",inclusive:!0,
attributes:{dir:"ltr"},bidiIsolate:J.LTR}),auto:V.mark({class:"cm-iso",inclusive:!0,attributes:{dir:"auto"},bidiIsolate:null})};var Xu=n=>{let{state:t}=n,e=t.doc.lineAt(t.selection.main.from),i=Kr(n.state,e.from);return i.line?Yu(n):i.block?Qu(n):!1};
function jr(n,t){return({state:e,dispatch:i})=>{if(e.readOnly)return!1;let s=n(t,e);return s?(i(e.update(s)),!0):!1}}var Yu=jr(
ed,0);var Ju=jr(eh,0);var Qu=jr((n,t)=>eh(n,t,td(t)),0);function Kr(n,t){let e=n.languageDataAt("commentTokens",t,1);return e.length?e[0]:{}}var Vi=50;
function Zu(n,{open:t,close:e},i,s){let r=n.sliceDoc(i-Vi,i),o=n.sliceDoc(s,s+Vi),l=/\s*$/.exec(r)[0].length,a=/^\s*/.exec(
o)[0].length,f=r.length-l;if(r.slice(f-t.length,f)==t&&o.slice(a,a+e.length)==e)return{open:{pos:i-l,margin:l&&1},close:{
pos:s+a,margin:a&&1}};let h,c;s-i<=2*Vi?h=c=n.sliceDoc(i,s):(h=n.sliceDoc(i,i+Vi),c=n.sliceDoc(s-Vi,s));let u=/^\s*/.exec(
h)[0].length,d=/\s*$/.exec(c)[0].length,p=c.length-d-e.length;return h.slice(u,u+t.length)==t&&c.slice(p,p+e.length)==e?
{open:{pos:i+u+t.length,margin:/\s/.test(h.charAt(u+t.length))?1:0},close:{pos:s-d-e.length,margin:/\s/.test(c.charAt(p-
1))?1:0}}:null}function td(n){let t=[];for(let e of n.selection.ranges){let i=n.doc.lineAt(e.from),s=e.to<=i.to?i:n.doc.
lineAt(e.to);s.from>i.from&&s.from==e.to&&(s=e.to==i.to+1?i:n.doc.lineAt(e.to-1));let r=t.length-1;r>=0&&t[r].to>i.from?
t[r].to=s.to:t.push({from:i.from+/^\s*/.exec(i.text)[0].length,to:s.to})}return t}function eh(n,t,e=t.selection.ranges){
let i=e.map(r=>Kr(t,r.from).block);if(!i.every(r=>r))return null;let s=e.map((r,o)=>Zu(t,i[o],r.from,r.to));if(n!=2&&!s.
every(r=>r))return{changes:t.changes(e.map((r,o)=>s[o]?[]:[{from:r.from,insert:i[o].open+" "},{from:r.to,insert:" "+i[o].
close}]))};if(n!=1&&s.some(r=>r)){let r=[];for(let o=0,l;o<s.length;o++)if(l=s[o]){let a=i[o],{open:f,close:h}=l;r.push(
{from:f.pos-a.open.length,to:f.pos+f.margin},{from:h.pos-h.margin,to:h.pos+a.close.length})}return{changes:r}}return null}
function ed(n,t,e=t.selection.ranges){let i=[],s=-1;for(let{from:r,to:o}of e){let l=i.length,a=1e9,f=Kr(t,r).line;if(f){
for(let h=r;h<=o;){let c=t.doc.lineAt(h);if(c.from>s&&(r==o||o>c.from)){s=c.from;let u=/^\s*/.exec(c.text)[0].length,d=u==
c.length,p=c.text.slice(u,u+f.length)==f?u:-1;u<c.text.length&&u<a&&(a=u),i.push({line:c,comment:p,token:f,indent:u,empty:d,
single:!1})}h=c.to+1}if(a<1e9)for(let h=l;h<i.length;h++)i[h].indent<i[h].line.text.length&&(i[h].indent=a);i.length==l+
1&&(i[l].single=!0)}}if(n!=2&&i.some(r=>r.comment<0&&(!r.empty||r.single))){let r=[];for(let{line:l,token:a,indent:f,empty:h,
single:c}of i)(c||!h)&&r.push({from:l.from+f,insert:a+" "});let o=t.changes(r);return{changes:o,selection:t.selection.map(
o,1)}}else if(n!=1&&i.some(r=>r.comment>=0)){let r=[];for(let{line:o,comment:l,token:a}of i)if(l>=0){let f=o.from+l,h=f+
a.length;o.text[h-o.from]==" "&&h++,r.push({from:f,to:h})}return{changes:r}}return null}var zr=St.define(),Kn=St.define(),
id=I.define(),ih=I.define({combine(n){return ai(n,{minDepth:100,newGroupDelay:500,joinToEvent:(t,e)=>e},{minDepth:Math.max,
newGroupDelay:Math.min,joinToEvent:(t,e)=>(i,s)=>t(i,s)||e(i,s)})}}),nh=rt.define({create(){return Ee.empty},update(n,t){
let e=t.state.facet(ih),i=t.annotation(zr);if(i){let a=Rt.fromTransaction(t,i.selection),f=i.side,h=f==0?n.undone:n.done;
return a?h=jn(h,h.length,e.minDepth,a):h=oh(h,t.startState.selection),new Ee(f==0?i.rest:h,f==0?h:i.rest)}let s=t.annotation(
Kn);if((s=="full"||s=="before")&&(n=n.isolate()),t.annotation(Y.addToHistory)===!1)return t.changes.empty?n:n.addMapping(
t.changes.desc);let r=Rt.fromTransaction(t),o=t.annotation(Y.time),l=t.annotation(Y.userEvent);return r?n=n.addChanges(r,
o,l,e,t):t.selection&&(n=n.addSelection(t.startState.selection,o,l,e.newGroupDelay)),(s=="full"||s=="after")&&(n=n.isolate()),
n},toJSON(n){return{done:n.done.map(t=>t.toJSON()),undone:n.undone.map(t=>t.toJSON())}},fromJSON(n){return new Ee(n.done.
map(Rt.fromJSON),n.undone.map(Rt.fromJSON))}});function sh(n={}){return[nh,ih.of(n),R.domEventHandlers({beforeinput(t,e){
let i=t.inputType=="historyUndo"?Un:t.inputType=="historyRedo"?zi:null;return i?(t.preventDefault(),i(e)):!1}})]}function $n(n,t){return function({state:e,dispatch:i}){if(!t&&e.readOnly)return!1;let s=e.field(nh,!1);if(!s)return!1;let r=s.
pop(n,e,t);return r?(i(r),!0):!1}}var Un=$n(0,!1),zi=$n(1,!1),nd=$n(0,!0),sd=$n(1,!0);var Rt=class n{constructor(t,e,i,s,r){this.changes=t,this.effects=e,this.mapped=i,this.startSelection=s,this.selectionsAfter=
r}setSelAfter(t){return new n(this.changes,this.effects,this.mapped,this.startSelection,t)}toJSON(){var t,e,i;return{changes:(t=
this.changes)===null||t===void 0?void 0:t.toJSON(),mapped:(e=this.mapped)===null||e===void 0?void 0:e.toJSON(),startSelection:(i=
this.startSelection)===null||i===void 0?void 0:i.toJSON(),selectionsAfter:this.selectionsAfter.map(s=>s.toJSON())}}static fromJSON(t){
return new n(t.changes&&ft.fromJSON(t.changes),[],t.mapped&&Yt.fromJSON(t.mapped),t.startSelection&&C.fromJSON(t.startSelection),
t.selectionsAfter.map(C.fromJSON))}static fromTransaction(t,e){let i=Tt;for(let s of t.startState.facet(id)){let r=s(t);
r.length&&(i=i.concat(r))}return!i.length&&t.changes.empty?null:new n(t.changes.invert(t.startState.doc),i,void 0,e||t.startState.
selection,Tt)}static selection(t){return new n(void 0,Tt,void 0,void 0,t)}};function jn(n,t,e,i){let s=t+1>e+20?t-e-1:0,
r=n.slice(s,t);return r.push(i),r}function rd(n,t){let e=[],i=!1;return n.iterChangedRanges((s,r)=>e.push(s,r)),t.iterChangedRanges(
(s,r,o,l)=>{for(let a=0;a<e.length;){let f=e[a++],h=e[a++];l>=f&&o<=h&&(i=!0)}}),i}function od(n,t){return n.ranges.length==
t.ranges.length&&n.ranges.filter((e,i)=>e.empty!=t.ranges[i].empty).length===0}function rh(n,t){return n.length?t.length?
n.concat(t):n:t}var Tt=[],ld=200;function oh(n,t){if(n.length){let e=n[n.length-1],i=e.selectionsAfter.slice(Math.max(0,
e.selectionsAfter.length-ld));return i.length&&i[i.length-1].eq(t)?n:(i.push(t),jn(n,n.length-1,1e9,e.setSelAfter(i)))}else
return[Rt.selection([t])]}function ad(n){let t=n[n.length-1],e=n.slice();return e[n.length-1]=t.setSelAfter(t.selectionsAfter.
slice(0,t.selectionsAfter.length-1)),e}function Vr(n,t){if(!n.length)return n;let e=n.length,i=Tt;for(;e;){let s=hd(n[e-
1],t,i);if(s.changes&&!s.changes.empty||s.effects.length){let r=n.slice(0,e);return r[e-1]=s,r}else t=s.mapped,e--,i=s.selectionsAfter}
return i.length?[Rt.selection(i)]:Tt}function hd(n,t,e){let i=rh(n.selectionsAfter.length?n.selectionsAfter.map(l=>l.map(
t)):Tt,e);if(!n.changes)return Rt.selection(i);let s=n.changes.map(t),r=t.mapDesc(n.changes,!0),o=n.mapped?n.mapped.composeDesc(
r):r;return new Rt(s,K.mapEffects(n.effects,t),o,n.startSelection.map(r),i)}var fd=/^(input\.type|delete)($|\.)/,Ee=class n{constructor(t,e,i=0,s=void 0){
this.done=t,this.undone=e,this.prevTime=i,this.prevUserEvent=s}isolate(){return this.prevTime?new n(this.done,this.undone):
this}addChanges(t,e,i,s,r){let o=this.done,l=o[o.length-1];return l&&l.changes&&!l.changes.empty&&t.changes&&(!i||fd.test(
i))&&(!l.selectionsAfter.length&&e-this.prevTime<s.newGroupDelay&&s.joinToEvent(r,rd(l.changes,t.changes))||i=="input.ty\
pe.compose")?o=jn(o,o.length-1,s.minDepth,new Rt(t.changes.compose(l.changes),rh(K.mapEffects(t.effects,l.changes),l.effects),
l.mapped,l.startSelection,Tt)):o=jn(o,o.length,s.minDepth,t),new n(o,Tt,e,i)}addSelection(t,e,i,s){let r=this.done.length?
this.done[this.done.length-1].selectionsAfter:Tt;return r.length>0&&e-this.prevTime<s&&i==this.prevUserEvent&&i&&/^select($|\.)/.
test(i)&&od(r[r.length-1],t)?this:new n(oh(this.done,t),this.undone,e,i)}addMapping(t){return new n(Vr(this.done,t),Vr(this.
undone,t),this.prevTime,this.prevUserEvent)}pop(t,e,i){let s=t==0?this.done:this.undone;if(s.length==0)return null;let r=s[s.
length-1],o=r.selectionsAfter[0]||e.selection;if(i&&r.selectionsAfter.length)return e.update({selection:r.selectionsAfter[r.
selectionsAfter.length-1],annotations:zr.of({side:t,rest:ad(s),selection:o}),userEvent:t==0?"select.undo":"select.redo",
scrollIntoView:!0});if(r.changes){let l=s.length==1?Tt:s.slice(0,s.length-1);return r.mapped&&(l=Vr(l,r.mapped)),e.update(
{changes:r.changes,selection:r.startSelection,effects:r.effects,annotations:zr.of({side:t,rest:l,selection:o}),filter:!1,
userEvent:t==0?"undo":"redo",scrollIntoView:!0})}else return null}};Ee.empty=new Ee(Tt,Tt);var lh=[{key:"Mod-z",run:Un,preventDefault:!0},
{key:"Mod-y",mac:"Mod-Shift-z",run:zi,preventDefault:!0},{linux:"Ctrl-Shift-z",run:zi,preventDefault:!0},{key:"Mod-u",run:nd,
preventDefault:!0},{key:"Alt-u",mac:"Mod-Shift-u",run:sd,preventDefault:!0}];function Ye(n,t){return C.create(n.ranges.map(
t),n.mainIndex)}function It(n,t){return n.update({selection:t,scrollIntoView:!0,userEvent:"select"})}function Nt({state:n,
dispatch:t},e){let i=Ye(n.selection,e);return i.eq(n.selection,!0)?!1:(t(It(n,i)),!0)}function _n(n,t){return C.cursor(t?
n.to:n.from)}function ah(n,t){return Nt(n,e=>e.empty?n.moveByChar(e,t):_n(e,t))}function at(n){return n.textDirectionAt(
n.state.selection.main.head)==J.LTR}var hh=n=>ah(n,!at(n)),fh=n=>ah(n,at(n));function ch(n,t){return Nt(n,e=>e.empty?n.moveByGroup(e,t):_n(e,t))}var cd=n=>ch(n,!at(n)),ud=n=>ch(n,at(n));var Sm=typeof Intl<"u"&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null;function dd(n,t,e){if(t.type.prop(e))return!0;let i=t.to-t.from;return i&&(i>2||/[^\s,.;:]/.test(n.sliceDoc(t.from,t.to)))||
t.firstChild}function Gn(n,t,e){let i=ee(n).resolveInner(t.head),s=e?N.closedBy:N.openedBy;for(let a=t.head;;){let f=e?i.
childAfter(a):i.childBefore(a);if(!f)break;dd(n,f,s)?i=f:a=e?f.to:f.from}let r=i.type.prop(s),o,l;return r&&(o=e?Le(n,i.
from,1):Le(n,i.to,-1))&&o.matched?l=e?o.end.to:o.end.from:l=e?i.to:i.from,C.cursor(l,e?-1:1)}var pd=n=>Nt(n,t=>Gn(n.state,
t,!at(n))),md=n=>Nt(n,t=>Gn(n.state,t,at(n)));function uh(n,t){return Nt(n,e=>{if(!e.empty)return _n(e,t);let i=n.moveVertically(
e,t);return i.head!=e.head?i:n.moveToLineBoundary(e,t)})}var dh=n=>uh(n,!1),ph=n=>uh(n,!0);function mh(n){let t=n.scrollDOM.
clientHeight<n.scrollDOM.scrollHeight-2,e=0,i=0,s;if(t){for(let r of n.state.facet(R.scrollMargins)){let o=r(n);o?.top&&
(e=Math.max(o?.top,e)),o?.bottom&&(i=Math.max(o?.bottom,i))}s=n.scrollDOM.clientHeight-e-i}else s=(n.dom.ownerDocument.defaultView||
window).innerHeight;return{marginTop:e,marginBottom:i,selfScroll:t,height:Math.max(n.defaultLineHeight,s-5)}}function gh(n,t){
let e=mh(n),{state:i}=n,s=Ye(i.selection,o=>o.empty?n.moveVertically(o,t,e.height):_n(o,t));if(s.eq(i.selection))return!1;
let r;if(e.selfScroll){let o=n.coordsAtPos(i.selection.main.head),l=n.scrollDOM.getBoundingClientRect(),a=l.top+e.marginTop,
f=l.bottom-e.marginBottom;o&&o.top>a&&o.bottom<f&&(r=R.scrollIntoView(s.main.head,{y:"start",yMargin:o.top-a}))}return n.
dispatch(It(i,s),{effects:r}),!0}var _a=n=>gh(n,!1),Wr=n=>gh(n,!0);function ce(n,t,e){let i=n.lineBlockAt(t.head),s=n.moveToLineBoundary(
t,e);if(s.head==t.head&&s.head!=(e?i.to:i.from)&&(s=n.moveToLineBoundary(t,e,!1)),!e&&s.head==i.from&&i.length){let r=/^\s*/.
exec(n.state.sliceDoc(i.from,Math.min(i.from+100,i.to)))[0].length;r&&t.head!=i.from+r&&(s=C.cursor(i.from+r))}return s}
var gd=n=>Nt(n,t=>ce(n,t,!0)),bd=n=>Nt(n,t=>ce(n,t,!1)),yd=n=>Nt(n,t=>ce(n,t,!at(n))),kd=n=>Nt(n,t=>ce(n,t,at(n))),wd=n=>Nt(
n,t=>C.cursor(n.lineBlockAt(t.head).from,1)),xd=n=>Nt(n,t=>C.cursor(n.lineBlockAt(t.head).to,-1));function Sd(n,t,e){let i=!1,
s=Ye(n.selection,r=>{let o=Le(n,r.head,-1)||Le(n,r.head,1)||r.head>0&&Le(n,r.head-1,1)||r.head<n.doc.length&&Le(n,r.head+
1,-1);if(!o||!o.end)return r;i=!0;let l=o.start.from==r.head?o.end.to:o.end.from;return e?C.range(r.anchor,l):C.cursor(l)});
return i?(t(It(n,s)),!0):!1}var vd=({state:n,dispatch:t})=>Sd(n,t,!1);function Lt(n,t){let e=Ye(n.state.selection,i=>{let s=t(i);return C.range(i.anchor,s.head,s.goalColumn,s.bidiLevel||void 0)});
return e.eq(n.state.selection)?!1:(n.dispatch(It(n.state,e)),!0)}function bh(n,t){return Lt(n,e=>n.moveByChar(e,t))}var yh=n=>bh(
n,!at(n)),kh=n=>bh(n,at(n));function wh(n,t){return Lt(n,e=>n.moveByGroup(e,t))}var Cd=n=>wh(n,!at(n)),Ad=n=>wh(n,at(n));var Md=n=>Lt(n,t=>Gn(n.state,t,!at(n))),Dd=n=>Lt(n,t=>Gn(n.state,t,at(n)));function xh(n,t){return Lt(n,e=>n.moveVertically(
e,t))}var Sh=n=>xh(n,!1),vh=n=>xh(n,!0);function Ch(n,t){return Lt(n,e=>n.moveVertically(e,t,mh(n).height))}var Ga=n=>Ch(
n,!1),Xa=n=>Ch(n,!0),Td=n=>Lt(n,t=>ce(n,t,!0)),Ld=n=>Lt(n,t=>ce(n,t,!1)),Ed=n=>Lt(n,t=>ce(n,t,!at(n))),Od=n=>Lt(n,t=>ce(
n,t,at(n))),Bd=n=>Lt(n,t=>C.cursor(n.lineBlockAt(t.head).from)),Pd=n=>Lt(n,t=>C.cursor(n.lineBlockAt(t.head).to)),Ya=({state:n,
dispatch:t})=>(t(It(n,{anchor:0})),!0),Ja=({state:n,dispatch:t})=>(t(It(n,{anchor:n.doc.length})),!0),Qa=({state:n,dispatch:t})=>(t(
It(n,{anchor:n.selection.main.anchor,head:0})),!0),Za=({state:n,dispatch:t})=>(t(It(n,{anchor:n.selection.main.anchor,head:n.
doc.length})),!0),Rd=({state:n,dispatch:t})=>(t(n.update({selection:{anchor:0,head:n.doc.length},userEvent:"select"})),!0),
Id=({state:n,dispatch:t})=>{let e=Xn(n).map(({from:i,to:s})=>C.range(i,Math.min(s+1,n.doc.length)));return t(n.update({selection:C.
create(e),userEvent:"select"})),!0},Nd=({state:n,dispatch:t})=>{let e=Ye(n.selection,i=>{let s=ee(n),r=s.resolveStack(i.
from,1);if(i.empty){let o=s.resolveStack(i.from,-1);o.node.from>=r.node.from&&o.node.to<=r.node.to&&(r=o)}for(let o=r;o;o=
o.next){let{node:l}=o;if((l.from<i.from&&l.to>=i.to||l.to>i.to&&l.from<=i.from)&&o.next)return C.range(l.to,l.from)}return i});
return e.eq(n.selection)?!1:(t(It(n,e)),!0)};function Ah(n,t){let{state:e}=n,i=e.selection,s=e.selection.ranges.slice();
for(let r of e.selection.ranges){let o=e.doc.lineAt(r.head);if(t?o.to<n.state.doc.length:o.from>0)for(let l=r;;){let a=n.
moveVertically(l,t);if(a.head<o.from||a.head>o.to){s.some(f=>f.head==a.head)||s.push(a);break}else{if(a.head==l.head)break;
l=a}}}return s.length==i.ranges.length?!1:(n.dispatch(It(e,C.create(s,s.length-1))),!0)}var Hd=n=>Ah(n,!1),Fd=n=>Ah(n,!0),
Vd=({state:n,dispatch:t})=>{let e=n.selection,i=null;return e.ranges.length>1?i=C.create([e.main]):e.main.empty||(i=C.create(
[C.cursor(e.main.head)])),i?(t(It(n,i)),!0):!1};function Wi(n,t){if(n.state.readOnly)return!1;let e="delete.selection",{
state:i}=n,s=i.changeByRange(r=>{let{from:o,to:l}=r;if(o==l){let a=t(r);a<o?(e="delete.backward",a=qn(n,a,!1)):a>o&&(e="\
delete.forward",a=qn(n,a,!0)),o=Math.min(o,a),l=Math.max(l,a)}else o=qn(n,o,!1),l=qn(n,l,!0);return o==l?{range:r}:{changes:{
from:o,to:l},range:C.cursor(o,o<r.head?-1:1)}});return s.changes.empty?!1:(n.dispatch(i.update(s,{scrollIntoView:!0,userEvent:e,
effects:e=="delete.selection"?R.announce.of(i.phrase("Selection deleted")):void 0})),!0)}function qn(n,t,e){if(n instanceof
R)for(let i of n.state.facet(R.atomicRanges).map(s=>s(n)))i.between(t,t,(s,r)=>{s<t&&r>t&&(t=e?r:s)});return t}var Mh=(n,t,e)=>Wi(
n,i=>{let s=i.from,{state:r}=n,o=r.doc.lineAt(s),l,a;if(e&&!t&&s>o.from&&s<o.from+200&&!/[^ \t]/.test(l=o.text.slice(0,s-
o.from))){if(l[l.length-1]=="	")return s-1;let f=ke(l,r.tabSize),h=f%Hi(r)||Hi(r);for(let c=0;c<h&&l[l.length-1-c]==" ";c++)
s--;a=s}else a=st(o.text,s-o.from,t,t)+o.from,a==s&&o.number!=(t?r.doc.lines:1)?a+=t?1:-1:!t&&/[\ufe00-\ufe0f]/.test(o.text.
slice(a-o.from,s-o.from))&&(a=st(o.text,a-o.from,!1,!1)+o.from);return a}),qr=n=>Mh(n,!1,!0);var Dh=n=>Mh(n,!0,!1),Th=(n,t)=>Wi(n,e=>{let i=e.head,{state:s}=n,r=s.doc.lineAt(i),o=s.charCategorizer(i);for(let l=null;;){
if(i==(t?r.to:r.from)){i==e.head&&r.number!=(t?s.doc.lines:1)&&(i+=t?1:-1);break}let a=st(r.text,i-r.from,t)+r.from,f=r.
text.slice(Math.min(i,a)-r.from,Math.max(i,a)-r.from),h=o(f);if(l!=null&&h!=l)break;(f!=" "||i!=e.head)&&(l=h),i=a}return i}),
Lh=n=>Th(n,!1),zd=n=>Th(n,!0);var Wd=n=>Wi(n,t=>{let e=n.lineBlockAt(t.head).to;return t.head<e?e:Math.min(n.state.doc.length,t.head+1)});var qd=n=>Wi(n,t=>{let e=n.moveToLineBoundary(t,!1).head;return t.head>e?e:Math.max(0,t.head-1)}),jd=n=>Wi(n,t=>{let e=n.
moveToLineBoundary(t,!0).head;return t.head<e?e:Math.min(n.state.doc.length,t.head+1)});var Kd=({state:n,dispatch:t})=>{if(n.readOnly)return!1;let e=n.changeByRange(i=>({changes:{from:i.from,to:i.to,insert:z.
of(["",""])},range:C.cursor(i.from)}));return t(n.update(e,{scrollIntoView:!0,userEvent:"input"})),!0},$d=({state:n,dispatch:t})=>{
if(n.readOnly)return!1;let e=n.changeByRange(i=>{if(!i.empty||i.from==0||i.from==n.doc.length)return{range:i};let s=i.from,
r=n.doc.lineAt(s),o=s==r.from?s-1:st(r.text,s-r.from,!1)+r.from,l=s==r.to?s+1:st(r.text,s-r.from,!0)+r.from;return{changes:{
from:o,to:l,insert:n.doc.slice(s,l).append(n.doc.slice(o,s))},range:C.cursor(l)}});return e.changes.empty?!1:(t(n.update(
e,{scrollIntoView:!0,userEvent:"move.character"})),!0)};function Xn(n){let t=[],e=-1;for(let i of n.selection.ranges){let s=n.
doc.lineAt(i.from),r=n.doc.lineAt(i.to);if(!i.empty&&i.to==r.from&&(r=n.doc.lineAt(i.to-1)),e>=s.number){let o=t[t.length-
1];o.to=r.to,o.ranges.push(i)}else t.push({from:s.from,to:r.to,ranges:[i]});e=r.number+1}return t}function Eh(n,t,e){if(n.
readOnly)return!1;let i=[],s=[];for(let r of Xn(n)){if(e?r.to==n.doc.length:r.from==0)continue;let o=n.doc.lineAt(e?r.to+
1:r.from-1),l=o.length+1;if(e){i.push({from:r.to,to:o.to},{from:r.from,insert:o.text+n.lineBreak});for(let a of r.ranges)
s.push(C.range(Math.min(n.doc.length,a.anchor+l),Math.min(n.doc.length,a.head+l)))}else{i.push({from:o.from,to:r.from},{
from:r.to,insert:n.lineBreak+o.text});for(let a of r.ranges)s.push(C.range(a.anchor-l,a.head-l))}}return i.length?(t(n.update(
{changes:i,scrollIntoView:!0,selection:C.create(s,n.selection.mainIndex),userEvent:"move.line"})),!0):!1}var $r=({state:n,
dispatch:t})=>Eh(n,t,!1),Ur=({state:n,dispatch:t})=>Eh(n,t,!0);function Oh(n,t,e){if(n.readOnly)return!1;let i=[];for(let r of Xn(
n))e?i.push({from:r.from,insert:n.doc.slice(r.from,r.to)+n.lineBreak}):i.push({from:r.to,insert:n.lineBreak+n.doc.slice(
r.from,r.to)});let s=n.changes(i);return t(n.update({changes:s,selection:n.selection.map(s,e?1:-1),scrollIntoView:!0,userEvent:"\
input.copyline"})),!0}var Ud=({state:n,dispatch:t})=>Oh(n,t,!1),_d=({state:n,dispatch:t})=>Oh(n,t,!0),Gd=n=>{if(n.state.
readOnly)return!1;let{state:t}=n,e=t.changes(Xn(t).map(({from:s,to:r})=>(s>0?s--:r<t.doc.length&&r++,{from:s,to:r}))),i=Ye(
t.selection,s=>{let r;if(n.lineWrapping){let o=n.lineBlockAt(s.head),l=n.coordsAtPos(s.head,s.assoc||1);l&&(r=o.bottom+n.
documentTop-l.bottom+n.defaultLineHeight/2)}return n.moveVertically(s,!0,r)}).map(e);return n.dispatch({changes:e,selection:i,
scrollIntoView:!0,userEvent:"delete.line"}),!0};function Xd(n,t){if(/\(\)|\[\]|\{\}/.test(n.sliceDoc(t-1,t+1)))return{from:t,to:t};let e=ee(n).resolveInner(t),i=e.childBefore(
t),s=e.childAfter(t),r;return i&&s&&i.to<=t&&s.from>=t&&(r=i.type.prop(N.closedBy))&&r.indexOf(s.name)>-1&&n.doc.lineAt(
i.to).from==n.doc.lineAt(s.from).from&&!/\S/.test(n.sliceDoc(i.to,s.from))?{from:i.to,to:s.from}:null}var th=Bh(!1),Yd=Bh(
!0);function Bh(n){return({state:t,dispatch:e})=>{if(t.readOnly)return!1;let i=t.changeByRange(s=>{let{from:r,to:o}=s,l=t.
doc.lineAt(r),a=!n&&r==o&&Xd(t,r);n&&(r=o=(o<=l.to?l:t.doc.lineAt(o)).to);let f=new Te(t,{simulateBreak:r,simulateDoubleBreak:!!a}),
h=Fr(f,r);for(h==null&&(h=ke(/^\s*/.exec(t.doc.lineAt(r).text)[0],t.tabSize));o<l.to&&/\s/.test(l.text[o-l.from]);)o++;a?
{from:r,to:o}=a:r>l.from&&r<l.from+100&&!/\S/.test(l.text.slice(0,r))&&(r=l.from);let c=["",Fi(t,h)];return a&&c.push(Fi(
t,f.lineIndent(l.from,-1))),{changes:{from:r,to:o,insert:z.of(c)},range:C.cursor(r+1+c[1].length)}});return e(t.update(i,
{scrollIntoView:!0,userEvent:"input"})),!0}}function _r(n,t){let e=-1;return n.changeByRange(i=>{let s=[];for(let o=i.from;o<=
i.to;){let l=n.doc.lineAt(o);l.number>e&&(i.empty||i.to>l.from)&&(t(l,s,i),e=l.number),o=l.to+1}let r=n.changes(s);return{
changes:s,range:C.range(r.mapPos(i.anchor,1),r.mapPos(i.head,1))}})}var Jd=({state:n,dispatch:t})=>{if(n.readOnly)return!1;
let e=Object.create(null),i=new Te(n,{overrideIndentation:r=>{let o=e[r];return o??-1}}),s=_r(n,(r,o,l)=>{let a=Fr(i,r.from);
if(a==null)return;/\S/.test(r.text)||(a=0);let f=/^\s*/.exec(r.text)[0],h=Fi(n,a);(f!=h||l.from<r.from+f.length)&&(e[r.from]=
a,o.push({from:r.from,to:r.from+f.length,insert:h}))});return s.changes.empty||t(n.update(s,{userEvent:"indent"})),!0},Qd=({
state:n,dispatch:t})=>n.readOnly?!1:(t(n.update(_r(n,(e,i)=>{i.push({from:e.from,insert:n.facet(Wn)})}),{userEvent:"inpu\
t.indent"})),!0),Zd=({state:n,dispatch:t})=>n.readOnly?!1:(t(n.update(_r(n,(e,i)=>{let s=/^\s*/.exec(e.text)[0];if(!s)return;
let r=ke(s,n.tabSize),o=0,l=Fi(n,Math.max(0,r-Hi(n)));for(;o<s.length&&o<l.length&&s.charCodeAt(o)==l.charCodeAt(o);)o++;
i.push({from:e.from+o,to:e.from+s.length,insert:l.slice(o)})}),{userEvent:"delete.dedent"})),!0),tp=n=>(n.setTabFocusMode(),
!0);var ep=[{key:"Ctrl-b",run:hh,shift:yh,preventDefault:!0},{key:"Ctrl-f",run:fh,shift:kh},{key:"Ctrl-p",run:dh,shift:Sh},{
key:"Ctrl-n",run:ph,shift:vh},{key:"Ctrl-a",run:wd,shift:Bd},{key:"Ctrl-e",run:xd,shift:Pd},{key:"Ctrl-d",run:Dh},{key:"\
Ctrl-h",run:qr},{key:"Ctrl-k",run:Wd},{key:"Ctrl-Alt-h",run:Lh},{key:"Ctrl-o",run:Kd},{key:"Ctrl-t",run:$d},{key:"Ctrl-v",
run:Wr}],ip=[{key:"ArrowLeft",run:hh,shift:yh,preventDefault:!0},{key:"Mod-ArrowLeft",mac:"Alt-ArrowLeft",run:cd,shift:Cd,
preventDefault:!0},{mac:"Cmd-ArrowLeft",run:yd,shift:Ed,preventDefault:!0},{key:"ArrowRight",run:fh,shift:kh,preventDefault:!0},
{key:"Mod-ArrowRight",mac:"Alt-ArrowRight",run:ud,shift:Ad,preventDefault:!0},{mac:"Cmd-ArrowRight",run:kd,shift:Od,preventDefault:!0},
{key:"ArrowUp",run:dh,shift:Sh,preventDefault:!0},{mac:"Cmd-ArrowUp",run:Ya,shift:Qa},{mac:"Ctrl-ArrowUp",run:_a,shift:Ga},
{key:"ArrowDown",run:ph,shift:vh,preventDefault:!0},{mac:"Cmd-ArrowDown",run:Ja,shift:Za},{mac:"Ctrl-ArrowDown",run:Wr,shift:Xa},
{key:"PageUp",run:_a,shift:Ga},{key:"PageDown",run:Wr,shift:Xa},{key:"Home",run:bd,shift:Ld,preventDefault:!0},{key:"Mod\
-Home",run:Ya,shift:Qa},{key:"End",run:gd,shift:Td,preventDefault:!0},{key:"Mod-End",run:Ja,shift:Za},{key:"Enter",run:th,
shift:th},{key:"Mod-a",run:Rd},{key:"Backspace",run:qr,shift:qr,preventDefault:!0},{key:"Delete",run:Dh,preventDefault:!0},
{key:"Mod-Backspace",mac:"Alt-Backspace",run:Lh,preventDefault:!0},{key:"Mod-Delete",mac:"Alt-Delete",run:zd,preventDefault:!0},
{mac:"Mod-Backspace",run:qd,preventDefault:!0},{mac:"Mod-Delete",run:jd,preventDefault:!0}].concat(ep.map(n=>({mac:n.key,
run:n.run,shift:n.shift}))),Ph=[{key:"Alt-ArrowLeft",mac:"Ctrl-ArrowLeft",run:pd,shift:Md},{key:"Alt-ArrowRight",mac:"Ct\
rl-ArrowRight",run:md,shift:Dd},{key:"Alt-ArrowUp",run:$r},{key:"Shift-Alt-ArrowUp",run:Ud},{key:"Alt-ArrowDown",run:Ur},
{key:"Shift-Alt-ArrowDown",run:_d},{key:"Mod-Alt-ArrowUp",run:Hd},{key:"Mod-Alt-ArrowDown",run:Fd},{key:"Escape",run:Vd},
{key:"Mod-Enter",run:Yd},{key:"Alt-l",mac:"Ctrl-l",run:Id},{key:"Mod-i",run:Nd,preventDefault:!0},{key:"Mod-[",run:Zd},{
key:"Mod-]",run:Qd},{key:"Mod-Alt-\\",run:Jd},{key:"Shift-Mod-k",run:Gd},{key:"Shift-Mod-\\",run:vd},{key:"Mod-/",run:Xu},
{key:"Alt-A",run:Ju},{key:"Ctrl-m",mac:"Shift-Alt-m",run:tp}].concat(ip);var Qn=class n{static create(t,e,i,s,r){let o=s+(s<<8)+t+(e<<4)|0;return new n(t,e,i,o,r,[],[])}constructor(t,e,i,s,r,o,l){
this.type=t,this.value=e,this.from=i,this.hash=s,this.end=r,this.children=o,this.positions=l,this.hashProp=[[N.contextHash,
s]]}addChild(t,e){t.prop(N.contextHash)!=this.hash&&(t=new X(t.type,t.children,t.positions,t.length,this.hashProp)),this.
children.push(t),this.positions.push(e)}toTree(t,e=this.end){let i=this.children.length-1;return i>=0&&(e=Math.max(e,this.
positions[i]+this.children[i].length+this.from)),new X(t.types[this.type],this.children,this.positions,e-this.from).balance(
{makeTree:(s,r,o)=>new X(nt.none,s,r,o,this.hashProp)})}},D;(function(n){n[n.Document=1]="Document",n[n.CodeBlock=2]="Co\
deBlock",n[n.FencedCode=3]="FencedCode",n[n.Blockquote=4]="Blockquote",n[n.HorizontalRule=5]="HorizontalRule",n[n.BulletList=
6]="BulletList",n[n.OrderedList=7]="OrderedList",n[n.ListItem=8]="ListItem",n[n.ATXHeading1=9]="ATXHeading1",n[n.ATXHeading2=
10]="ATXHeading2",n[n.ATXHeading3=11]="ATXHeading3",n[n.ATXHeading4=12]="ATXHeading4",n[n.ATXHeading5=13]="ATXHeading5",
n[n.ATXHeading6=14]="ATXHeading6",n[n.SetextHeading1=15]="SetextHeading1",n[n.SetextHeading2=16]="SetextHeading2",n[n.HTMLBlock=
17]="HTMLBlock",n[n.LinkReference=18]="LinkReference",n[n.Paragraph=19]="Paragraph",n[n.CommentBlock=20]="CommentBlock",
n[n.ProcessingInstructionBlock=21]="ProcessingInstructionBlock",n[n.Escape=22]="Escape",n[n.Entity=23]="Entity",n[n.HardBreak=
24]="HardBreak",n[n.Emphasis=25]="Emphasis",n[n.StrongEmphasis=26]="StrongEmphasis",n[n.Link=27]="Link",n[n.Image=28]="I\
mage",n[n.InlineCode=29]="InlineCode",n[n.HTMLTag=30]="HTMLTag",n[n.Comment=31]="Comment",n[n.ProcessingInstruction=32]=
"ProcessingInstruction",n[n.Autolink=33]="Autolink",n[n.HeaderMark=34]="HeaderMark",n[n.QuoteMark=35]="QuoteMark",n[n.ListMark=
36]="ListMark",n[n.LinkMark=37]="LinkMark",n[n.EmphasisMark=38]="EmphasisMark",n[n.CodeMark=39]="CodeMark",n[n.CodeText=
40]="CodeText",n[n.CodeInfo=41]="CodeInfo",n[n.LinkTitle=42]="LinkTitle",n[n.LinkLabel=43]="LinkLabel",n[n.URL=44]="URL"})(
D||(D={}));var Yr=class{constructor(t,e){this.start=t,this.content=e,this.marks=[],this.parsers=[]}},Jr=class{constructor(){
this.text="",this.baseIndent=0,this.basePos=0,this.depth=0,this.markers=[],this.pos=0,this.indent=0,this.next=-1}forward(){
this.basePos>this.pos&&this.forwardInner()}forwardInner(){let t=this.skipSpace(this.basePos);this.indent=this.countIndent(
t,this.pos,this.indent),this.pos=t,this.next=t==this.text.length?-1:this.text.charCodeAt(t)}skipSpace(t){return ji(this.
text,t)}reset(t){for(this.text=t,this.baseIndent=this.basePos=this.pos=this.indent=0,this.forwardInner(),this.depth=1;this.
markers.length;)this.markers.pop()}moveBase(t){this.basePos=t,this.baseIndent=this.countIndent(t,this.pos,this.indent)}moveBaseColumn(t){
this.baseIndent=t,this.basePos=this.findColumn(t)}addMarker(t){this.markers.push(t)}countIndent(t,e=0,i=0){for(let s=e;s<
t;s++)i+=this.text.charCodeAt(s)==9?4-i%4:1;return i}findColumn(t){let e=0;for(let i=0;e<this.text.length&&i<t;e++)i+=this.
text.charCodeAt(e)==9?4-i%4:1;return e}scrub(){if(!this.baseIndent)return this.text;let t="";for(let e=0;e<this.basePos;e++)
t+=" ";return t+this.text.slice(this.basePos)}};function Rh(n,t,e){if(e.pos==e.text.length||n!=t.block&&e.indent>=t.stack[e.
depth+1].value+e.baseIndent)return!0;if(e.indent>=e.baseIndent+4)return!1;let i=(n.type==D.OrderedList?uo:co)(e,t,!1);return i>
0&&(n.type!=D.BulletList||fo(e,t,!1)<0)&&e.text.charCodeAt(e.pos+i-1)==n.value}var $h={[D.Blockquote](n,t,e){return e.next!=
62?!1:(e.markers.push(W(D.QuoteMark,t.lineStart+e.pos,t.lineStart+e.pos+1)),e.moveBase(e.pos+(Et(e.text.charCodeAt(e.pos+
1))?2:1)),n.end=t.lineStart+e.text.length,!0)},[D.ListItem](n,t,e){return e.indent<e.baseIndent+n.value&&e.next>-1?!1:(e.
moveBaseColumn(e.baseIndent+n.value),!0)},[D.OrderedList]:Rh,[D.BulletList]:Rh,[D.Document](){return!0}};function Et(n){
return n==32||n==9||n==10||n==13}function ji(n,t=0){for(;t<n.length&&Et(n.charCodeAt(t));)t++;return t}function Ih(n,t,e){
for(;t>e&&Et(n.charCodeAt(t-1));)t--;return t}function Uh(n){if(n.next!=96&&n.next!=126)return-1;let t=n.pos+1;for(;t<n.
text.length&&n.text.charCodeAt(t)==n.next;)t++;if(t<n.pos+3)return-1;if(n.next==96){for(let e=t;e<n.text.length;e++)if(n.
text.charCodeAt(e)==96)return-1}return t}function _h(n){return n.next!=62?-1:n.text.charCodeAt(n.pos+1)==32?2:1}function fo(n,t,e){
if(n.next!=42&&n.next!=45&&n.next!=95)return-1;let i=1;for(let s=n.pos+1;s<n.text.length;s++){let r=n.text.charCodeAt(s);
if(r==n.next)i++;else if(!Et(r))return-1}return e&&n.next==45&&Yh(n)>-1&&n.depth==t.stack.length&&t.parser.leafBlockParsers.
indexOf(tf.SetextHeading)>-1||i<3?-1:1}function Gh(n,t){for(let e=n.stack.length-1;e>=0;e--)if(n.stack[e].type==t)return!0;
return!1}function co(n,t,e){return(n.next==45||n.next==43||n.next==42)&&(n.pos==n.text.length-1||Et(n.text.charCodeAt(n.
pos+1)))&&(!e||Gh(t,D.BulletList)||n.skipSpace(n.pos+2)<n.text.length)?1:-1}function uo(n,t,e){let i=n.pos,s=n.next;for(;s>=
48&&s<=57;){i++;if(i==n.text.length)return-1;s=n.text.charCodeAt(i)}return i==n.pos||i>n.pos+9||s!=46&&s!=41||i<n.text.length-
1&&!Et(n.text.charCodeAt(i+1))||e&&!Gh(t,D.OrderedList)&&(n.skipSpace(i+1)==n.text.length||i>n.pos+1||n.next!=49)?-1:i+1-
n.pos}function Xh(n){if(n.next!=35)return-1;let t=n.pos+1;for(;t<n.text.length&&n.text.charCodeAt(t)==35;)t++;if(t<n.text.
length&&n.text.charCodeAt(t)!=32)return-1;let e=t-n.pos;return e>6?-1:e}function Yh(n){if(n.next!=45&&n.next!=61||n.indent>=
n.baseIndent+4)return-1;let t=n.pos+1;for(;t<n.text.length&&n.text.charCodeAt(t)==n.next;)t++;let e=t;for(;t<n.text.length&&
Et(n.text.charCodeAt(t));)t++;return t==n.text.length?e:-1}var Qr=/^[ \t]*$/,Jh=/-->/,Qh=/\?>/,Zr=[[/^<(?:script|pre|style)(?:\s|>|$)/i,
/<\/(?:script|pre|style)>/i],[/^\s*<!--/,Jh],[/^\s*<\?/,Qh],[/^\s*<![A-Z]/,/>/],[/^\s*<!\[CDATA\[/,/\]\]>/],[/^\s*<\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h1|h2|h3|h4|h5|h6|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|nav|noframes|ol|optgroup|option|p|param|section|source|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?:\s|\/?>|$)/i,
Qr],[/^\s*(?:<\/[a-z][\w-]*\s*>|<[a-z][\w-]*(\s+[a-z:_][\w-.]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*>)\s*$/i,
Qr]];function Zh(n,t,e){if(n.next!=60)return-1;let i=n.text.slice(n.pos);for(let s=0,r=Zr.length-(e?1:0);s<r;s++)if(Zr[s][0].
test(i))return s;return-1}function Nh(n,t){let e=n.countIndent(t,n.pos,n.indent),i=n.countIndent(n.skipSpace(t),t,e);return i>=
e+5?e+1:i}function Oe(n,t,e){let i=n.length-1;i>=0&&n[i].to==t&&n[i].type==D.CodeText?n[i].to=e:n.push(W(D.CodeText,t,e))}
var Yn={LinkReference:void 0,IndentedCode(n,t){let e=t.baseIndent+4;if(t.indent<e)return!1;let i=t.findColumn(e),s=n.lineStart+
i,r=n.lineStart+t.text.length,o=[],l=[];for(Oe(o,s,r);n.nextLine()&&t.depth>=n.stack.length;)if(t.pos==t.text.length){Oe(
l,n.lineStart-1,n.lineStart);for(let a of t.markers)l.push(a)}else{if(t.indent<e)break;{if(l.length){for(let f of l)f.type==
D.CodeText?Oe(o,f.from,f.to):o.push(f);l=[]}Oe(o,n.lineStart-1,n.lineStart);for(let f of t.markers)o.push(f);r=n.lineStart+
t.text.length;let a=n.lineStart+t.findColumn(t.baseIndent+4);a<r&&Oe(o,a,r)}}return l.length&&(l=l.filter(a=>a.type!=D.CodeText),
l.length&&(t.markers=l.concat(t.markers))),n.addNode(n.buffer.writeElements(o,-s).finish(D.CodeBlock,r-s),s),!0},FencedCode(n,t){
let e=Uh(t);if(e<0)return!1;let i=n.lineStart+t.pos,s=t.next,r=e-t.pos,o=t.skipSpace(e),l=Ih(t.text,t.text.length,o),a=[
W(D.CodeMark,i,i+r)];o<l&&a.push(W(D.CodeInfo,n.lineStart+o,n.lineStart+l));for(let f=!0;n.nextLine()&&t.depth>=n.stack.
length;f=!1){let h=t.pos;if(t.indent-t.baseIndent<4)for(;h<t.text.length&&t.text.charCodeAt(h)==s;)h++;if(h-t.pos>=r&&t.
skipSpace(h)==t.text.length){for(let c of t.markers)a.push(c);a.push(W(D.CodeMark,n.lineStart+t.pos,n.lineStart+h)),n.nextLine();
break}else{f||Oe(a,n.lineStart-1,n.lineStart);for(let d of t.markers)a.push(d);let c=n.lineStart+t.basePos,u=n.lineStart+
t.text.length;c<u&&Oe(a,c,u)}}return n.addNode(n.buffer.writeElements(a,-i).finish(D.FencedCode,n.prevLineEnd()-i),i),!0},
Blockquote(n,t){let e=_h(t);return e<0?!1:(n.startContext(D.Blockquote,t.pos),n.addNode(D.QuoteMark,n.lineStart+t.pos,n.
lineStart+t.pos+1),t.moveBase(t.pos+e),null)},HorizontalRule(n,t){if(fo(t,n,!1)<0)return!1;let e=n.lineStart+t.pos;return n.
nextLine(),n.addNode(D.HorizontalRule,e),!0},BulletList(n,t){let e=co(t,n,!1);if(e<0)return!1;n.block.type!=D.BulletList&&
n.startContext(D.BulletList,t.basePos,t.next);let i=Nh(t,t.pos+1);return n.startContext(D.ListItem,t.basePos,i-t.baseIndent),
n.addNode(D.ListMark,n.lineStart+t.pos,n.lineStart+t.pos+e),t.moveBaseColumn(i),null},OrderedList(n,t){let e=uo(t,n,!1);
if(e<0)return!1;n.block.type!=D.OrderedList&&n.startContext(D.OrderedList,t.basePos,t.text.charCodeAt(t.pos+e-1));let i=Nh(
t,t.pos+e);return n.startContext(D.ListItem,t.basePos,i-t.baseIndent),n.addNode(D.ListMark,n.lineStart+t.pos,n.lineStart+
t.pos+e),t.moveBaseColumn(i),null},ATXHeading(n,t){let e=Xh(t);if(e<0)return!1;let i=t.pos,s=n.lineStart+i,r=Ih(t.text,t.
text.length,i),o=r;for(;o>i&&t.text.charCodeAt(o-1)==t.next;)o--;(o==r||o==i||!Et(t.text.charCodeAt(o-1)))&&(o=t.text.length);
let l=n.buffer.write(D.HeaderMark,0,e).writeElements(n.parser.parseInline(t.text.slice(i+e+1,o),s+e+1),-s);o<t.text.length&&
l.write(D.HeaderMark,o-i,r-i);let a=l.finish(D.ATXHeading1-1+e,t.text.length-i);return n.nextLine(),n.addNode(a,s),!0},HTMLBlock(n,t){
let e=Zh(t,n,!1);if(e<0)return!1;let i=n.lineStart+t.pos,s=Zr[e][1],r=[],o=s!=Qr;for(;!s.test(t.text)&&n.nextLine();){if(t.
depth<n.stack.length){o=!1;break}for(let f of t.markers)r.push(f)}o&&n.nextLine();let l=s==Jh?D.CommentBlock:s==Qh?D.ProcessingInstructionBlock:
D.HTMLBlock,a=n.prevLineEnd();return n.addNode(n.buffer.writeElements(r,-i).finish(l,a-i),i),!0},SetextHeading:void 0},to=class{constructor(t){
this.stage=0,this.elts=[],this.pos=0,this.start=t.start,this.advance(t.content)}nextLine(t,e,i){if(this.stage==-1)return!1;
let s=i.content+`
`+e.scrub(),r=this.advance(s);return r>-1&&r<s.length?this.complete(t,i,r):!1}finish(t,e){return(this.stage==2||this.stage==
3)&&ji(e.content,this.pos)==e.content.length?this.complete(t,e,e.content.length):!1}complete(t,e,i){return t.addLeafElement(
e,W(D.LinkReference,this.start,this.start+i,this.elts)),!0}nextStage(t){return t?(this.pos=t.to-this.start,this.elts.push(
t),this.stage++,!0):(t===!1&&(this.stage=-1),!1)}advance(t){for(;;){if(this.stage==-1)return-1;if(this.stage==0){if(!this.
nextStage(af(t,this.pos,this.start,!0)))return-1;if(t.charCodeAt(this.pos)!=58)return this.stage=-1;this.elts.push(W(D.LinkMark,
this.pos+this.start,this.pos+this.start+1)),this.pos++}else if(this.stage==1){if(!this.nextStage(of(t,ji(t,this.pos),this.
start)))return-1}else if(this.stage==2){let e=ji(t,this.pos),i=0;if(e>this.pos){let s=lf(t,e,this.start);if(s){let r=Gr(
t,s.to-this.start);r>0&&(this.nextStage(s),i=r)}}return i||(i=Gr(t,this.pos)),i>0&&i<t.length?i:-1}else return Gr(t,this.
pos)}}};function Gr(n,t){for(;t<n.length;t++){let e=n.charCodeAt(t);if(e==10)break;if(!Et(e))return-1}return t}var eo=class{nextLine(t,e,i){
let s=e.depth<t.stack.length?-1:Yh(e),r=e.next;if(s<0)return!1;let o=W(D.HeaderMark,t.lineStart+e.pos,t.lineStart+s);return t.
nextLine(),t.addLeafElement(i,W(r==61?D.SetextHeading1:D.SetextHeading2,i.start,t.prevLineEnd(),[...t.parser.parseInline(
i.content,i.start),o])),!0}finish(){return!1}},tf={LinkReference(n,t){return t.content.charCodeAt(0)==91?new to(t):null},
SetextHeading(){return new eo}},np=[(n,t)=>Xh(t)>=0,(n,t)=>Uh(t)>=0,(n,t)=>_h(t)>=0,(n,t)=>co(t,n,!0)>=0,(n,t)=>uo(t,n,!0)>=
0,(n,t)=>fo(t,n,!0)>=0,(n,t)=>Zh(t,n,!0)>=0],sp={text:"",end:0},io=class{constructor(t,e,i,s){this.parser=t,this.input=e,
this.ranges=s,this.line=new Jr,this.atEnd=!1,this.reusePlaceholders=new Map,this.stoppedAt=null,this.rangeI=0,this.to=s[s.
length-1].to,this.lineStart=this.absoluteLineStart=this.absoluteLineEnd=s[0].from,this.block=Qn.create(D.Document,0,this.
lineStart,0,0),this.stack=[this.block],this.fragments=i.length?new ao(i,e):null,this.readLine()}get parsedPos(){return this.
absoluteLineStart}advance(){if(this.stoppedAt!=null&&this.absoluteLineStart>this.stoppedAt)return this.finish();let{line:t}=this;
for(;;){for(let i=0;;){let s=t.depth<this.stack.length?this.stack[this.stack.length-1]:null;for(;i<t.markers.length&&(!s||
t.markers[i].from<s.end);){let r=t.markers[i++];this.addNode(r.type,r.from,r.to)}if(!s)break;this.finishContext()}if(t.pos<
t.text.length)break;if(!this.nextLine())return this.finish()}if(this.fragments&&this.reuseFragment(t.basePos))return null;
t:for(;;){for(let i of this.parser.blockParsers)if(i){let s=i(this,t);if(s!=!1){if(s==!0)return null;t.forward();continue t}}
break}let e=new Yr(this.lineStart+t.pos,t.text.slice(t.pos));for(let i of this.parser.leafBlockParsers)if(i){let s=i(this,
e);s&&e.parsers.push(s)}t:for(;this.nextLine()&&t.pos!=t.text.length;){if(t.indent<t.baseIndent+4){for(let i of this.parser.
endLeafBlock)if(i(this,t,e))break t}for(let i of e.parsers)if(i.nextLine(this,t,e))return null;e.content+=`
`+t.scrub();for(let i of t.markers)e.marks.push(i)}return this.finishLeaf(e),null}stopAt(t){if(this.stoppedAt!=null&&this.
stoppedAt<t)throw new RangeError("Can't move stoppedAt forward");this.stoppedAt=t}reuseFragment(t){if(!this.fragments.moveTo(
this.absoluteLineStart+t,this.absoluteLineStart)||!this.fragments.matches(this.block.hash))return!1;let e=this.fragments.
takeNodes(this);return e?(this.absoluteLineStart+=e,this.lineStart=hf(this.absoluteLineStart,this.ranges),this.moveRangeI(),
this.absoluteLineStart<this.to?(this.lineStart++,this.absoluteLineStart++,this.readLine()):(this.atEnd=!0,this.readLine()),
!0):!1}get depth(){return this.stack.length}parentType(t=this.depth-1){return this.parser.nodeSet.types[this.stack[t].type]}nextLine(){
return this.lineStart+=this.line.text.length,this.absoluteLineEnd>=this.to?(this.absoluteLineStart=this.absoluteLineEnd,
this.atEnd=!0,this.readLine(),!1):(this.lineStart++,this.absoluteLineStart=this.absoluteLineEnd+1,this.moveRangeI(),this.
readLine(),!0)}peekLine(){return this.scanLine(this.absoluteLineEnd+1).text}moveRangeI(){for(;this.rangeI<this.ranges.length-
1&&this.absoluteLineStart>=this.ranges[this.rangeI].to;)this.rangeI++,this.absoluteLineStart=Math.max(this.absoluteLineStart,
this.ranges[this.rangeI].from)}scanLine(t){let e=sp;if(e.end=t,t>=this.to)e.text="";else if(e.text=this.lineChunkAt(t),e.
end+=e.text.length,this.ranges.length>1){let i=this.absoluteLineStart,s=this.rangeI;for(;this.ranges[s].to<e.end;){s++;let r=this.
ranges[s].from,o=this.lineChunkAt(r);e.end=r+o.length,e.text=e.text.slice(0,this.ranges[s-1].to-i)+o,i=e.end-e.text.length}}
return e}readLine(){let{line:t}=this,{text:e,end:i}=this.scanLine(this.absoluteLineStart);for(this.absoluteLineEnd=i,t.reset(
e);t.depth<this.stack.length;t.depth++){let s=this.stack[t.depth],r=this.parser.skipContextMarkup[s.type];if(!r)throw new Error(
"Unhandled block context "+D[s.type]);if(!r(s,this,t))break;t.forward()}}lineChunkAt(t){let e=this.input.chunk(t),i;if(this.
input.lineChunks)i=e==`
`?"":e;else{let s=e.indexOf(`
`);i=s<0?e:e.slice(0,s)}return t+i.length>this.to?i.slice(0,this.to-t):i}prevLineEnd(){return this.atEnd?this.lineStart:
this.lineStart-1}startContext(t,e,i=0){this.block=Qn.create(t,i,this.lineStart+e,this.block.hash,this.lineStart+this.line.
text.length),this.stack.push(this.block)}startComposite(t,e,i=0){this.startContext(this.parser.getNodeType(t),e,i)}addNode(t,e,i){
typeof t=="number"&&(t=new X(this.parser.nodeSet.types[t],Qe,Qe,(i??this.prevLineEnd())-e)),this.block.addChild(t,e-this.
block.from)}addElement(t){this.block.addChild(t.toTree(this.parser.nodeSet),t.from-this.block.from)}addLeafElement(t,e){
this.addNode(this.buffer.writeElements(lo(e.children,t.marks),-e.from).finish(e.type,e.to-e.from),e.from)}finishContext(){
let t=this.stack.pop(),e=this.stack[this.stack.length-1];e.addChild(t.toTree(this.parser.nodeSet),t.from-e.from),this.block=
e}finish(){for(;this.stack.length>1;)this.finishContext();return this.addGaps(this.block.toTree(this.parser.nodeSet,this.
lineStart))}addGaps(t){return this.ranges.length>1?ef(this.ranges,0,t.topNode,this.ranges[0].from,this.reusePlaceholders):
t}finishLeaf(t){for(let i of t.parsers)if(i.finish(this,t))return;let e=lo(this.parser.parseInline(t.content,t.start),t.
marks);this.addNode(this.buffer.writeElements(e,-t.start).finish(D.Paragraph,t.content.length),t.start)}elt(t,e,i,s){return typeof t==
"string"?W(this.parser.getNodeType(t),e,i,s):new ts(t,e)}get buffer(){return new Zn(this.parser.nodeSet)}};function ef(n,t,e,i,s){
let r=n[t].to,o=[],l=[],a=e.from+i;function f(h,c){for(;c?h>=r:h>r;){let u=n[t+1].from-r;i+=u,h+=u,t++,r=n[t].to}}for(let h=e.
firstChild;h;h=h.nextSibling){f(h.from+i,!0);let c=h.from+i,u,d=s.get(h.tree);d?u=d:h.to+i>r?(u=ef(n,t,h,i,s),f(h.to+i,!1)):
u=h.toTree(),o.push(u),l.push(c-a)}return f(e.to+i,!1),new X(e.type,o,l,e.to+i-a,e.tree?e.tree.propValues:void 0)}var no=class n extends _e{constructor(t,e,i,s,r,o,l,a,f){
super(),this.nodeSet=t,this.blockParsers=e,this.leafBlockParsers=i,this.blockNames=s,this.endLeafBlock=r,this.skipContextMarkup=
o,this.inlineParsers=l,this.inlineNames=a,this.wrappers=f,this.nodeTypes=Object.create(null);for(let h of t.types)this.nodeTypes[h.
name]=h.id}createParse(t,e,i){let s=new io(this,t,e,i);for(let r of this.wrappers)s=r(s,t,e,i);return s}configure(t){let e=so(
t);if(!e)return this;let{nodeSet:i,skipContextMarkup:s}=this,r=this.blockParsers.slice(),o=this.leafBlockParsers.slice(),
l=this.blockNames.slice(),a=this.inlineParsers.slice(),f=this.inlineNames.slice(),h=this.endLeafBlock.slice(),c=this.wrappers;
if(qi(e.defineNodes)){s=Object.assign({},s);let u=i.types.slice(),d;for(let p of e.defineNodes){let{name:g,block:y,composite:w,
style:M}=typeof p=="string"?{name:p}:p;if(u.some(k=>k.name==g))continue;w&&(s[u.length]=(k,b,m)=>w(b,m,k.value));let L=u.
length,B=w?["Block","BlockContext"]:y?L>=D.ATXHeading1&&L<=D.SetextHeading2?["Block","LeafBlock","Heading"]:["Block","Le\
afBlock"]:void 0;u.push(nt.define({id:L,name:g,props:B&&[[N.group,B]]})),M&&(d||(d={}),Array.isArray(M)||M instanceof yt?
d[g]=M:Object.assign(d,M))}i=new Ue(u),d&&(i=i.extend(Pi(d)))}if(qi(e.props)&&(i=i.extend(...e.props)),qi(e.remove))for(let u of e.
remove){let d=this.blockNames.indexOf(u),p=this.inlineNames.indexOf(u);d>-1&&(r[d]=o[d]=void 0),p>-1&&(a[p]=void 0)}if(qi(
e.parseBlock))for(let u of e.parseBlock){let d=l.indexOf(u.name);if(d>-1)r[d]=u.parse,o[d]=u.leaf;else{let p=u.before?Jn(
l,u.before):u.after?Jn(l,u.after)+1:l.length-1;r.splice(p,0,u.parse),o.splice(p,0,u.leaf),l.splice(p,0,u.name)}u.endLeaf&&
h.push(u.endLeaf)}if(qi(e.parseInline))for(let u of e.parseInline){let d=f.indexOf(u.name);if(d>-1)a[d]=u.parse;else{let p=u.
before?Jn(f,u.before):u.after?Jn(f,u.after)+1:f.length-1;a.splice(p,0,u.parse),f.splice(p,0,u.name)}}return e.wrap&&(c=c.
concat(e.wrap)),new n(i,r,o,l,h,s,a,f,c)}getNodeType(t){let e=this.nodeTypes[t];if(e==null)throw new RangeError(`Unknown\
 node type '${t}'`);return e}parseInline(t,e){let i=new oo(this,t,e);t:for(let s=e;s<i.end;){let r=i.char(s);for(let o of this.
inlineParsers)if(o){let l=o(i,r,s);if(l>=0){s=l;continue t}}s++}return i.resolveMarkers(0)}};function qi(n){return n!=null&&
n.length>0}function so(n){if(!Array.isArray(n))return n;if(n.length==0)return null;let t=so(n[0]);if(n.length==1)return t;
let e=so(n.slice(1));if(!e||!t)return t||e;let i=(o,l)=>(o||Qe).concat(l||Qe),s=t.wrap,r=e.wrap;return{props:i(t.props,e.
props),defineNodes:i(t.defineNodes,e.defineNodes),parseBlock:i(t.parseBlock,e.parseBlock),parseInline:i(t.parseInline,e.
parseInline),remove:i(t.remove,e.remove),wrap:s?r?(o,l,a,f)=>s(r(o,l,a,f),l,a,f):s:r}}function Jn(n,t){let e=n.indexOf(t);
if(e<0)throw new RangeError(`Position specified relative to unknown parser ${t}`);return e}var nf=[nt.none];for(let n=1,
t;t=D[n];n++)nf[n]=nt.define({id:n,name:t,props:n>=D.Escape?[]:[[N.group,n in $h?["Block","BlockContext"]:["Block","Leaf\
Block"]]],top:t=="Document"});var Qe=[],Zn=class{constructor(t){this.nodeSet=t,this.content=[],this.nodes=[]}write(t,e,i,s=0){
return this.content.push(t,e,i,4+s*4),this}writeElements(t,e=0){for(let i of t)i.writeTo(this,e);return this}finish(t,e){
return X.build({buffer:this.content,nodeSet:this.nodeSet,reused:this.nodes,topID:t,length:e})}},Be=class{constructor(t,e,i,s=Qe){
this.type=t,this.from=e,this.to=i,this.children=s}writeTo(t,e){let i=t.content.length;t.writeElements(this.children,e),t.
content.push(this.type,this.from+e,this.to+e,t.content.length+4-i)}toTree(t){return new Zn(t).writeElements(this.children,
-this.from).finish(this.type,this.to-this.from)}},ts=class{constructor(t,e){this.tree=t,this.from=e}get to(){return this.
from+this.tree.length}get type(){return this.tree.type.id}get children(){return Qe}writeTo(t,e){t.nodes.push(this.tree),
t.content.push(t.nodes.length-1,this.from+e,this.to+e,-1)}toTree(){return this.tree}};function W(n,t,e,i){return new Be(
n,t,e,i)}var sf={resolve:"Emphasis",mark:"EmphasisMark"},rf={resolve:"Emphasis",mark:"EmphasisMark"},Je={},ro={},pt=class{constructor(t,e,i,s){
this.type=t,this.from=e,this.to=i,this.side=s}},Hh="!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~",$i=/[!"#$%&'()*+,\-.\/:;<=>?@\[\\\]^_`{|}~\xA1\u2010-\u2027]/;
try{$i=new RegExp("[\\p{S}|\\p{P}]","u")}catch{}var Xr={Escape(n,t,e){if(t!=92||e==n.end-1)return-1;let i=n.char(e+1);for(let s=0;s<
Hh.length;s++)if(Hh.charCodeAt(s)==i)return n.append(W(D.Escape,e,e+2));return-1},Entity(n,t,e){if(t!=38)return-1;let i=/^(?:#\d+|#x[a-f\d]+|\w+);/i.
exec(n.slice(e+1,e+31));return i?n.append(W(D.Entity,e,e+1+i[0].length)):-1},InlineCode(n,t,e){if(t!=96||e&&n.char(e-1)==
96)return-1;let i=e+1;for(;i<n.end&&n.char(i)==96;)i++;let s=i-e,r=0;for(;i<n.end;i++)if(n.char(i)==96){if(r++,r==s&&n.char(
i+1)!=96)return n.append(W(D.InlineCode,e,i+1,[W(D.CodeMark,e,e+s),W(D.CodeMark,i+1-s,i+1)]))}else r=0;return-1},HTMLTag(n,t,e){
if(t!=60||e==n.end-1)return-1;let i=n.slice(e+1,n.end),s=/^(?:[a-z][-\w+.]+:[^\s>]+|[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)*)>/i.
exec(i);if(s)return n.append(W(D.Autolink,e,e+1+s[0].length,[W(D.LinkMark,e,e+1),W(D.URL,e+1,e+s[0].length),W(D.LinkMark,
e+s[0].length,e+1+s[0].length)]));let r=/^!--[^>](?:-[^-]|[^-])*?-->/i.exec(i);if(r)return n.append(W(D.Comment,e,e+1+r[0].
length));let o=/^\?[^]*?\?>/.exec(i);if(o)return n.append(W(D.ProcessingInstruction,e,e+1+o[0].length));let l=/^(?:![A-Z][^]*?>|!\[CDATA\[[^]*?\]\]>|\/\s*[a-zA-Z][\w-]*\s*>|\s*[a-zA-Z][\w-]*(\s+[a-zA-Z:_][\w-.:]*(?:\s*=\s*(?:[^\s"'=<>`]+|'[^']*'|"[^"]*"))?)*\s*(\/\s*)?>)/.
exec(i);return l?n.append(W(D.HTMLTag,e,e+1+l[0].length)):-1},Emphasis(n,t,e){if(t!=95&&t!=42)return-1;let i=e+1;for(;n.
char(i)==t;)i++;let s=n.slice(e-1,e),r=n.slice(i,i+1),o=$i.test(s),l=$i.test(r),a=/\s|^$/.test(s),f=/\s|^$/.test(r),h=!f&&
(!l||a||o),c=!a&&(!o||f||l),u=h&&(t==42||!c||o),d=c&&(t==42||!h||l);return n.append(new pt(t==95?sf:rf,e,i,(u?1:0)|(d?2:
0)))},HardBreak(n,t,e){if(t==92&&n.char(e+1)==10)return n.append(W(D.HardBreak,e,e+2));if(t==32){let i=e+1;for(;n.char(i)==
32;)i++;if(n.char(i)==10&&i>=e+2)return n.append(W(D.HardBreak,e,i+1))}return-1},Link(n,t,e){return t==91?n.append(new pt(
Je,e,e+1,1)):-1},Image(n,t,e){return t==33&&n.char(e+1)==91?n.append(new pt(ro,e,e+2,1)):-1},LinkEnd(n,t,e){if(t!=93)return-1;
for(let i=n.parts.length-1;i>=0;i--){let s=n.parts[i];if(s instanceof pt&&(s.type==Je||s.type==ro)){if(!s.side||n.skipSpace(
s.to)==e&&!/[(\[]/.test(n.slice(e+1,e+2)))return n.parts[i]=null,-1;let r=n.takeContent(i),o=n.parts[i]=rp(n,r,s.type==Je?
D.Link:D.Image,s.from,e+1);if(s.type==Je)for(let l=0;l<i;l++){let a=n.parts[l];a instanceof pt&&a.type==Je&&(a.side=0)}return o.
to}}return-1}};function rp(n,t,e,i,s){let{text:r}=n,o=n.char(s),l=s;if(t.unshift(W(D.LinkMark,i,i+(e==D.Image?2:1))),t.push(
W(D.LinkMark,s-1,s)),o==40){let a=n.skipSpace(s+1),f=of(r,a-n.offset,n.offset),h;f&&(a=n.skipSpace(f.to),a!=f.to&&(h=lf(
r,a-n.offset,n.offset),h&&(a=n.skipSpace(h.to)))),n.char(a)==41&&(t.push(W(D.LinkMark,s,s+1)),l=a+1,f&&t.push(f),h&&t.push(
h),t.push(W(D.LinkMark,a,l)))}else if(o==91){let a=af(r,s-n.offset,n.offset,!1);a&&(t.push(a),l=a.to)}return W(e,i,l,t)}
function of(n,t,e){if(n.charCodeAt(t)==60){for(let s=t+1;s<n.length;s++){let r=n.charCodeAt(s);if(r==62)return W(D.URL,t+
e,s+1+e);if(r==60||r==10)return!1}return null}else{let s=0,r=t;for(let o=!1;r<n.length;r++){let l=n.charCodeAt(r);if(Et(
l))break;if(o)o=!1;else if(l==40)s++;else if(l==41){if(!s)break;s--}else l==92&&(o=!0)}return r>t?W(D.URL,t+e,r+e):r==n.
length?null:!1}}function lf(n,t,e){let i=n.charCodeAt(t);if(i!=39&&i!=34&&i!=40)return!1;let s=i==40?41:i;for(let r=t+1,
o=!1;r<n.length;r++){let l=n.charCodeAt(r);if(o)o=!1;else{if(l==s)return W(D.LinkTitle,t+e,r+1+e);l==92&&(o=!0)}}return null}
function af(n,t,e,i){for(let s=!1,r=t+1,o=Math.min(n.length,r+999);r<o;r++){let l=n.charCodeAt(r);if(s)s=!1;else{if(l==93)
return i?!1:W(D.LinkLabel,t+e,r+1+e);if(i&&!Et(l)&&(i=!1),l==91)return!1;l==92&&(s=!0)}}return null}var oo=class{constructor(t,e,i){
this.parser=t,this.text=e,this.offset=i,this.parts=[]}char(t){return t>=this.end?-1:this.text.charCodeAt(t-this.offset)}get end(){
return this.offset+this.text.length}slice(t,e){return this.text.slice(t-this.offset,e-this.offset)}append(t){return this.
parts.push(t),t.to}addDelimiter(t,e,i,s,r){return this.append(new pt(t,e,i,(s?1:0)|(r?2:0)))}get hasOpenLink(){for(let t=this.
parts.length-1;t>=0;t--){let e=this.parts[t];if(e instanceof pt&&(e.type==Je||e.type==ro))return!0}return!1}addElement(t){
return this.append(t)}resolveMarkers(t){for(let i=t;i<this.parts.length;i++){let s=this.parts[i];if(!(s instanceof pt&&s.
type.resolve&&s.side&2))continue;let r=s.type==sf||s.type==rf,o=s.to-s.from,l,a=i-1;for(;a>=t;a--){let g=this.parts[a];if(g instanceof
pt&&g.side&1&&g.type==s.type&&!(r&&(s.side&1||g.side&2)&&(g.to-g.from+o)%3==0&&((g.to-g.from)%3||o%3))){l=g;break}}if(!l)
continue;let f=s.type.resolve,h=[],c=l.from,u=s.to;if(r){let g=Math.min(2,l.to-l.from,o);c=l.to-g,u=s.from+g,f=g==1?"Emp\
hasis":"StrongEmphasis"}l.type.mark&&h.push(this.elt(l.type.mark,c,l.to));for(let g=a+1;g<i;g++)this.parts[g]instanceof Be&&
h.push(this.parts[g]),this.parts[g]=null;s.type.mark&&h.push(this.elt(s.type.mark,s.from,u));let d=this.elt(f,c,u,h);this.
parts[a]=r&&l.from!=c?new pt(l.type,l.from,c,l.side):null,(this.parts[i]=r&&s.to!=u?new pt(s.type,u,s.to,s.side):null)?this.
parts.splice(i,0,d):this.parts[i]=d}let e=[];for(let i=t;i<this.parts.length;i++){let s=this.parts[i];s instanceof Be&&e.
push(s)}return e}findOpeningDelimiter(t){for(let e=this.parts.length-1;e>=0;e--){let i=this.parts[e];if(i instanceof pt&&
i.type==t)return e}return null}takeContent(t){let e=this.resolveMarkers(t);return this.parts.length=t,e}skipSpace(t){return ji(
this.text,t-this.offset)+this.offset}elt(t,e,i,s){return typeof t=="string"?W(this.parser.getNodeType(t),e,i,s):new ts(t,
e)}};function lo(n,t){if(!t.length)return n;if(!n.length)return t;let e=n.slice(),i=0;for(let s of t){for(;i<e.length&&e[i].
to<s.to;)i++;if(i<e.length&&e[i].from<s.from){let r=e[i];r instanceof Be&&(e[i]=new Be(r.type,r.from,r.to,lo(r.children,
[s])))}else e.splice(i++,0,s)}return e}var op=[D.CodeBlock,D.ListItem,D.OrderedList,D.BulletList],ao=class{constructor(t,e){
this.fragments=t,this.input=e,this.i=0,this.fragment=null,this.fragmentEnd=-1,this.cursor=null,t.length&&(this.fragment=
t[this.i++])}nextFragment(){this.fragment=this.i<this.fragments.length?this.fragments[this.i++]:null,this.cursor=null,this.
fragmentEnd=-1}moveTo(t,e){for(;this.fragment&&this.fragment.to<=t;)this.nextFragment();if(!this.fragment||this.fragment.
from>(t?t-1:0))return!1;if(this.fragmentEnd<0){let r=this.fragment.to;for(;r>0&&this.input.read(r-1,r)!=`
`;)r--;this.fragmentEnd=r?r-1:0}let i=this.cursor;i||(i=this.cursor=this.fragment.tree.cursor(),i.firstChild());let s=t+
this.fragment.offset;for(;i.to<=s;)if(!i.parent())return!1;for(;;){if(i.from>=s)return this.fragment.from<=e;if(!i.childAfter(
s))return!1}}matches(t){let e=this.cursor.tree;return e&&e.prop(N.contextHash)==t}takeNodes(t){let e=this.cursor,i=this.
fragment.offset,s=this.fragmentEnd-(this.fragment.openEnd?1:0),r=t.absoluteLineStart,o=r,l=t.block.children.length,a=o,f=l;
for(;;){if(e.to-i>s){if(e.type.isAnonymous&&e.firstChild())continue;break}let h=hf(e.from-i,t.ranges);if(e.to-i<=t.ranges[t.
rangeI].to)t.addNode(e.tree,h);else{let c=new X(t.parser.nodeSet.types[D.Paragraph],[],[],0,t.block.hashProp);t.reusePlaceholders.
set(c,e.tree),t.addNode(c,h)}if(e.type.is("Block")&&(op.indexOf(e.type.id)<0?(o=e.to-i,l=t.block.children.length):(o=a,l=
f,a=e.to-i,f=t.block.children.length)),!e.nextSibling())break}for(;t.block.children.length>l;)t.block.children.pop(),t.block.
positions.pop();return o-r}};function hf(n,t){let e=n;for(let i=1;i<t.length;i++){let s=t[i-1].to,r=t[i].from;s<n&&(e-=r-
s)}return e}var lp=Pi({"Blockquote/...":S.quote,HorizontalRule:S.contentSeparator,"ATXHeading1/... SetextHeading1/...":S.
heading1,"ATXHeading2/... SetextHeading2/...":S.heading2,"ATXHeading3/...":S.heading3,"ATXHeading4/...":S.heading4,"ATXH\
eading5/...":S.heading5,"ATXHeading6/...":S.heading6,"Comment CommentBlock":S.comment,Escape:S.escape,Entity:S.character,
"Emphasis/...":S.emphasis,"StrongEmphasis/...":S.strong,"Link/... Image/...":S.link,"OrderedList/... BulletList/...":S.list,
"BlockQuote/...":S.quote,"InlineCode CodeText":S.monospace,"URL Autolink":S.url,"HeaderMark HardBreak QuoteMark ListMark\
 LinkMark EmphasisMark CodeMark":S.processingInstruction,"CodeInfo LinkLabel":S.labelName,LinkTitle:S.string,Paragraph:S.
content}),ff=new no(new Ue(nf).extend(lp),Object.keys(Yn).map(n=>Yn[n]),Object.keys(Yn).map(n=>tf[n]),Object.keys(Yn),np,
$h,Object.keys(Xr).map(n=>Xr[n]),Object.keys(Xr),[]);var ap={resolve:"Strikethrough",mark:"StrikethroughMark"},hp={defineNodes:[{name:"Strikethrough",style:{"Strikethrough/.\
..":S.strikethrough}},{name:"StrikethroughMark",style:S.processingInstruction}],parseInline:[{name:"Strikethrough",parse(n,t,e){
if(t!=126||n.char(e+1)!=126||n.char(e+2)==126)return-1;let i=n.slice(e-1,e),s=n.slice(e+2,e+3),r=/\s|^$/.test(i),o=/\s|^$/.
test(s),l=$i.test(i),a=$i.test(s);return n.addDelimiter(ap,e,e+2,!o&&(!a||r||l),!r&&(!l||o||a))},after:"Emphasis"}]};function Ki(n,t,e=0,i,s=0){
let r=0,o=!0,l=-1,a=-1,f=!1,h=()=>{i.push(n.elt("TableCell",s+l,s+a,n.parser.parseInline(t.slice(l,a),s+l)))};for(let c=e;c<
t.length;c++){let u=t.charCodeAt(c);u==124&&!f?((!o||l>-1)&&r++,o=!1,i&&(l>-1&&h(),i.push(n.elt("TableDelimiter",c+s,c+s+
1))),l=a=-1):(f||u!=32&&u!=9)&&(l<0&&(l=c),a=c+1),f=!f&&u==92}return l>-1&&(r++,i&&h()),r}function Fh(n,t){for(let e=t;e<
n.length;e++){let i=n.charCodeAt(e);if(i==124)return!0;i==92&&e++}return!1}var cf=/^\|?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/,
es=class{constructor(){this.rows=null}nextLine(t,e,i){if(this.rows==null){this.rows=!1;let s;if((e.next==45||e.next==58||
e.next==124)&&cf.test(s=e.text.slice(e.pos))){let r=[];Ki(t,i.content,0,r,i.start)==Ki(t,s,e.pos)&&(this.rows=[t.elt("Ta\
bleHeader",i.start,i.start+i.content.length,r),t.elt("TableDelimiter",t.lineStart+e.pos,t.lineStart+e.text.length)])}}else if(this.
rows){let s=[];Ki(t,e.text,e.pos,s,t.lineStart),this.rows.push(t.elt("TableRow",t.lineStart+e.pos,t.lineStart+e.text.length,
s))}return!1}finish(t,e){return this.rows?(t.addLeafElement(e,t.elt("Table",e.start,e.start+e.content.length,this.rows)),
!0):!1}},fp={defineNodes:[{name:"Table",block:!0},{name:"TableHeader",style:{"TableHeader/...":S.heading}},"TableRow",{name:"\
TableCell",style:S.content},{name:"TableDelimiter",style:S.processingInstruction}],parseBlock:[{name:"Table",leaf(n,t){return Fh(
t.content,0)?new es:null},endLeaf(n,t,e){if(e.parsers.some(s=>s instanceof es)||!Fh(t.text,t.basePos))return!1;let i=n.peekLine();
return cf.test(i)&&Ki(n,t.text,t.basePos)==Ki(n,i,t.basePos)},before:"SetextHeading"}]},ho=class{nextLine(){return!1}finish(t,e){
return t.addLeafElement(e,t.elt("Task",e.start,e.start+e.content.length,[t.elt("TaskMarker",e.start,e.start+3),...t.parser.
parseInline(e.content.slice(3),e.start+3)])),!0}},cp={defineNodes:[{name:"Task",block:!0,style:S.list},{name:"TaskMarker",
style:S.atom}],parseBlock:[{name:"TaskList",leaf(n,t){return/^\[[ xX]\][ \t]/.test(t.content)&&n.parentType().name=="Lis\
tItem"?new ho:null},after:"SetextHeading"}]},Vh=/(www\.)|(https?:\/\/)|([\w.+-]{1,100}@)|(mailto:|xmpp:)/gy,zh=/[\w-]+(\.[\w-]+)+(\/[^\s<]*)?/gy,
up=/[\w-]+\.[\w-]+($|\/)/,Wh=/[\w.+-]+@[\w-]+(\.[\w.-]+)+/gy,qh=/\/[a-zA-Z\d@.]+/gy;function jh(n,t,e,i){let s=0;for(let r=t;r<
e;r++)n[r]==i&&s++;return s}function dp(n,t){zh.lastIndex=t;let e=zh.exec(n);if(!e||up.exec(e[0])[0].indexOf("_")>-1)return-1;
let i=t+e[0].length;for(;;){let s=n[i-1],r;if(/[?!.,:*_~]/.test(s)||s==")"&&jh(n,t,i,")")>jh(n,t,i,"("))i--;else if(s=="\
;"&&(r=/&(?:#\d+|#x[a-f\d]+|\w+);$/.exec(n.slice(t,i))))i=t+r.index;else break}return i}function Kh(n,t){Wh.lastIndex=t;
let e=Wh.exec(n);if(!e)return-1;let i=e[0][e[0].length-1];return i=="_"||i=="-"?-1:t+e[0].length-(i=="."?1:0)}var pp={parseInline:[
{name:"Autolink",parse(n,t,e){let i=e-n.offset;if(i&&/\w/.test(n.text[i-1]))return-1;Vh.lastIndex=i;let s=Vh.exec(n.text),
r=-1;if(!s)return-1;if(s[1]||s[2]){if(r=dp(n.text,i+s[0].length),r>-1&&n.hasOpenLink){let o=/([^\[\]]|\[[^\]]*\])*/.exec(
n.text.slice(i,r));r=i+o[0].length}}else s[3]?r=Kh(n.text,i):(r=Kh(n.text,i+s[0].length),r>-1&&s[0]=="xmpp:"&&(qh.lastIndex=
r,s=qh.exec(n.text),s&&(r=s.index+s[0].length)));return r<0?-1:(n.addElement(n.elt("URL",e,r+n.offset)),r+n.offset)}}]},
uf=[fp,cp,hp,pp];function df(n,t,e){return(i,s,r)=>{if(s!=n||i.char(r+1)==n)return-1;let o=[i.elt(e,r,r+1)];for(let l=r+
1;l<i.end;l++){let a=i.char(l);if(a==n)return i.addElement(i.elt(t,r,l+1,o.concat(i.elt(e,l,l+1))));if(a==92&&o.push(i.elt(
"Escape",l,l+++2)),Et(a))break}return-1}}var Dm={defineNodes:[{name:"Superscript",style:S.special(S.content)},{name:"Sup\
erscriptMark",style:S.processingInstruction}],parseInline:[{name:"Superscript",parse:df(94,"Superscript","SuperscriptMar\
k")}]},Tm={defineNodes:[{name:"Subscript",style:S.special(S.content)},{name:"SubscriptMark",style:S.processingInstruction}],
parseInline:[{name:"Subscript",parse:df(126,"Subscript","SubscriptMark")}]},Lm={defineNodes:[{name:"Emoji",style:S.character}],
parseInline:[{name:"Emoji",parse(n,t,e){let i;return t!=58||!(i=/^[a-zA-Z_0-9]+:/.exec(n.slice(e+1,n.end)))?-1:n.addElement(
n.elt("Emoji",e,e+1+i[0].length))}}]};var mf=ff.configure(uf),pf=n=>n.replace(/\r\n?|\n/g,`
`),Ze=class{constructor(t){this.raw=t,this.eol=t.match(/\r\n|\r|\n/)?.[0]||`
`}get text(){return pf(this.raw)}offset(t){let e=0,i=0;for(;e<t&&i<this.raw.length;)this.raw[i]==="\r"&&this.raw[i+1]===
`
`&&i++,i++,e++;return i}apply(t){let e="",i=0;for(let{from:s,to:r,insert:o}of t){let l=this.offset(s),a=this.offset(r);e+=
this.raw.slice(i,l)+pf(o).replace(/\n/g,this.eol),i=a}return this.raw=e+this.raw.slice(i),this.raw}};function gf(n,t=mf.
parse(n)){let e=[],i=t.topNode;for(let s=i.firstChild;s;s=s.nextSibling){if(s.name!=="Table")continue;let r=[],o=[];for(let f=s.
firstChild;f;f=f.nextSibling){if(f.name==="TableDelimiter"){o=n.slice(f.from,f.to).replace(/^\s*\|/,"").replace(/\|\s*$/,
"").split("|").map(d=>(d=d.trim(),d.startsWith(":")&&d.endsWith(":")?"center":d.endsWith(":")?"right":d.startsWith(":")?
"left":""));continue}if(f.name!=="TableHeader"&&f.name!=="TableRow")continue;let h=[];for(let d=f.firstChild;d;d=d.nextSibling)
d.name==="TableDelimiter"&&h.push(d.from);let c=[f.from-1,...h,f.to],u=[];for(let d=0;d+1<c.length;d++){let p=c[d]+1,g=c[d+
1],y=n.slice(p,g);if(h.length&&(d===0||d===c.length-2)&&!y.trim())continue;let w=y.length-y.trimStart().length;u.push({from:p+
w,to:p+w+y.trim().length,text:y.trim().replace(/\\\|/g,"|")})}r.push({from:f.from,to:f.to,header:f.name==="TableHeader",
cells:u})}let l=r[0]?.cells.length||0;for(let f of r)for(f.cells=f.cells.slice(0,l);f.cells.length<l;)f.cells.push({from:f.
to,to:f.to,text:""});let a=n.slice(0,s.from).split(`
`).length-1;e.push({from:s.from,to:s.to,startLine:a,endLine:a+n.slice(s.from,s.to).split(`
`).length-1,align:Array.from({length:l},(f,h)=>o[h]||""),rows:r})}return e}function po(n,t=[],e){return gf(n,e).map(i=>{
let s=n.lastIndexOf(`
`,i.from-1)+1,r=n.indexOf(`
`,i.to),o=r<0?n.length:r,l=i.rows.map(a=>({header:a.header,cells:a.cells.map(f=>({from:f.from-s,text:f.text}))}));return{
from:s,to:o,align:i.align,rows:l,active:t.some(a=>a.from<=o&&a.to>=s)}})}var mp=33,gp=30;function bf(n,t=()=>0){let e=16;
for(let i of n.rows){let s=0;for(let r of i.cells)s=Math.max(s,Math.ceil(Math.max(1,r.text.length)/gp)*20,t(r.text)||0);
e+=Math.max(s+13,mp)}return Math.round(e)}var bp=/!\[\[[^\]\n]+\]\]|!\[[^\]\n]*\]\((?:<[^>\n]+>|[^\s)]+)(?:\s+"[^"\n]*")?\)/g;
function is(n,t=[],{on:e=!1,image:i=null,imageOnCaret:s=!1}={}){let r=[],o=0;for(let k of n.split(`
`)){let b=o+k.length;r.push({from:o,to:b,value:k,active:t.some(m=>m.from<=b&&m.to>=o),classes:[]}),o=b+1}let l=k=>{let b=0,
m=r.length-1;for(;b<m;){let x=b+m+1>>1;r[x].from<=k?b=x:m=x-1}return r[b]},a=[],f=[],h=[],c=mf.parse(n);c.iterate({enter(k){
h.push({name:k.name,from:k.from,to:k.to,parent:k.node.parent?.name})}});let u=e?po(n,t,c):[];for(let k of u)if(k.active)
for(let b of r)b.from>=k.from&&b.to<=k.to&&(b.active=!0,b.classes.push("cm-lp-table-source"));let d=(k,b)=>u.some(m=>!m.
active&&k<m.to&&b>m.from),p=h.filter(k=>["FencedCode","CodeBlock","InlineCode"].includes(k.name)),g=(k,b)=>p.some(m=>k>=
m.from&&b<=m.to),y=[];if(i)for(let k of n.matchAll(bp)){let b={from:k.index,to:k.index+k[0].length,kind:"image",raw:k[0]};
g(b.from,b.to)||/\\$/.test(n.slice(0,k.index))||!i(k[0])||(y.push(b),l(b.from).active?s&&f.push({from:b.to,to:b.to,kind:"\
image-after",raw:k[0]}):f.push(b))}let w=(k,b)=>y.some(m=>k<m.to&&b>m.from),M=[];for(let k of n.matchAll(/\[\[([^\]\n]+)\]\]/g)){
if(g(k.index,k.index+k[0].length)||/\\$/.test(n.slice(0,k.index))||w(k.index,k.index+k[0].length))continue;let[b,...m]=k[1].
split(e?/\\?\|/:"|"),x={from:k.index,to:k.index+k[0].length,kind:"wiki",target:b,label:m.join("|")||b};M.push(x),l(x.from).
active||f.push(x),a.push({...x,class:"cm-lp-wiki-source"})}for(let[k,b]of h.entries()){let m=l(b.from);if(/^ATXHeading[1-6]$/.
test(b.name)&&m.classes.push("cm-lp-h"+b.name.at(-1)),["FencedCode","CodeBlock"].includes(b.name))for(let x of r)x.from>=
m.from&&x.from<b.to&&x.classes.push("cm-lp-code");if(b.name==="QuoteMark"&&(m.classes.push("cm-lp-quote"),m.active||f.push(
{from:b.from,to:b.to+(n[b.to]===" "?1:0),kind:"hide"})),b.name==="ListMark"){let x=h.find(H=>H.name==="TaskMarker"&&H.from>=
b.to&&H.to<=m.to),v=x?x.to:b.to;m.classes.push("cm-lp-list"),m.indent=n.slice(m.from,b.from).replace(/\t/g,"    ").length;
let P=/^\s*$/.test(n.slice(m.from,b.from))?m.from:b.from,A=v+(n[v]===" "?1:0),O=m.active&&(A===v||t.some(H=>H.from<A&&H.
to>P));O||(m.bullet=!0),O||f.push({from:P,to:A,kind:x?"task":"bullet",checked:x?n.slice(x.from,x.to).toLowerCase()==="[x\
]":!1,taskAt:x?.from,label:x?m.value.slice(v-m.from).trim():void 0,marker:/^\d/.test(n.slice(b.from,b.to))?n.slice(b.from,
b.to):"\u2022"})}if(["StrongEmphasis","Emphasis","InlineCode","Strikethrough"].includes(b.name)&&a.push({from:b.from,to:b.
to,class:b.name==="StrongEmphasis"?"cm-lp-strong":b.name==="Emphasis"?"cm-lp-em":b.name==="Strikethrough"?"cm-lp-strike":
"cm-lp-inline-code"}),b.name==="HeaderMark"&&!m.active&&f.push({from:b.from,to:b.to+(n[b.to]===" "?1:0),kind:"hide"}),["\
EmphasisMark","StrikethroughMark"].includes(b.name)&&!m.active&&f.push({from:b.from,to:b.to,kind:"hide"}),b.name==="Code\
Mark"&&(b.parent==="InlineCode"?m.active||f.push({from:b.from,to:b.to,kind:"hide"}):(m.classes.push("cm-lp-fence"),m.active||
f.push({from:m.from,to:m.to,kind:"hide"}))),b.name==="Link"&&!M.some(x=>x.from<b.to&&x.to>b.from)&&!w(b.from,b.to)){let x=[];
for(let A=k+1;A<h.length&&h[A].from<b.to;A++)h[A].parent==="Link"&&x.push(h[A]);let v=x.find((A,O)=>A.name==="LinkMark"&&
n[A.from]==="]"&&x[O+1]&&n[x[O+1].from]==="("),P=x.find(A=>A.name==="URL");e&&!m.active&&v&&P&&v.from>b.from+1&&n[b.from]===
"["&&!n.slice(b.from,b.to).includes(`
`)?(a.push({from:b.from,to:b.to,class:"cm-lp-link",href:n.slice(P.from,P.to).replace(/^<|>$/g,"")}),f.push({from:b.from,
to:b.from+1,kind:"hide"},{from:v.from,to:b.to,kind:"hide"})):a.push({from:b.from,to:b.to,class:"cm-lp-link"})}}for(let k of r){
let b=k.active&&!k.classes.includes("cm-lp-list")&&/^(\s*)([-*+]) $/.exec(k.value);!b||g(k.from,k.to)||(k.classes.push("\
cm-lp-list"),k.bullet=!0,k.indent=b[1].replace(/\t/g,"    ").length,f.push({from:k.from,to:k.to,kind:"bullet",marker:"\u2022"}))}
f.sort((k,b)=>k.from-b.from||b.to-k.to);let L=[],B=-1;for(let k of f)k.from>=B&&(k.to>k.from||k.kind==="image-after")&&!d(
k.from,k.to)&&(L.push(k),B=k.to);return{lines:r,marks:a.filter(k=>!d(k.from,k.to)),replacements:L,tables:u}}function yf(n,t,e,i){
let s="",r=t;for(let o of i){if(o.to<=t||o.from>=e||o.to===o.from)continue;o.from>r&&(s+=n.slice(r,o.from));let l=o.from>=
t&&o.to<=e;o.kind==="wiki"?s+=o.label:o.kind==="bullet"?l&&(s+=o.marker+" "):o.kind==="task"?l&&(s+=(o.checked?"\u2611":
"\u2610")+" "):o.kind!=="hide"&&(s+=n.slice(Math.max(o.from,t),Math.min(o.to,e))),r=Math.max(r,o.to)}return r<e&&(s+=n.slice(
r,e)),s}var yp=32;function kf(n){return/[\r\n]/.test(n)||n.length>yp}var kp=/^\s*(?:(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?|>\s*|#{1,6}\s+)*$/,
wp=/(?:^|\s)(?:e\.g|i\.e|etc|vs|cf|approx|incl|no|p|pp|ca)\.$/i;function wf(n,t,e){let i=[],s=n.lastIndexOf(`
`,Math.max(0,t-1))+1;for(;s<=e;){let r=n.indexOf(`
`,s);if(r<0&&(r=n.length),xp(n,s,n.slice(s,r),t,e,i),r>=n.length)break;s=r+1}return i}function xp(n,t,e,i,s,r){if(!((n.slice(
0,t).match(/^\s*```/gm)||[]).length%2||/^\s*```/.test(e)||/^( {4}|\t)(?!\s*([-*+]|\d+[.)])\s)/.test(e)))for(let o of e.matchAll(
new RegExp("\\p{L}[\\p{L}\\p{M}\\d]*(?:['\u2019\\-.:\\/@][\\p{L}\\p{M}\\d]+)*","gu"))){let l=t+o.index,a=l+o[0].length,f=o[0];
if(a<i||l>s)continue;let h=e.slice(0,o.index);if((h.match(/`/g)||[]).length%2||/[\[(<]$/.test(h)&&/\[\[[^\]]*$/.test(h)||
new RegExp("^\\p{Ll}","u").test(f)===!1)continue;let c=/^i(?:['’](?:m|ll|ve|d|s))?$/.test(f)&&a>=i&&a<s&&/[ \t\n.,!?;:)]/.
test(n[a]||""),u=/^[\p{Ll}\p{M}'’-]+$/u.test(f)&&!/^(?::\/|[@.:][\p{L}\d])/u.test(n.slice(a,a+2)),d=l>=i&&l<s&&u&&(kp.
test(h)||/[.!?]["'’”]*\s+$/.test(h)&&!wp.test(h.trimEnd())&&!/\.\.\.\s+$/.test(h));(c||d)&&r.push({from:l,to:l+1,insert:f[0].
toUpperCase()})}}var Sp=/<!--\s*wizard-markdown:([A-Za-z0-9+/=_\-\s]+?)\s*-->/;function vp(n){let t=Sp.exec(String(n||""));if(!t)return null;try{let e=t[1].replace(/\s+/g,"").replace(/-/g,"+").replace(
/_/g,"/"),i=atob(e),s=new Uint8Array(i.length);for(let r=0;r<i.length;r++)s[r]=i.charCodeAt(r);return new TextDecoder("u\
tf-8",{fatal:!0}).decode(s)}catch{return null}}var xf=n=>{let t=(n.match(/\u00a0/g)||[]).length,e=n.length-t;return" ".repeat(
e+Math.round(t/3)*2)};function vf(n,t){let e=null;return n.split(`
`).map(i=>{let s=/^ {0,3}(`{3,}|~{3,})/.exec(i);if(s&&(!e||s[1][0]===e[0]&&s[1].length>=e.length))return e=e?null:s[1],i;
if(e)return i;let r=/^([ \u00a0]*)•[ \u00a0]+/.exec(i);if(r)return xf(r[1])+"- "+i.slice(r[0].length);let o=t&&/^([ \u00a0]*)(\d{1,9}[.)])[ \u00a0]+/.
exec(i);return o?xf(o[1])+o[2]+" "+i.slice(o[0].length):i}).join(`
`)}function Cp(n){let t=r=>/^\d{1,9}[.)] /.test(r)?"ol":/^- /.test(r)?"ul":null,e=[],i=null,s=!1;for(let r of n.split(`
`)){/^(`{3,}|~{3,})/.test(r)&&(s=!s);let o=s?null:t(r);i&&o&&i!==o&&e.push(""),e.push(r),i=o}return e.join(`
`)}var Sf=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]),go=new Set(
["script","style","head","title","template","noscript","button","svg","iframe","video","audio","select","textarea"]),Ap={
amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0",mdash:"\u2014",ndash:"\u2013",hellip:"\u2026",lsquo:"\u2018",rsquo:"\
\u2019",ldquo:"\u201C",rdquo:"\u201D",bull:"\u2022",middot:"\xB7",copy:"\xA9",reg:"\xAE",trade:"\u2122",times:"\xD7",euro:"\
\u20AC"};function Cf(n){return n.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(t,e)=>{if(e[0]==="#"){let i=e[1]==="x"||e[1]===
"X"?parseInt(e.slice(2),16):parseInt(e.slice(1),10);try{return String.fromCodePoint(i)}catch{return t}}return Ap[e.toLowerCase()]??
t})}var Mp=n=>{let t={};for(let e of n.matchAll(/([^\s=\/>"']+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))t[e[1].toLowerCase()]=
Cf(e[2]??e[3]??e[4]??"");return t};function Dp(n){let t={tag:"#root",attrs:{},children:[]},e=[t],i=()=>e[e.length-1],s=/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/\s*([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s=\/>"']+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g,
r=0,o,l=a=>{a&&i().children.push({text:Cf(a)})};for(;o=s.exec(n);)if(l(n.slice(r,o.index)),r=s.lastIndex,o[1]){let a=o[1].
toLowerCase(),f=e.map(h=>h.tag).lastIndexOf(a);f>0&&(e.length=f)}else if(o[2]){let a=o[2].toLowerCase(),f={tag:a,attrs:Mp(
o[3]||""),children:[]};if(a==="li"||a==="p"||a==="tr"||a==="td"||a==="th"){let h=a==="li"?["ul","ol"]:a==="tr"?["table",
"tbody","thead","tfoot"]:a==="p"?["div","li","td","th","blockquote","body"]:["tr","table"],c=a==="td"||a==="th"?["td","t\
h"]:[a];for(let u=e.length-1;u>0&&!h.includes(e[u].tag);u--)if(c.includes(e[u].tag)){e.length=u;break}}if(i().children.push(
f),go.has(a)&&!o[4]&&!Sf.has(a)){let h=new RegExp("</\\s*"+a+"\\s*>","i"),c=n.slice(r),u=h.exec(c);r=u?r+u.index+u[0].length:
n.length,s.lastIndex=r}else!o[4]&&!Sf.has(a)&&e.push(f)}return l(n.slice(r)),t}var ti="",kt="",Tp=new Set(["p","div","\
section","article","header","footer","main","nav","aside","figure","figcaption","address","dl","dt","dd","body","html","\
center","form","fieldset","details","summary"]),Lp=new Set(["p","figure","dl","details"]),Ep=/^(h[1-6]|strong|b|em|i|a|code|pre|ul|ol|li|table|blockquote|hr|del|s|strike)$/,
Op=n=>/white-space\s*:\s*(pre|pre-wrap|break-spaces)\b/i.test(n.attrs?.style||""),Bp=n=>/font-weight\s*:\s*(normal|[1-4]00)\b/i.
test(n.attrs?.style||""),ns=n=>n.text!==void 0?n.text:n.tag==="br"?`
`:go.has(n.tag)?"":n.children.map(ns).join(""),Ui=n=>n.replace(/[ \t]*[\u0001\u0002][\u0001\u0002 \t]*/g,t=>t.includes(kt)?
`

`:`
`).replace(/^\n+|\s+$/g,"").replace(/\n{3,}/g,`

`),mo=(n,t)=>{let e=/^(\s*)([\s\S]*?)(\s*)$/.exec(t);return e[2]?e[1]+n+e[2]+n+e[3]:t};function Pp(n){try{let t=new URL(
n);return/^(https?|mailto):$/.test(t.protocol)?t.href:null}catch{return null}}var Rp=n=>{let t="```";for(;n.includes(t);)
t+="`";return t};function _i(n,t){if(n.text!==void 0)return t.pre?n.text.replace(/\r\n?/g,`
`):n.text.replace(/[ \t\r\n\f]+/g," ");let e=n.tag,i=(l=t)=>n.children.map(a=>_i(a,l)).join("");if(go.has(e)||e==="img")
return"";if(e==="br")return t.pre?`
`:t.cell?" ":`
`;let s=t.pre||Op(n),r=s!==t.pre?{...t,pre:s}:t,o=/^h([1-6])$/.exec(e);if(o)return kt+"#".repeat(+o[1])+" "+i(r).replace(
/\s+/g," ").trim()+kt;switch(e){case"strong":case"b":return Bp(n)?i(r):mo("**",i(r));case"em":case"i":return mo("*",i(r));case"\
del":case"s":case"strike":return mo("~~",i(r));case"code":{if(t.pre||t.code)return ns(n);let l=ns(n).replace(/\n/g," ");
if(!l)return"";let a=(l.match(/`+/g)||[""]).reduce((h,c)=>Math.max(h,c.length),0)+1,f="`".repeat(a);return f+(l.startsWith(
"`")||l.endsWith("`")?" "+l+" ":l)+f}case"pre":{let l=ns(n).replace(/\r\n?/g,`
`).replace(/\n$/,""),a=Rp(l);return kt+a+`
`+l+`
`+a+kt}case"a":{let l=i(r),a=Pp(n.attrs.href||"");return!a||!l.trim()?l:"["+l.trim()+"]("+a.replace(/[ ()]/g,f=>encodeURIComponent(
f))+")"}case"hr":return kt+"---"+kt;case"blockquote":{let l=Ui(i({...r,cell:!1}));return kt+l.split(`
`).map(a=>a?"> "+a:">").join(`
`)+kt}case"ul":case"ol":{let l=Number.parseInt(n.attrs.start,10);Number.isFinite(l)||(l=1);let a=[];for(let h of n.children){
if(h.text!==void 0){h.text.trim()&&a.push(h.text.trim());continue}if(h.tag!=="li"){let g=Ui(_i(h,r));g&&a.push(g);continue}
let c=Number.parseInt(h.attrs.value,10);Number.isFinite(c)&&(l=c);let u=e==="ol"?l+++". ":"- ",d=" ".repeat(u.length),p=Ui(
h.children.map(g=>_i(g,{...r,li:!0})).join(""));a.push(u+p.split(`
`).map((g,y)=>y===0||!g?g:d+g).join(`
`))}let f=t.li?ti:kt;return f+a.join(`
`)+f}case"li":return ti+"- "+i(r)+ti;case"table":return kt+Ip(n,r)+kt;case"tr":case"thead":case"tbody":case"tfoot":return ti+
i(r)+ti;case"td":case"th":return" "+i({...r,cell:!0})+" "}if(Tp.has(e)){let l=Lp.has(e)?kt:ti;return l+i(r)+l}return i(r)}
function Ip(n,t){let e=[],i=f=>{for(let h of f.children||[])h.tag==="tr"?e.push(h):h.tag&&h.tag!=="table"&&i(h)};i(n);let s=e.
map(f=>f.children.filter(h=>h.tag==="td"||h.tag==="th")),r=Math.max(0,...s.map(f=>f.length));if(!r)return"";let o=f=>Ui(
_i({...f,tag:"span"},{...t,cell:!0})).replace(/\n+/g," ").replace(/\|/g,"\\|").trim(),l=f=>"| "+Array.from({length:r},(h,c)=>f[c]??
"").join(" | ")+" |",a=s[0].map(f=>{let h=(f.attrs.align||(/text-align\s*:\s*(\w+)/i.exec(f.attrs.style||"")||[])[1]||"").
toLowerCase();return h==="center"?":---:":h==="right"?"---:":h==="left"?":---":"---"});for(;a.length<r;)a.push("---");return[
l(s[0].map(o)),l(a),...s.slice(1).map(f=>l(f.map(o)))].join(`
`)}var Af=n=>!!n.tag&&(Ep.test(n.tag)||n.children.some(Af));function Np(n){let t=String(n||"").replace(/^[\s\S]*<!--StartFragment-->|<!--EndFragment-->[\s\S]*$/g,
""),e=Dp(t),i=Ui(_i(e,{pre:!1,cell:!1})).split(`
`).map(s=>s.replace(/[ \t]+$/,"")).join(`
`);return{markdown:Cp(vf(i,!0)).replace(/\u00a0/g," "),structured:Af(e)||/^[ \u00a0]*•[ \u00a0]/m.test(i)}}function Mf(n){
let t=l=>String(l||"").replace(/\r\n?/g,`
`),e=t(n?.markdown),i=String(n?.html||""),s=t(n?.text);if(e.trim())return e===s?null:e;let r=i?vp(i):null;if(r!=null){let l=t(
r);return l===s?null:l}if(i.trim()){let{markdown:l,structured:a}=Np(i);if(a&&l.trim())return l===s?null:l}if(!s)return null;
let o=vf(s,!1);return o===s?null:o}function bo(n){let t=[];if(!n)return t;for(let e of n.files||[])/^image\//.test(e.type)&&
t.push(e);if(!t.length){for(let e of n.items||[])if(e.kind==="file"&&/^image\//.test(e.type)){let i=e.getAsFile();i&&t.push(
i)}}return t}var Df=(n,t)=>n.length>0&&!String(t||"").trim();var ei=K.define(),ko=rt.define({create:()=>null,update(n,t){for(let e of t.effects)if(e.is(ei))return e.value===null?null:
Math.max(0,Math.min(e.value,t.newDoc.length));return n===null||!t.docChanged?n:t.changes.mapPos(n,-1)},provide:n=>R.decorations.
from(n,t=>t===null?V.none:V.set([V.widget({widget:new yo,side:1}).range(t)]))}),yo=class extends At{eq(){return!0}toDOM(){
let t=document.createElement("span");return t.className="cm-span-start",t.setAttribute("aria-label","Selection start"),t.
title="Selection starts here",t}ignoreEvent(){return!0}},ue=n=>n.field(ko,!1)??null;function Tf(n){let t=ue(n),e=n.selection.
main.head;return t===null?{effects:ei.of(e)}:{selection:C.range(t,e),effects:ei.of(null),userEvent:"select.span"}}var Lf=n=>ue(
n)===null?null:{effects:ei.of(null)};var Gi=K.define(),ss=class extends At{constructor(t,e){super(),this.item=t,this.options=e}eq(t){return this.item.kind===
"image"?t.item.kind==="image"&&this.item.raw===t.item.raw:JSON.stringify(this.item)===JSON.stringify(t.item)}toDOM(t){let e=this.
item;if(e.kind==="image"){let s=document.createElement("span");return s.className="cm-lp-image",s.append(this.options.renderImage(
e.raw)),s}if(e.kind==="wiki"){let s=document.createElement("button");return s.type="button",s.className="cm-lp-wiki",s.textContent=
e.label,s.setAttribute("aria-label","Open linked note "+e.label),s.onmousedown=r=>r.preventDefault(),s.onclick=r=>{r.preventDefault(),
this.options.onWiki(e.target)},s}let i=document.createElement("span");if(i.className="cm-lp-marker",e.kind==="task"){let s=document.
createElement("input");s.type="checkbox",s.checked=e.checked,s.setAttribute("aria-label",e.label||"Task"),s.onmousedown=
r=>r.preventDefault(),s.onchange=()=>{t.composing||t.dispatch({changes:{from:e.taskAt+1,to:e.taskAt+2,insert:s.checked?"\
x":" "},annotations:Y.userEvent.of("input.task")})},i.append(s)}else i.textContent=e.marker;return i}ignoreEvent(){return!0}},
wo=class extends At{constructor(t,e){super(),this.table=t,this.options=e,this.key=JSON.stringify([t.align,t.rows])}eq(t){
return this.key===t.key}get estimatedHeight(){return this.estimate??=bf(this.table,this.options.imageHeight)}toDOM(t){let e=this.
options.renderTable?this.options.renderTable(this.table):Hp(this.table);return e.classList.add("cm-lp-table"),e.addEventListener(
"mousedown",i=>{if(i.button!==0||i.target.closest("a,button,input"))return;i.preventDefault();let s=i.target.closest("[d\
ata-from]"),r=t.posAtDOM(e)+(s?Number(s.dataset.from):0);t.dispatch({selection:C.cursor(Math.min(r,t.state.doc.length)),
scrollIntoView:!0}),t.focus()}),e}ignoreEvent(){return!0}};function Hp(n){let t=document.createElement("div"),e=document.
createElement("table");for(let i of n.rows){let s=e.insertRow();i.cells.forEach((r,o)=>{let l=document.createElement(i.header?
"th":"td");l.textContent=r.text,l.dataset.from=r.from,n.align[o]&&(l.style.textAlign=n.align[o]),s.append(l)})}return t.
append(e),t}var rs=K.define(),Ef=rt.define({create:()=>!1,update(n,t){for(let e of t.effects)e.is(rs)&&(n=e.value);return n}}),
Of=(n,t)=>n.length===t.length&&n.every((e,i)=>e.from===t[i].from&&e.to===t[i].to),de=rt.define({create:n=>n.selection.ranges.
map(t=>({from:t.from,to:t.to})),update(n,t){let e=t.state.selection,i=t.effects.find(r=>r.is(rs));if(i&&(!i.value||!e.ranges.
every(r=>r.empty)))return n.length?[]:n;if(e.ranges.every(r=>r.empty)){let r=e.ranges.map(o=>({from:o.from,to:o.to}));return Of(
r,n)?n:r}if(!t.docChanged)return n;let s=n.map(r=>({from:t.changes.mapPos(r.from,-1),to:t.changes.mapPos(r.to,1)}));return Of(
s,n)?n:s}}),xo=n=>!!n.switchOn?.();function Fp(n){let t=e=>{if(!xo(n))return V.none;let i=e.field(Ef)?e.field(de):[];return V.
set(po(e.doc.toString(),i).filter(s=>!s.active).map(s=>V.replace({block:!0,widget:new wo(s,n)}).range(s.from,s.to)))};return[
Ef,de,R.focusChangeEffect.of((e,i)=>rs.of(i)),rt.define({create:t,update(e,i){return i.docChanged&&i.isUserEvent("input.\
type.compose")?e.map(i.changes):i.docChanged||i.startState.field(de)!==i.state.field(de)||i.effects.some(s=>s.is(rs)||s.
is(Gi))?t(i.state):e},provide:e=>R.decorations.from(e)})]}function Vp(n){return Kt.fromClass(class{constructor(t){this.decorations=
this.build(t)}update(t){if(t.view.composing){this.decorations=this.decorations.map(t.changes);return}let e=t.startState.
field(de,!1)!==t.state.field(de,!1);(t.docChanged||e||t.focusChanged||t.transactions.some(i=>i.effects.some(s=>s.is(Gi))))&&
(this.decorations=this.build(t.view))}build(t){let e=t.hasFocus?t.state.field(de,!1)||t.state.selection.ranges.map(r=>({
from:r.from,to:r.to})):[],i=is(t.state.doc.toString(),e,{on:xo(n),image:n.renderImage?n.isImage:null,imageOnCaret:!!n.pasteImagesOn?.()}),
s=[];for(let r of i.lines){let o=[...r.classes,...r.active?["cm-lp-active"]:[],...r.bullet?["cm-lp-bullet"]:[]],l={class:o.
join(" ")};r.indent!==void 0&&r.bullet&&(l.style=`--lp-indent:${Math.floor(r.indent/2)*22}px`),o.length&&s.push(V.line({
attributes:l}).range(r.from))}for(let r of i.marks)r.to>r.from&&s.push(V.mark({class:r.class,...r.href?{attributes:{"dat\
a-href":r.href}}:{}}).range(r.from,r.to));for(let r of i.replacements)r.kind==="image-after"?s.push(V.widget({widget:new ss(
{...r,kind:"image"},n),side:1}).range(r.from)):s.push(V.replace({widget:r.kind==="hide"?void 0:new ss(r,n)}).range(r.from,
r.to));return V.set(s,!0)}},{decorations:t=>t.decorations})}var Bf=n=>!n.shiftKey&&!n.altKey&&n.target.closest?.(".cm-lp\
-link[data-href]");function jm(n,t){let e=new Ze(""),i,s=new Map,r,o=()=>{clearTimeout(r);let m=()=>{if(i.dom.isConnected){
if(i.composing){r=setTimeout(m,60);return}B(),i.dispatch({effects:Gi.of(null)}),t.onChange(e.raw,!1)}};r=setTimeout(m,80)},
l=(m,x)=>{let v=m.clipboardData,P=i.state.selection;if(!v||P.ranges.every(j=>j.empty)||x&&i.state.readOnly)return!1;let A=i.
state.doc.toString(),O=i.hasFocus?i.state.field(de,!1)||[]:[],{replacements:H}=is(A,O,{on:xo(t),image:t.renderImage?t.isImage:
null}),F=P.ranges.filter(j=>!j.empty),q=F.map(j=>A.slice(j.from,j.to)).join(`
`),Z=F.map(j=>yf(A,j.from,j.to,H)).join(`
`),ht=j=>j.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br>"),wt=new TextEncoder().encode(
q),tt="";for(let j of wt)tt+=String.fromCharCode(j);return m.preventDefault(),v.clearData(),v.setData("text/plain",Z),v.
setData("text/markdown",q),v.setData("text/html","<!--wizard-markdown:"+btoa(tt)+"-->"+ht(Z)),x&&i.dispatch({changes:F.map(
j=>({from:j.from,to:j.to})),scrollIntoView:!0,userEvent:"delete.cut"}),!0},a=()=>{s.set(e.text,e.raw),s.size>160&&s.delete(
s.keys().next().value)},f=m=>{if(!m||i.composing)return!1;let x=i.state.doc.toString(),v=0,P=x.length,A=m.text.length;for(;v<
P&&v<A&&x[v]===m.text[v];)v++;for(;P>v&&A>v&&x[P-1]===m.text[A-1];)P--,A--;return i.dispatch({changes:{from:v,to:P,insert:m.
text.slice(v,A)},selection:C.range(m.start,m.end),annotations:Y.userEvent.of("input.format"),scrollIntoView:!0}),i.focus(),
!0},h=m=>{if(i.composing)return!1;if(m==="undo"||m==="redo")return i.focus(),(m==="undo"?Un:zi)(i);let x=i.state.selection.
main;return f(t.transform(i.state.doc.toString(),x.from,x.to,m))},c=m=>{if(i.composing)return!1;let x=(m<0?$r:Ur)(i);return i.
focus(),x},u=()=>{if(i.composing)return!1;let m=i.state.selection.main;if(is(i.state.doc.toString()).lines.find(A=>A.from<=
m.from&&A.to>=m.from)?.classes.includes("cm-lp-code"))return!1;if(f(t.continueList(i.state.doc.toString(),m.from,m.to)))
return!0;let v=i.state.doc.lineAt(m.from),P=/^[ \t]*/.exec(v.text.slice(0,m.from-v.from))[0];return i.dispatch(i.state.update(
i.state.replaceSelection(`
`+P),{scrollIntoView:!0,userEvent:"input"})),!0},d=()=>i.composing?!1:(i.dispatch({changes:{from:0,insert:`
`},selection:C.cursor(0),annotations:Y.userEvent.of("input")}),i.focus(),!0),p=[],g=-1e9,y=m=>{if(m.isUserEvent("input.p\
aste")||m.isUserEvent("input.drop")||Date.now()-g<100)return!0;if(!m.isUserEvent("input.type")||m.isUserEvent("input.typ\
e.compose"))return!1;let x=!1;return m.changes.iterChanges((v,P,A,O,H)=>{kf(H.toString())&&(x=!0)}),x},w=new Set,M=(m,x,v,P)=>{
if(!m.length||!t.onImages||!t.pasteImagesOn?.())return!1;let A={from:x,to:v};return w.add(A),t.onImages(m,{how:P,place(O){
return!w.delete(A)||!i.dom.isConnected?!1:(i.dispatch({changes:{from:A.from,to:A.to,insert:O},selection:C.cursor(A.from+
O.length),scrollIntoView:!0,annotations:[Y.userEvent.of("input.paste.image"),Kn.of("full")]}),!0)},drop(){w.delete(A)}}),
!0},L=(m,x,v)=>{if(i.composing||i.state.readOnly||!t.pasteImagesOn?.())return!1;let P=bo(x);if(!Df(P,x.getData?.("text/p\
lain")))return!1;let A=i.state.selection.main;return m.preventDefault(),M(P,A.from,A.to,v)},B=()=>{if(!p.length||i.composing)
return;let m=p;p=[];let x=i.state.doc.toString(),v=new Set,P=[];for(let A of m)for(let O of wf(x,A.from,A.to))v.has(O.from)||
(v.add(O.from),P.push(O));P.length&&i.dispatch({changes:P,annotations:[Y.userEvent.of("input.autocap"),Kn.of("full")]})},
k=[sh(),Ea(),R.lineWrapping,Ba("Start writing\u2026"),R.contentAttributes.of({"aria-label":"Live Preview editor",spellcheck:"\
true",autocorrect:"on",autocapitalize:"sentences"}),Vp(t),Fp(t),ko,yr.of([{key:"Tab",run:()=>h("indent"),shift:()=>h("ou\
tdent")},{key:"Enter",run:u},{key:"Mod-b",run:()=>h("bold")},{key:"Mod-i",run:()=>h("italic")},...lh,...Ph]),R.domEventHandlers(
{beforeinput(m){return!m.isComposing&&!i.composing&&m.cancelable&&["insertParagraph","insertLineBreak"].includes(m.inputType)&&
u()?(m.preventDefault(),!0):(["insertFromPaste","insertFromPasteAsQuotation","insertFromDrop","insertFromYank"].includes(
m.inputType)&&(g=Date.now()),m.cancelable&&m.dataTransfer&&["insertFromPaste","insertReplacementText","insertFromDrop"].
includes(m.inputType)?L(m,m.dataTransfer,"paste"):!1)},compositionend(){return o(),!1},paste(m){let x=m.clipboardData;if(!x||
i.composing||i.state.readOnly)return!1;if(L(m,x,"paste"))return!0;let v=null;try{v=Mf({markdown:x.getData("text/markdown"),
html:x.getData("text/html"),text:x.getData("text/plain")})}catch{v=null}return v===null?!1:(m.preventDefault(),i.dispatch(
i.state.update(i.state.replaceSelection(v),{scrollIntoView:!0,userEvent:"input.paste.markdown"})),!0)},copy(m){return l(
m,!1)},cut(m){return l(m,!0)},drop(m){if(i.composing||i.state.readOnly||!t.pasteImagesOn?.())return!1;let x=bo(m.dataTransfer);
if(!x.length)return!1;m.preventDefault();let v=i.posAtCoords({x:m.clientX,y:m.clientY})??i.state.selection.main.head;return M(
x,v,v,"drop")},mousedown(m){return m.button!==0||!Bf(m)?!1:(m.preventDefault(),!0)},click(m){let x=Bf(m);return!x||m.button!==
0?!1:(m.preventDefault(),t.onLink?.(x.dataset.href),!0)}}),R.updateListener.of(m=>{if(!t.keepCaretVisible||!i.hasFocus||
!(m.docChanged||m.selectionSet||m.geometryChanged)||!m.docChanged&&!i.state.selection.main.empty)return;let x=m.docChanged||
m.selectionSet;i.requestMeasure({key:"notes-caret-guard",read:v=>v.coordsAtPos(v.state.selection.main.head,-1)||v.coordsAtPos(
v.state.selection.main.head,1),write:v=>{v&&t.keepCaretVisible(v,x)}})}),R.updateListener.of(m=>{let x=ue(m.state);x===null!=
(ue(m.startState)===null)&&t.onSpanStart?.(x)}),R.updateListener.of(m=>{if(m.docChanged){a();for(let x of m.transactions)
if(x.docChanged){let v=x.newDoc.toString(),P=(x.isUserEvent("undo")||x.isUserEvent("redo"))&&s.get(v);if(P!==!1&&P!==void 0)
e=new Ze(P);else{let A=[];x.changes.iterChanges((O,H,F,q,Z)=>A.push({from:O,to:H,insert:Z.toString()})),e.apply(A)}}for(let x of m.
transactions)if(x.docChanged){p=p.map(v=>({from:x.changes.mapPos(v.from,-1),to:x.changes.mapPos(v.to,1)}));for(let v of w)
v.from=x.changes.mapPos(v.from,-1),v.to=Math.max(v.from,x.changes.mapPos(v.to,-1));x.isUserEvent("input")&&!x.isUserEvent(
"input.autocap")&&!x.isUserEvent("input.task")&&!y(x)&&x.changes.iterChangedRanges((v,P,A,O)=>{O>A&&p.push({from:A,to:O})})}
p.length&&!i.composing&&queueMicrotask(B),a(),t.onChange(e.raw,i.composing),i.composing&&o()}})];i=new R({parent:n,state:_.
create({doc:"",extensions:k})});let b=()=>{let m=i.observer.editContext;m&&(m.handlers.compositionend(),m.pendingContextChange=
null,m.reset(i.state))};return{view:i,format:h,moveLine:c,get value(){return e.raw},get composing(){return i.composing},
setValue(m){let x=ue(i.state)!==null;clearTimeout(r),w=new Set,e=new Ze(m),s=new Map,a(),i.setState(_.create({doc:e.text,
extensions:k})),b(),x&&t.onSpanStart?.(null)},get spanStart(){return ue(i.state)},markSpan(){if(i.composing)return null;
let m=Tf(i.state);i.dispatch({...m,scrollIntoView:!0}),i.focus();let x=i.state.selection.main;return m.selection?{from:x.
from,to:x.to,text:i.state.sliceDoc(x.from,x.to)}:{start:ue(i.state)}},spanAt(m){i.dispatch({effects:ei.of(m)})},clearSpan(){
let m=Lf(i.state);return m&&i.dispatch(m),!!m},caretRect(){return i.coordsAtPos(i.state.selection.main.head,-1)||i.coordsAtPos(
i.state.selection.main.head,1)},focus(){i.focus()},select(m,x=m){i.dispatch({selection:C.range(m,x),effects:Gi.of(null)}),
i.focus()},replace(m){return f(m)},addImages(m,x="paste"){let v=i.state.selection.main;return M(m,v.from,v.to,x)},lineAtTop:d,
redraw(){i.dispatch({effects:Gi.of(null)})},destroy(){clearTimeout(r),i.destroy()}}}export{R as EditorView,jm as createLiveEditor,de as revealed,gf as tableBlocks};
