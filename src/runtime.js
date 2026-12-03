/* Minimal standalone runtime for the LIVING TOMORROW template */

class DCLogic{constructor(props){this.props=props||{};this.state={};this.__q=false;}
 setState(p){var u=typeof p==='function'?p(this.state,this.props):p;this.state=Object.assign({},this.state,u);this.__schedule();}
 forceUpdate(){this.__schedule();}
 __schedule(){if(this.__q)return;this.__q=true;var s=this;Promise.resolve().then(function(){s.__q=false;s.__render();});}}
export { DCLogic };
var HOLE=/\{\{\s*([^}]+?)\s*\}\}/g, WHOLE=/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
function look(scope,path){if(path==='true')return true;if(path==='false')return false;if(path==='null')return null;
 if(/^-?\d+(\.\d+)?$/.test(path))return Number(path);var parts=path.split('.'),v=scope;
 for(var i=0;i<parts.length;i++){if(v==null)return undefined;v=v[parts[i]];}return v;}
function interp(str,scope){return str.replace(HOLE,function(_,p){var v=look(scope,p);return v==null?'':String(v);});}
var EVT={onclick:'click',onchange:'input',oninput:'input',onmousemove:'mousemove',onpointerdown:'pointerdown',onpointermove:'pointermove',onpointerup:'pointerup',onpointerleave:'pointerleave',onsubmit:'submit',onkeydown:'keydown'};
function build(node,scope,out){
 if(node.nodeType===3){var t=node.nodeValue;out.push(document.createTextNode(t.indexOf('{{')>=0?interp(t,scope):t));return;}
 if(node.nodeType!==1)return;
 var tag=node.localName;
 if(tag==='sc-for'){var list=look(scope,(node.getAttribute('list').match(WHOLE)||[])[1])||[];var as=node.getAttribute('as')||'item';
  for(var i=0;i<list.length;i++){var sc=Object.create(scope);sc[as]=list[i];sc.$index=i;kids(node,sc,out);}return;}
 if(tag==='sc-if'){var m=(node.getAttribute('value')||'').match(WHOLE);if(m&&look(scope,m[1]))kids(node,scope,out);return;}
 var el=node.namespaceURI&&node.namespaceURI!=='http://www.w3.org/1999/xhtml'?document.createElementNS(node.namespaceURI,node.tagName):document.createElement(tag);
 for(var a=0;a<node.attributes.length;a++){var at=node.attributes[a],n=at.name,v=at.value;
  if(n.indexOf('hint-')===0)continue;
  var w=v.match(WHOLE),ln=n.toLowerCase();
  if(EVT[ln]){var fn=w?look(scope,w[1]):null;if(typeof fn==='function'){(el.__h||(el.__h={}))[EVT[ln]]=fn;}continue;}
  if(ln==='ref'){var rf=w?look(scope,w[1]):null;if(typeof rf==='function')el.__ref=rf;continue;}
  var val=w?look(scope,w[1]):(v.indexOf('{{')>=0?interp(v,scope):v);
  if(val===false||val==null){if(/^aria-/.test(n))el.setAttribute(n,'false');continue;}
  el.setAttribute(n,val===true?(/^aria-/.test(n)?'true':''):String(val));}
 var ch=[];kids(node,scope,ch);for(var c=0;c<ch.length;c++)el.appendChild(ch[c]);
 out.push(el);}
function kids(node,scope,out){var src=node.content||node;for(var c=src.firstChild;c;c=c.nextSibling)build(c,scope,out);}
function bindEvents(live,h){live.__h=h||null;if(!h)return;live.__bound=live.__bound||{};
 for(var k in h){if(!live.__bound[k]){live.__bound[k]=true;(function(type){live.addEventListener(type,function(e){var f=live.__h&&live.__h[type];if(f)f(e);});})(k);}}}
function finish(live,fresh){bindEvents(live,fresh.__h);if(fresh.__ref&&live.__refFn!==fresh.__ref){live.__refFn=fresh.__ref;fresh.__ref(live);}
 var c1=live.childNodes,c2=fresh.childNodes;}
function adopt(fresh){/* attach events/refs on a freshly inserted subtree */
 if(fresh.nodeType!==1)return;if(fresh.__h)bindEvents(fresh,fresh.__h);if(fresh.__ref){fresh.__refFn=fresh.__ref;fresh.__ref(fresh);}
 for(var c=fresh.firstChild;c;c=c.nextSibling)adopt(c);}
function patch(live,fresh){
 if(live.nodeType!==fresh.nodeType||live.nodeName!==fresh.nodeName){live.parentNode.replaceChild(fresh,live);adopt(fresh);return;}
 if(live.nodeType===3){if(live.nodeValue!==fresh.nodeValue)live.nodeValue=fresh.nodeValue;return;}
 var i,a;
 for(i=live.attributes.length-1;i>=0;i--){a=live.attributes[i].name;if(!fresh.hasAttribute(a))live.removeAttribute(a);}
 for(i=0;i<fresh.attributes.length;i++){a=fresh.attributes[i];if(live.getAttribute(a.name)!==a.value)live.setAttribute(a.name,a.value);}
 if(live.nodeName==='INPUT'&&fresh.hasAttribute('value')){var nv=fresh.getAttribute('value');if(live.value!==nv&&!(document.activeElement===live&&live.type!=='range'))live.value=nv;if(live.type==='range'&&live.value!==nv)live.value=nv;}
 bindEvents(live,fresh.__h);
 if(fresh.__ref&&live.__refFn!==fresh.__ref){live.__refFn=fresh.__ref;fresh.__ref(live);}
 var L=live.childNodes,F=Array.prototype.slice.call(fresh.childNodes);
 for(i=0;i<F.length;i++){if(i<L.length)patch(L[i],F[i]);else{live.appendChild(F[i]);adopt(F[i]);}}
 while(L.length>F.length)live.removeChild(L[L.length-1]);}
export function mount(Comp,tpl,root,props){
 var c=new Comp(props);var first=true;
 c.__render=function(){var vals=c.renderVals();var out=[];kids(tpl,vals,out);
  var holder=document.createElement('div');out.forEach(function(n){holder.appendChild(n);});
  if(first){first=false;while(holder.firstChild){var n=holder.firstChild;root.appendChild(n);adopt(n);}if(c.componentDidMount)c.componentDidMount();}
  else patch(root,(function(){var r=root.cloneNode(false);while(holder.firstChild)r.appendChild(holder.firstChild);return r;})());};
 c.__render();return c;}

