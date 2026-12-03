/* LIVING TOMORROW — application state, interactions and render values */
import { DCLogic } from './runtime.js';
import { hx, mix, cl, rgb, kelvin, shader, BONE, TEX, MATS, SLOTS, mat, SCENES, scene, ROOMS, ROOM_ORDER, G, PROJECTS, HERO, boxFaces, makeLook, hexResolve } from './scene.js';

export class Component extends DCLogic {
 constructor(props){
  super(props);
  this.state={room:'living',mats:{floor:'oak',walls:'lime',joinery:'wal',stone:'calac',textile:'boucle'},slot:'floor',
   scene:'golden',intensity:.88,kelvin:2900,lamps:false,yaw:24,pitch:-20,view:'eye',fade:false,dragging:false,
   project:0,saved:[],nextNum:1,savedMsg:'',tx:0,ty:0,vw:1440,stageW:1000,stageH:640,
   menuOpen:false,vName:'',vEmail:'',vDay:'Friday',vTime:'18:40 · Golden',sent:false,vErr:''};
  this._raf=null;this._ro=null;this._drag=null;this._memo={};
  var self=this;
  this.setStage=function(el){
   if(self._ro){self._ro.disconnect();self._ro=null;}
   if(el&&typeof ResizeObserver!=='undefined'){
    self._ro=new ResizeObserver(function(en){var r=en[0].contentRect;if(Math.abs(r.width-self.state.stageW)>4||Math.abs(r.height-self.state.stageH)>4)self.setState({stageW:r.width,stageH:r.height});});
    self._ro.observe(el);
   }
  };
  this.onResize=function(){self.setState({vw:window.innerWidth});};
 }
 componentDidMount(){if(typeof window!=='undefined'){window.addEventListener('resize',this.onResize);this.onResize();}}
 componentWillUnmount(){if(typeof window!=='undefined')window.removeEventListener('resize',this.onResize);if(this._ro)this._ro.disconnect();if(this._raf)cancelAnimationFrame(this._raf);}

 memo(slot,key,fn){var m=this._memo[slot];if(m&&m.k===key)return m.v;var v=fn();this._memo[slot]={k:key,v:v};return v;}

 lightCtx(st){
  var sc=scene(st.scene);var kc=kelvin(st.kelvin);var I=st.intensity;
  var L=[kc[0]/255*I*.8,kc[1]/255*I*.8,kc[2]/255*I*.8];
  var a=0.5+0.6*I;var amb=[sc.amb[0]*a,sc.amb[1]*a,sc.amb[2]*a];
  if(st.lamps){amb=[amb[0]+.17,amb[1]+.11,amb[2]+.04];}
  return {sc:sc,L:L,amb:amb,shade:shader(L,amb,.92),lamps:st.lamps,I:I,kc:kc};
 }
 resolver(st){
  var M=st.mats;
  return function(b){
   var m=b.m;
   if(m.charAt(0)==='#')return {c:hx(m),tex:b.tex||'none'};
   if(MATS[m]){var o=mat(m,M[m]);return {c:hx(o.hex),tex:o.tex,glow:o.glow};}
   var t=hx(mat('textile',M.textile).hex);
   if(m==='rug')return {c:mix(t,BONE,.45),tex:'fabric'};
   if(m==='bedding')return {c:mix(t,[242,238,230],.78),tex:'fabric'};
   if(m==='metal')return {c:[46,44,42],tex:'metal'};
   if(m==='plinth')return {c:[218,212,202],tex:'plaster'};
   if(m==='lampshade')return {c:[226,214,194],tex:'fabric'};
   if(m==='art')return {c:[214,204,186],tex:'art'};
   return {c:BONE,tex:'none'};
  };
 }
 roomFaces(st){
  var lc=this.lightCtx(st);var sc=lc.sc;var R=ROOMS[st.room];var out=[];
  var ctx={shade:lc.shade,lamps:lc.lamps,resolve:this.resolver(st),glass:'rgba(180,200,210,.3)'};
  var look=makeLook(ctx);
  var shell=[
   {x:-12,z:-12,w:924,d:664,h:18,yb:-18,m:'floor',sides:'#1C1D1F'},
   {x:-12,z:-332,w:924,d:24,h:420,m:'walls',top:'cut'},
   {x:-462,z:-12,w:24,d:664,h:420,m:'walls',top:'cut'}];
  for(var i=0;i<shell.length;i++)boxFaces(shell[i],look,out);
  var W=R.win;var jo=hx(mat('joinery',st.mats.joinery).hex);var fr=rgb(lc.shade(jo,.85));
  var glowA=(sc.id==='night'||sc.id==='aurora')?.35:(.18+.25*lc.I);
  var skyGlow=sc.id==='noon'?'rgba(170,205,240,'+glowA.toFixed(2)+')':sc.id==='dawn'?'rgba(240,170,150,'+glowA.toFixed(2)+')':sc.id==='golden'?'rgba(255,170,90,'+glowA.toFixed(2)+')':sc.id==='aurora'?'rgba(60,200,150,'+glowA.toFixed(2)+')':'rgba(80,110,190,'+glowA.toFixed(2)+')';
  out.push({w:W.w,h:W.h,t:'translate3d('+W.x+'px,'+(-W.y)+'px,-319px) translate('+(-W.w/2)+'px,'+(-W.h/2)+'px)',c:'#000',
   img:'linear-gradient(90deg, transparent 0 calc(33.33% - 2px), '+fr+' calc(33.33% - 2px) calc(33.33% + 2px), transparent calc(33.33% + 2px) calc(66.66% - 2px), '+fr+' calc(66.66% - 2px) calc(66.66% + 2px), transparent calc(66.66% + 2px)), '+sc.sky,
   sz:'auto',glow:'inset 0 0 0 7px '+fr+', 0 0 90px 16px '+skyGlow});
  for(var j=0;j<R.boxes.length;j++)boxFaces(R.boxes[j],look,out);
  if(sc.shaft>0){
   var a=Math.min(.75,sc.shaft*(lc.I/sc.i)).toFixed(3);var k=lc.kc;
   if(sc.id==='aurora')k=[90,230,170];
   out.push({w:W.w,h:460,t:'translate3d('+W.x+'px,-4.5px,-90px) rotateX(90deg) skewX('+sc.skew+'deg) translate('+(-W.w/2)+'px,-230px)',c:'transparent',
    img:'linear-gradient(180deg, '+rgb(k,a)+' 0%, '+rgb(k,0)+' 100%)',sz:'auto',glow:'none'});
  }
  if(st.lamps){
   for(var q=0;q<R.boxes.length;q++){var b=R.boxes[q];if(!b.emit)continue;var wx=(b.gx||0)+b.x,wz=(b.gz||0)+b.z;
    out.push({w:440,h:440,t:'translate3d('+wx+'px,-5px,'+wz+'px) rotateX(90deg) translate(-220px,-220px)',c:'transparent',img:'radial-gradient(circle, rgba(255,186,110,.34) 0%, rgba(255,186,110,0) 62%)',sz:'auto',glow:'none'});
    if(wz<-200){out.push({w:360,h:360,t:'translate3d('+wx+'px,'+(-(b.yb||0)-40)+'px,-318px) translate(-180px,-180px)',c:'transparent',img:'radial-gradient(circle, rgba(255,190,120,.28) 0%, rgba(255,190,120,0) 62%)',sz:'auto',glow:'none'});}
   }
  }
  return out;
 }
 staticFaces(boxes,glass,k,I,amb){
  var kc=kelvin(k);var L=[kc[0]/255*I,kc[1]/255*I,kc[2]/255*I];
  var ctx={shade:shader(L,amb,.95),lamps:false,resolve:hexResolve,glass:glass};
  var look=makeLook(ctx);var out=[];
  for(var i=0;i<boxes.length;i++)boxFaces(boxes[i],look,out);
  return out;
 }

 setRoom(id){
  var self=this;if(id===this.state.room)return;
  this.setState({fade:true});
  setTimeout(function(){self.setState({room:id,fade:false});},320);
 }
 pickScene(id){var s=scene(id);this.setState({scene:id,intensity:s.i,kelvin:s.k,lamps:s.lamps});}
 applyPreset(p){var s=scene(p.scene);var self=this;this.setState({fade:true});
  setTimeout(function(){self.setState({room:p.room,mats:Object.assign({},p.mats),scene:p.scene,intensity:s.i,kelvin:s.k,lamps:s.lamps,fade:false});},320);}

 renderVals(){
  var self=this,st=this.state;var accent=this.props.accent??'#C8FF4D';
  var lc=this.lightCtx(st);var sc=lc.sc;var R=ROOMS[st.room];

  /* hero */
  var hs=st.vw>=1000?.5:st.vw>=640?.42:.3;
  var heroFaces=this.memo('hero','h',function(){return self.staticFaces(HERO,'rgba(255,198,135,.46)',3300,.85,[.36,.33,.34]);});
  var heroT='scale3d('+hs+','+hs+','+hs+') rotateX('+(-20-st.ty*12).toFixed(2)+'deg) rotateY('+(st.tx*28).toFixed(2)+'deg)';
  var heroMove=function(e){var r=e.currentTarget.getBoundingClientRect();var nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
   if(self._raf)return;self._raf=requestAnimationFrame(function(){self._raf=null;if(Math.abs(nx-self.state.tx)>.01||Math.abs(ny-self.state.ty)>.01)self.setState({tx:nx,ty:ny});});};

  /* marquee */
  var marquee=[];for(var mq=0;mq<2;mq++){PROJECTS.forEach(function(p){marquee.push({name:p.name,place:p.place});});}

  /* residences */
  var P=PROJECTS[st.project];
  var projItems=PROJECTS.map(function(p,i){var on=i===st.project;return {num:'0'+(i+1),name:p.name,place:p.place,pressed:on,
   bg:on?'#1E1A15':'transparent',fg:on?'#F4EFE6':'#1E1A15',pad:on?16:16,pick:function(){self.setState({project:i});}};});
  var ps=Math.max(.34,Math.min(.66,st.vw/2000))*P.scale;
  var projFaces=this.memo('proj',st.project,function(){return self.staticFaces(P.boxes,'rgba(160,190,205,.34)',5200,.78,[.42,.43,.47]);});
  var proj={num:'0'+(st.project+1),name:P.name,place:P.place,coords:P.coords,year:P.year,climate:P.climate,program:P.program,levels:P.levels,strategy:P.strategy,concept:P.concept,ground:P.ground,
   roomLabel:ROOMS[P.preset.room].label.toLowerCase(),alt:'Rotating massing model of '+P.name,
   materials:P.materials.map(function(m){return {name:m[0],c:m[1]};})};
  var projT='scale3d('+ps.toFixed(3)+','+ps.toFixed(3)+','+ps.toFixed(3)+') rotateX(-24deg)';
  var projLift='translate3d(0px,'+P.lift+'px,0px)';

  /* rooms gateway (plans) */
  var roomCards=ROOM_ORDER.map(function(id,i){var Rm=ROOMS[id];var s=.2;var on=id===st.room;
   var plan=[{l:0,t:0,w:924*s,h:24*s,bg:'#1E1A15',bd:'#1E1A15',r:'0'},{l:0,t:0,w:24*s,h:664*s,bg:'#1E1A15',bd:'#1E1A15',r:'0'},
    {l:(Rm.win.x-Rm.win.w/2+474)*s,t:0,w:Rm.win.w*s,h:24*s,bg:'#8FB4D9',bd:'#0C0D0E',r:'0'}];
   Rm.boxes.forEach(function(b){if(b.w<8&&b.d<8)return;if((b.yb||0)>140&&!b.emit)return;var x=(b.gx||0)+b.x,z=(b.gz||0)+b.z;
    plan.push({l:(x-b.w/2+474)*s,t:(z-b.d/2+344)*s,w:b.w*s,h:b.d*s,bg:b.emit?accent:'transparent',bd:b.emit?'#1E1A15':'rgba(30,26,21,.6)',r:b.emit?'50%':'0'});});
   plan.forEach(function(q){q.l=q.l.toFixed(1);q.t=q.t.toFixed(1);q.w=Math.max(2,q.w).toFixed(1);q.h=Math.max(2,q.h).toFixed(1);});
   return {num:'0'+(i+1),title:Rm.title,desc:Rm.desc,plan:plan,pw:(924*s).toFixed(0),ph:(664*s).toFixed(0),
    border:on?'#1E1A15':'rgba(30,26,21,.12)',bg:on?'#FFFFFF':'#FBF8F2',pick:function(){self.setRoom(id);}};});

  /* atelier */
  var key=JSON.stringify([st.room,st.mats,st.scene,st.intensity,st.kelvin,st.lamps]);
  var faces=this.memo('room',key,function(){return self.roomFaces(st);});
  var s=Math.max(.3,Math.min(st.stageW/1250,st.stageH/820));
  var camT='scale3d('+s.toFixed(3)+','+s.toFixed(3)+','+s.toFixed(3)+') rotateX('+st.pitch+'deg) rotateY('+st.yaw+'deg) translate3d(0px,200px,0px)';
  var roomTabs=ROOM_ORDER.map(function(id){var on=id===st.room;return {label:ROOMS[id].label,pressed:on,bg:on?'#EDEBE6':'transparent',fg:on?'#0C0D0E':'#EDEBE6',pick:function(){self.setRoom(id);}};});
  var VIEWS=[{id:'eye',label:'Eye level',p:-12,y:22},{id:'elev',label:'Elevated',p:-30,y:34},{id:'plan',label:'Plan',p:-84,y:0}];
  var viewBtns=VIEWS.map(function(v){var on=st.view===v.id;return {label:v.label,pressed:on,bg:on?'#EDEBE6':'transparent',fg:on?'#0C0D0E':'#EDEBE6',pick:function(){self.setState({view:v.id,pitch:v.p,yaw:v.y});}};});
  var dragStart=function(e){self._drag={x:e.clientX,y:e.clientY,yaw:self.state.yaw,pitch:self.state.pitch};self.setState({dragging:true});};
  var dragMove=function(e){if(!self._drag)return;var d=self._drag;var ny=Math.max(-50,Math.min(60,Math.round(d.yaw+(e.clientX-d.x)*.25)));var np=Math.max(-86,Math.min(-4,Math.round(d.pitch-(e.clientY-d.y)*.2)));
   if(ny!==self.state.yaw||np!==self.state.pitch)self.setState({yaw:ny,pitch:np,view:'custom'});};
  var dragEnd=function(){if(self._drag){self._drag=null;self.setState({dragging:false});}};

  var tex=function(o,f){var T=TEX[o.tex]||TEX.none;var c=lc.shade(hx(o.hex),f);if(o.glow&&st.lamps)c=mix(c,[255,206,140],.55);return {c:rgb(c),img:T.img,sz:T.sz};};
  var slotTabs=SLOTS.map(function(sl){var on=sl.id===st.slot;var t=tex(mat(sl.id,st.mats[sl.id]),1);return {label:sl.label,pressed:on,c:t.c,img:t.img,sz:t.sz,
   border:on?accent:'rgba(237,235,230,.14)',bg:on?'rgba(237,235,230,.06)':'transparent',pick:function(){self.setState({slot:sl.id});}};});
  var options=MATS[st.slot].map(function(o){var on=st.mats[st.slot]===o.id;var t=tex(o,1);return {name:o.name,pressed:on,c:t.c,img:t.img,sz:t.sz,
   ring:on?'0 0 0 2px #111214, 0 0 0 4px '+accent:'inset 0 0 0 1px rgba(255,255,255,.12)',fg:on?'#EDEBE6':'#A9A69F',
   pick:function(){var m=Object.assign({},self.state.mats);m[self.state.slot]=o.id;self.setState({mats:m});}};});
  var dm=mat(st.slot,st.mats[st.slot]);var dt=tex(dm,1);
  var slotLabel='';SLOTS.forEach(function(sl){if(sl.id===st.slot)slotLabel=sl.label;});
  var detail={slot:slotLabel,name:dm.name,finish:dm.finish,note:dm.note,c:dt.c,img:dt.img,sz:dt.sz};
  var sceneBtns=SCENES.map(function(x){var on=x.id===st.scene;return {name:x.name,sky:x.sky,pressed:on,fg:on?'#EDEBE6':'#A9A69F',
   ring:on?'0 0 0 2px #111214, 0 0 0 4px '+accent:'inset 0 0 0 1px rgba(255,255,255,.12)',pick:function(){self.pickScene(x.id);}};});
  var BOARD=[{l:'6%',t:'16%',w:'50%',h:'62%',r:-5,z:1},{l:'44%',t:'10%',w:'40%',h:'48%',r:4,z:2},{l:'30%',t:'50%',w:'32%',h:'40%',r:-2,z:3},{l:'62%',t:'52%',w:'28%',h:'36%',r:7,z:4},{l:'10%',t:'62%',w:'22%',h:'28%',r:3,z:5}];
  var board=SLOTS.map(function(sl,i){var o=mat(sl.id,st.mats[sl.id]);var t=tex(o,1);var B=BOARD[i];return {l:B.l,t:B.t,w:B.w,h:B.h,r:B.r,z:B.z,c:t.c,img:t.img,sz:t.sz,label:o.name};});
  var specRows=SLOTS.map(function(sl){var o=mat(sl.id,st.mats[sl.id]);return {slot:sl.label,name:o.name,finish:o.finish};});

  var save=function(){var c={num:('0'+self.state.nextNum).slice(-2),room:self.state.room,mats:Object.assign({},self.state.mats),scene:self.state.scene,intensity:self.state.intensity,kelvin:self.state.kelvin,lamps:self.state.lamps,id:Date.now()};
   self.setState({saved:[c].concat(self.state.saved).slice(0,12),nextNum:self.state.nextNum+1,savedMsg:'Saved as composition '+c.num+' — see “Your residence”.'});};
  var surprise=function(){var m={};SLOTS.forEach(function(sl){var l=MATS[sl.id];m[sl.id]=l[Math.floor(Math.random()*l.length)].id;});var x=SCENES[Math.floor(Math.random()*SCENES.length)];
   self.setState({mats:m,scene:x.id,intensity:x.i,kelvin:x.k,lamps:x.lamps,savedMsg:''});};

  /* light studies */
  var studies=SCENES.map(function(x){var on=x.id===st.scene;return {name:x.name,time:x.time,k:x.k,desc:x.desc,sky:x.sky,state:x.lamps?'lamps on':'daylight',border:on?accent:'rgba(30,26,21,.08)',pick:function(){self.pickScene(x.id);}};});

  /* collection */
  var saved=st.saved.map(function(c){var s2=scene(c.scene);var kc=kelvin(c.kelvin);var L=[kc[0]/255*c.intensity*.8,kc[1]/255*c.intensity*.8,kc[2]/255*c.intensity*.8];var a=.5+.6*c.intensity;var amb=[s2.amb[0]*a,s2.amb[1]*a,s2.amb[2]*a];if(c.lamps)amb=[amb[0]+.17,amb[1]+.11,amb[2]+.04];var sh=shader(L,amb,.92);
   var chips=SLOTS.map(function(sl){var o=mat(sl.id,c.mats[sl.id]);var T=TEX[o.tex]||TEX.none;var col=sh(hx(o.hex),1);if(o.glow&&c.lamps)col=mix(col,[255,206,140],.55);return {c:rgb(col),img:T.img,sz:T.sz};});
   var names=SLOTS.map(function(sl){return mat(sl.id,c.mats[sl.id]).name;});
   return {num:c.num,sky:s2.sky,chips:chips,title:ROOMS[c.room].title,summary:s2.name+' · '+c.kelvin+' K · '+names[0]+', '+names[1]+', '+names[4],
    restore:function(){var cur=self.state;self.setState({fade:cur.room!==c.room});var go=function(){self.setState({room:c.room,mats:Object.assign({},c.mats),scene:c.scene,intensity:c.intensity,kelvin:c.kelvin,lamps:c.lamps,fade:false});};if(cur.room!==c.room)setTimeout(go,320);else go();},
    remove:function(){self.setState({saved:self.state.saved.filter(function(z){return z.id!==c.id;})});}};});

  /* visit */
  var days=['Thursday','Friday','Saturday'].map(function(d){var on=st.vDay===d;return {label:d,pressed:on,bg:on?'#F4EFE6':'transparent',fg:on?'#171310':'#F4EFE6',pick:function(){self.setState({vDay:d});}};});
  var times=['10:00 · Morning','14:00 · Noon','18:40 · Golden'].map(function(d){var on=st.vTime===d;return {label:d,pressed:on,bg:on?'#F4EFE6':'transparent',fg:on?'#171310':'#F4EFE6',pick:function(){self.setState({vTime:d});}};});
  var n=st.saved.length;
  var sentLine='A host will write to '+st.vEmail+' to confirm '+st.vDay+' at '+st.vTime.split(' · ')[0]+'. '+(n?('Your '+n+' saved composition'+(n>1?'s':'')+' will be lit and waiting.'):'Save compositions in the Atelier before you come and we will prepare them for you.');

  return {
   accent:accent,savedCount:n,menuOpen:st.menuOpen,menuCls:st.menuOpen?'open':'',toggleMenu:function(){self.setState({menuOpen:!self.state.menuOpen});},closeMenu:function(){if(self.state.menuOpen)self.setState({menuOpen:false});},
   heroFaces:heroFaces,heroT:heroT,heroMove:heroMove,marquee:marquee,
   projItems:projItems,proj:proj,projFaces:projFaces,projT:projT,projLift:projLift,
   projPrev:function(){self.setState({project:(self.state.project+PROJECTS.length-1)%PROJECTS.length});},
   projNext:function(){self.setState({project:(self.state.project+1)%PROJECTS.length});},
   enterProject:function(){self.applyPreset(PROJECTS[self.state.project].preset);},
   roomCards:roomCards,
   roomTabs:roomTabs,roomTitle:R.title,roomDesc:R.desc,faces:faces,camT:camT,camTr:st.dragging?'none':'transform 1s cubic-bezier(.2,.7,.1,1)',
   roomOpacity:st.fade?0:1,stageBg:sc.stage,stageCursor:st.dragging?'grabbing':'grab',setStage:this.setStage,
   stageAlt:R.title+' rendered in '+mat('floor',st.mats.floor).name+', '+mat('walls',st.mats.walls).name+' and '+mat('textile',st.mats.textile).name+', lit for '+sc.name.toLowerCase(),
   sceneLine:sc.name+' · '+sc.time+' · '+st.kelvin+' K',sceneTime:sc.time+' — '+sc.name,
   dragStart:dragStart,dragMove:dragMove,dragEnd:dragEnd,viewBtns:viewBtns,
   yawVal:st.yaw,onYaw:function(e){self.setState({yaw:Number(e.target.value),view:'custom'});},
   slotTabs:slotTabs,options:options,detail:detail,sceneBtns:sceneBtns,
   intensityVal:Math.round(st.intensity*100),intensityPct:Math.round(st.intensity*100),onIntensity:function(e){self.setState({intensity:Number(e.target.value)/100});},
   kelvinVal:st.kelvin,onKelvin:function(e){self.setState({kelvin:Number(e.target.value)});},
   toggleLamps:function(){self.setState({lamps:!self.state.lamps});},lampsPressed:st.lamps,lampsLabel:st.lamps?'ON':'OFF',
   lampsBg:st.lamps?'rgba(255,190,110,.14)':'transparent',lampsBorder:st.lamps?'rgba(255,190,110,.6)':'rgba(237,235,230,.2)',lampsFg:st.lamps?'#FFC98A':'#A9A69F',
   board:board,specRows:specRows,save:save,surprise:surprise,savedMsg:st.savedMsg,
   studies:studies,
   saved:saved,hasSaved:n>0,noSaved:n===0,
   vName:st.vName,vEmail:st.vEmail,onVName:function(e){self.setState({vName:e.target.value,vErr:''});},onVEmail:function(e){self.setState({vEmail:e.target.value,vErr:''});},
   days:days,times:times,vErr:st.vErr,sent:st.sent,notSent:!st.sent,sentLine:sentLine,
   submitVisit:function(){var nm=self.state.vName.trim(),em=self.state.vEmail.trim();
    if(!nm){self.setState({vErr:'Please add your name.'});return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){self.setState({vErr:'Please add a valid email address.'});return;}
    self.setState({sent:true,vErr:''});},
   resetVisit:function(){self.setState({sent:false});}
  };
 }
}
