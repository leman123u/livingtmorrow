/* LIVING TOMORROW — materials, light scenes, rooms, residences and 3D geometry helpers */
/* ---------- colour + light helpers ---------- */
function hx(h){h=String(h).replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];}
function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function cl(v){return Math.max(0,Math.min(255,Math.round(v)));}
function rgb(c,a){return a==null?'rgb('+cl(c[0])+','+cl(c[1])+','+cl(c[2])+')':'rgba('+cl(c[0])+','+cl(c[1])+','+cl(c[2])+','+a+')';}
function kelvin(k){var t=k/100,r,g,b;if(t<=66){r=255;g=99.4708*Math.log(t)-161.1196;b=t<=19?0:138.5177*Math.log(t-10)-305.0448;}else{r=329.6987*Math.pow(t-60,-0.1332);g=288.1222*Math.pow(t-60,-0.0755);b=255;}return [Math.max(0,Math.min(255,r)),Math.max(0,Math.min(255,g)),Math.max(0,Math.min(255,b))];}
function shader(L,amb,gain){return function(c,f){return [c[0]*(amb[0]+L[0]*f)*gain,c[1]*(amb[1]+L[1]*f)*gain,c[2]*(amb[2]+L[2]*f)*gain];};}

var BONE=[236,232,224];
var TEX={
none:{img:'none',sz:'auto'},
planks:{img:'repeating-linear-gradient(90deg, rgba(0,0,0,.22) 0 1px, transparent 1px 64px), repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 9px, transparent 9px 21px), repeating-linear-gradient(0deg, rgba(0,0,0,.10) 0 1px, transparent 1px 190px)',sz:'auto'},
wood:{img:'repeating-linear-gradient(90deg, rgba(0,0,0,.10) 0 1px, transparent 1px 17px), repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 5px, transparent 5px 11px)',sz:'auto'},
fluted:{img:'repeating-linear-gradient(90deg, rgba(0,0,0,.30) 0 2px, rgba(255,255,255,.08) 2px 6px, transparent 6px 14px)',sz:'auto'},
stone:{img:'repeating-linear-gradient(0deg, rgba(255,255,255,.09) 0 2px, transparent 2px 11px), repeating-linear-gradient(0deg, rgba(0,0,0,.07) 0 1px, transparent 1px 27px), linear-gradient(90deg, rgba(0,0,0,.14) 0 1px, transparent 1px)',sz:'auto, auto, 180px 100%'},
tiles:{img:'linear-gradient(90deg, rgba(0,0,0,.35) 0 1px, transparent 1px), linear-gradient(0deg, rgba(0,0,0,.35) 0 1px, transparent 1px), radial-gradient(ellipse at 30% 30%, rgba(255,255,255,.07), transparent 70%)',sz:'150px 150px, 150px 150px, 150px 150px'},
terrazzo:{img:'radial-gradient(circle at 20% 30%, rgba(60,50,40,.5) 0 2px, transparent 3px), radial-gradient(circle at 70% 65%, rgba(255,255,255,.65) 0 2.5px, transparent 3.5px), radial-gradient(circle at 45% 85%, rgba(160,80,50,.5) 0 3px, transparent 4px), radial-gradient(circle at 85% 15%, rgba(90,110,100,.5) 0 2px, transparent 3px)',sz:'34px 34px, 41px 41px, 53px 53px, 29px 29px'},
plaster:{img:'radial-gradient(ellipse at 25% 20%, rgba(255,255,255,.12), transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(0,0,0,.10), transparent 50%)',sz:'auto'},
concrete:{img:'radial-gradient(circle, rgba(0,0,0,.32) 0 2px, transparent 3px), linear-gradient(0deg, rgba(0,0,0,.14) 0 1px, transparent 1px), repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 3px, transparent 3px 13px)',sz:'120px 60px, 100% 60px, auto'},
strata:{img:'repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 3px, transparent 3px 11px, rgba(255,255,255,.08) 11px 16px, transparent 16px 31px)',sz:'auto'},
onyx:{img:'linear-gradient(115deg, transparent 0 38%, rgba(255,255,255,.28) 41%, transparent 45% 66%, rgba(120,70,20,.2) 70%, transparent 74%), linear-gradient(65deg, transparent 0 55%, rgba(255,255,255,.2) 57%, transparent 60%)',sz:'auto'},
veins:{img:'linear-gradient(120deg, transparent 0 30%, rgba(255,255,255,.24) 32%, transparent 34% 60%, rgba(255,255,255,.13) 61%, transparent 63%), linear-gradient(40deg, transparent 0 70%, rgba(255,255,255,.16) 71%, transparent 73%)',sz:'auto'},
darkveins:{img:'linear-gradient(120deg, transparent 0 30%, rgba(90,80,70,.28) 32%, transparent 34% 60%, rgba(120,100,80,.18) 61%, transparent 63%), linear-gradient(40deg, transparent 0 70%, rgba(90,80,70,.2) 71%, transparent 73%)',sz:'auto'},
fabric:{img:'repeating-linear-gradient(45deg, rgba(255,255,255,.07) 0 2px, transparent 2px 5px), repeating-linear-gradient(-45deg, rgba(0,0,0,.07) 0 2px, transparent 2px 5px)',sz:'auto'},
boucle:{img:'radial-gradient(circle, rgba(255,255,255,.4) 0 1px, transparent 1.5px), radial-gradient(circle, rgba(0,0,0,.14) 0 1px, transparent 1.5px)',sz:'5px 5px, 7px 7px'},
leather:{img:'radial-gradient(ellipse at 30% 25%, rgba(255,255,255,.18), transparent 60%)',sz:'auto'},
metal:{img:'linear-gradient(100deg, rgba(255,255,255,0) 0 30%, rgba(255,255,255,.2) 45%, rgba(255,255,255,0) 60%), repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 1px, transparent 1px 3px)',sz:'auto'},
water:{img:'repeating-linear-gradient(0deg, rgba(255,255,255,.10) 0 1px, transparent 1px 14px), linear-gradient(135deg, rgba(255,255,255,.12), transparent 60%)',sz:'auto'},
grass:{img:'radial-gradient(circle, rgba(255,255,255,.12) 0 2px, transparent 3px), radial-gradient(circle, rgba(0,0,0,.2) 0 3px, transparent 4px)',sz:'11px 11px, 17px 17px'},
lattice:{img:'radial-gradient(circle, rgba(20,10,5,.6) 0 4px, transparent 5px)',sz:'18px 18px'},
art:{img:'radial-gradient(circle at 38% 46%, rgba(26,26,28,.9) 0 17%, transparent 18%), linear-gradient(90deg, transparent 0 64%, rgba(170,80,50,.75) 64% 71%, transparent 71%), linear-gradient(0deg, transparent 0 18%, rgba(26,26,28,.5) 18% 19%, transparent 19%)',sz:'auto'},
glass:{img:'linear-gradient(135deg, rgba(255,255,255,.30), rgba(255,255,255,0) 45%, rgba(255,255,255,.12) 70%, rgba(255,255,255,0))',sz:'auto'}
};

var MATS={
floor:[
{id:'oak',name:'Smoked oak',finish:'Wide plank, hand-oiled',note:'Warm and quiet underfoot; deepens as the light lowers.',hex:'#6E5039',tex:'planks'},
{id:'trav',name:'Travertine',finish:'Honed, vein-cut',note:'A porous stone that holds the colour of the hour.',hex:'#CBB699',tex:'stone'},
{id:'terr',name:'Terrazzo',finish:'Poured, cream aggregate',note:'Seamless and cool; its flecks catch low sun.',hex:'#D6D0C4',tex:'terrazzo'},
{id:'bas',name:'Basalt',finish:'Flamed, large format',note:'Volcanic and absorbent; makes every light feel deliberate.',hex:'#3B3C3E',tex:'tiles'}],
walls:[
{id:'lime',name:'Lime plaster',finish:'Hand-troweled',note:'Breathes and diffuses; the softest bounce light there is.',hex:'#E4DDD1',tex:'plaster'},
{id:'conc',name:'Board concrete',finish:'Fair-faced',note:'Raw mass that keeps the memory of its formwork.',hex:'#9B9892',tex:'concrete'},
{id:'waln',name:'Walnut fluting',finish:'Rift-sawn, matte',note:'A vertical rhythm that turns grazing light into texture.',hex:'#5D3F2C',tex:'fluted'},
{id:'earth',name:'Rammed earth',finish:'Stratified, sealed',note:'Layered site soil with a horizon line in every wall.',hex:'#B07A57',tex:'strata'},
{id:'onyx',name:'Honey onyx',finish:'Book-matched, backlit',note:'Translucent stone that glows once the lamps are on.',hex:'#E6CB98',tex:'onyx',glow:true}],
joinery:[
{id:'ash',name:'Bleached ash',finish:'Open grain, white oil',note:'Light and Nordic; lets the room recede.',hex:'#C8AE88',tex:'wood'},
{id:'wal',name:'Walnut',finish:'Satin lacquer',note:'Deep and figured, at its best under lamplight.',hex:'#5A3A26',tex:'wood'},
{id:'ebon',name:'Ebonised oak',finish:'Iron-stained',note:'Near-black timber that frames everything around it.',hex:'#2B2724',tex:'wood'},
{id:'bronze',name:'Anodised bronze',finish:'Brushed metal',note:'A soft metallic edge that warms with the sun.',hex:'#8C6B47',tex:'metal'}],
stone:[
{id:'calac',name:'Calacatta',finish:'Polished, bold vein',note:'Bright white marble that pushes light back into the room.',hex:'#E9E4DC',tex:'darkveins'},
{id:'nero',name:'Nero Marquina',finish:'Honed',note:'Black marble with white lightning veins.',hex:'#222225',tex:'veins'},
{id:'verde',name:'Verde Alpi',finish:'Leathered',note:'Deep green serpentine, cool to the touch.',hex:'#3C5A4B',tex:'veins'},
{id:'travs',name:'Travertine',finish:'Filled, honed',note:'Warm and quiet; ages gracefully at the edges.',hex:'#CDB89B',tex:'stone'}],
textile:[
{id:'boucle',name:'Bouclé',finish:'Wool loop',note:'Soft and sculptural; reads like a cloud in daylight.',hex:'#EBE5DA',tex:'boucle'},
{id:'cognac',name:'Cognac leather',finish:'Aniline',note:'Develops a patina where it is used most.',hex:'#8A4A27',tex:'leather'},
{id:'sage',name:'Sage velvet',finish:'Cotton pile',note:'Shifts between silver and moss as you move.',hex:'#7C8B72',tex:'fabric'},
{id:'ink',name:'Ink linen',finish:'Washed, heavy',note:'A deep blue that turns almost black at night.',hex:'#2D3442',tex:'fabric'},
{id:'rust',name:'Rust mohair',finish:'Brushed pile',note:'Glows like embers under warm light.',hex:'#A5532F',tex:'fabric'}]
};
var SLOTS=[{id:'floor',label:'Floor'},{id:'walls',label:'Walls'},{id:'joinery',label:'Joinery'},{id:'stone',label:'Stone'},{id:'textile',label:'Textile'}];
function mat(slot,id){var l=MATS[slot];for(var i=0;i<l.length;i++){if(l[i].id===id)return l[i];}return l[0];}

var SCENES=[
{id:'dawn',name:'Dawn',time:'06:10',k:3600,i:.62,amb:[.42,.40,.50],skew:-26,shaft:.36,lamps:false,desc:'Cool violet ambient, a first blush of warm sun.',
 sky:'linear-gradient(180deg,#27304A 0%,#6C5C7E 42%,#E3A58A 78%,#F6D3AE 100%)',stage:'radial-gradient(120% 90% at 50% 0%, #3A3346 0%, #17151B 60%, #0C0D0E 100%)'},
{id:'noon',name:'Noon',time:'12:30',k:5600,i:.95,amb:[.50,.52,.56],skew:4,shaft:.5,lamps:false,desc:'High, neutral light. Materials read true.',
 sky:'linear-gradient(180deg,#4F7FB8 0%,#86B2DD 55%,#D4E6F3 100%)',stage:'radial-gradient(120% 90% at 50% 0%, #34424F 0%, #161A1E 60%, #0C0D0E 100%)'},
{id:'golden',name:'Golden',time:'18:40',k:2900,i:.88,amb:[.40,.31,.27],skew:30,shaft:.58,lamps:false,desc:'Long amber rays rake across the floor.',
 sky:'linear-gradient(180deg,#3A2F4A 0%,#C8644A 45%,#F3B25E 75%,#F9DC9A 100%)',stage:'radial-gradient(120% 90% at 50% 0%, #4A3326 0%, #1A1411 60%, #0C0D0E 100%)'},
{id:'night',name:'Night',time:'22:15',k:2700,i:.22,amb:[.14,.16,.26],skew:0,shaft:0,lamps:true,desc:'Moonlit glass, lamps and backlit stone.',
 sky:'radial-gradient(circle at 72% 30%, #F4F1E4 0 4%, rgba(244,241,228,.18) 5%, transparent 14%), linear-gradient(180deg,#05070F 0%,#0D1530 60%,#1C2850 100%)',stage:'radial-gradient(120% 90% at 50% 0%, #161C30 0%, #0D0F16 60%, #0A0B0D 100%)'},
{id:'aurora',name:'Aurora',time:'01:30',k:6800,i:.28,amb:[.14,.26,.26],skew:-10,shaft:.18,lamps:true,desc:'A northern sky pours green into the room.',
 sky:'linear-gradient(170deg,#040812 0%,#0B2A2A 30%,#1F6B55 55%,#7A4F9A 80%,#1A1030 100%)',stage:'radial-gradient(120% 90% at 50% 0%, #10302B 0%, #0E1418 60%, #0A0B0D 100%)'}
];
function scene(id){for(var i=0;i<SCENES.length;i++){if(SCENES[i].id===id)return SCENES[i];}return SCENES[2];}

/* ---------- rooms ---------- */
var ROOMS={
living:{label:'Living',title:'The Gathering Room',desc:'Low, wide and turned to the light — a room that changes its mood rather than its furniture.',
 win:{x:190,y:230,w:420,h:260},
 boxes:[
 {x:-60,z:20,w:560,d:360,h:3,m:'rug'},
 {x:-375,z:20,w:130,d:340,h:40,m:'textile'},
 {x:-428,z:20,w:28,d:340,h:84,m:'textile'},
 {x:-370,z:-165,w:140,d:30,h:58,m:'textile'},
 {x:-370,z:205,w:140,d:30,h:58,m:'textile'},
 {x:-365,z:-60,w:110,d:150,h:12,yb:40,m:'textile'},
 {x:-365,z:100,w:110,d:150,h:12,yb:40,m:'textile'},
 {x:-120,z:30,w:200,d:110,h:30,yb:3,m:'stone'},
 {x:190,z:-292,w:380,d:52,h:56,m:'joinery'},
 {x:190,z:-292,w:384,d:56,h:5,yb:56,m:'stone'},
 {gx:180,gz:150,ry:-35,x:0,z:0,w:86,d:84,h:34,m:'textile'},
 {gx:180,gz:150,ry:-35,x:0,z:-36,w:86,d:16,h:74,m:'textile'},
 {x:330,z:-140,w:56,d:56,h:96,m:'plinth'},
 {gx:330,gz:-140,ry:45,x:0,z:0,w:30,d:30,h:30,yb:96,m:'joinery'},
 {x:-300,z:-260,w:5,d:5,h:160,m:'metal'},
 {x:-300,z:-260,w:52,d:52,h:44,yb:150,m:'lampshade',emit:true},
 {x:-446,z:20,w:6,d:220,h:140,yb:150,m:'art'}
 ]},
bedroom:{label:'Bedroom',title:'The Night Room',desc:'A calm envelope for sleep: deep textiles, soft pools of light, one window for waking.',
 win:{x:-250,y:230,w:270,h:280},
 boxes:[
 {x:110,z:-60,w:500,d:400,h:3,m:'rug'},
 {x:110,z:-312,w:360,d:16,h:150,m:'joinery'},
 {x:110,z:-170,w:300,d:270,h:24,m:'joinery'},
 {x:110,z:-175,w:284,d:250,h:28,yb:24,m:'bedding'},
 {x:110,z:-92,w:292,d:84,h:5,yb:52,m:'textile'},
 {x:50,z:-275,w:110,d:34,h:22,yb:52,m:'bedding'},
 {x:170,z:-275,w:110,d:34,h:22,yb:52,m:'bedding'},
 {x:-80,z:-282,w:56,d:50,h:46,m:'stone'},
 {x:300,z:-282,w:56,d:50,h:46,m:'stone'},
 {x:-80,z:-272,w:2,d:2,h:240,yb:180,m:'metal'},
 {x:300,z:-272,w:2,d:2,h:240,yb:180,m:'metal'},
 {x:-80,z:-272,w:30,d:30,h:34,yb:150,m:'lampshade',emit:true},
 {x:300,z:-272,w:30,d:30,h:34,yb:150,m:'lampshade',emit:true},
 {x:110,z:20,w:240,d:52,h:40,m:'textile'},
 {x:-428,z:110,w:44,d:320,h:380,m:'joinery'},
 {gx:-250,gz:170,ry:30,x:0,z:0,w:80,d:80,h:36,m:'textile'},
 {gx:-250,gz:170,ry:30,x:0,z:-34,w:80,d:14,h:82,m:'textile'}
 ]},
kitchen:{label:'Kitchen',title:'The Hearth Kitchen',desc:'A stone island at the centre and a ribbon of glass at eye level — cooking as a performance of light.',
 win:{x:20,y:150,w:620,h:90},
 boxes:[
 {x:0,z:-290,w:760,d:60,h:88,m:'joinery'},
 {x:0,z:-288,w:764,d:64,h:5,yb:88,m:'stone'},
 {x:0,z:-305,w:760,d:30,h:6,yb:215,m:'joinery'},
 {x:-418,z:-60,w:64,d:440,h:380,m:'joinery'},
 {x:60,z:60,w:400,d:120,h:86,m:'joinery'},
 {x:60,z:60,w:440,d:150,h:7,yb:86,m:'stone'},
 {x:276,z:60,w:8,d:150,h:86,m:'stone'},
 {x:-60,z:168,w:44,d:44,h:8,yb:66,m:'textile'},{x:-60,z:168,w:5,d:5,h:66,m:'metal'},
 {x:60,z:168,w:44,d:44,h:8,yb:66,m:'textile'},{x:60,z:168,w:5,d:5,h:66,m:'metal'},
 {x:180,z:168,w:44,d:44,h:8,yb:66,m:'textile'},{x:180,z:168,w:5,d:5,h:66,m:'metal'},
 {x:-90,z:60,w:2,d:2,h:200,yb:220,m:'metal'},{x:-90,z:60,w:44,d:44,h:28,yb:192,m:'lampshade',emit:true},
 {x:210,z:60,w:2,d:2,h:200,yb:220,m:'metal'},{x:210,z:60,w:44,d:44,h:28,yb:192,m:'lampshade',emit:true},
 {x:60,z:60,w:150,d:70,h:34,yb:262,m:'metal'},
 {x:-250,z:-292,w:30,d:30,h:44,yb:93,m:'#7A4A32',tex:'leather'},
 {x:-205,z:-292,w:22,d:22,h:28,yb:93,m:'#D8D0C2',tex:'plaster'}
 ]}
};
var ROOM_ORDER=['living','bedroom','kitchen'];

/* ---------- residences ---------- */
var G='glass';
var PROJECTS=[
{name:'Strata House',place:'Atacama Desert, Chile',coords:'23.8° S  68.2° W',year:'Concept 2034',climate:'Hyper-arid · high sun',program:'Residence + observatory',levels:'3',strategy:'Shade plates, thermal mass',
 concept:'Four plates of compressed site earth slide past one another, each shift opening a terrace to a different horizon. Glass is held deep in the shade of the plates above.',
 materials:[['Rammed earth','#B07A57'],['Smoked glass','#3B4A50'],['Travertine','#CDB89B']],ground:'radial-gradient(90% 80% at 50% 70%, #3A281C 0%, #17120E 70%)',scale:1,lift:150,
 preset:{room:'living',mats:{floor:'trav',walls:'earth',joinery:'ash',stone:'travs',textile:'rust'},scene:'golden'},
 boxes:[
 {x:0,z:0,w:820,d:600,h:10,yb:-10,m:'#B98A62',tex:'grass'},
 {x:-40,z:20,w:420,d:260,h:90,m:'#A8714F',tex:'strata'},
 {x:60,z:-10,w:380,d:220,h:80,yb:90,m:G},
 {x:60,z:-20,w:500,d:290,h:14,yb:170,m:'#C99A74',tex:'strata'},
 {x:-60,z:30,w:300,d:200,h:80,yb:184,m:'#A8714F',tex:'strata'},
 {x:180,z:10,w:160,d:180,h:80,yb:184,m:G},
 {x:-10,z:10,w:440,d:270,h:12,yb:264,m:'#C99A74',tex:'strata'},
 {x:-260,z:210,w:150,d:84,h:4,m:'#3D6F86',tex:'water'}]},
{name:'Tidal Pavilion',place:'Lofoten, Norway',coords:'68.2° N  13.6° E',year:'Concept 2036',climate:'Subarctic · polar night',program:'Single-room retreat',levels:'1',strategy:'Floating deck, deep roof',
 concept:'A single glazed room on a floating deck that rises and falls with the tide. The roof reaches far past the glass to frame the fjord and hold back the weather.',
 materials:[['Larch decking','#8A7258'],['Low-iron glass','#9FB8C2'],['Lime plaster','#E4DDD1']],ground:'radial-gradient(90% 80% at 50% 70%, #142A36 0%, #0B1218 70%)',scale:1,lift:90,
 preset:{room:'bedroom',mats:{floor:'oak',walls:'lime',joinery:'ash',stone:'calac',textile:'ink'},scene:'aurora'},
 boxes:[
 {x:0,z:0,w:900,d:640,h:6,yb:-6,m:'#1D3A4A',tex:'water'},
 {x:0,z:-80,w:520,d:30,h:20,m:'#2A2B2D'},
 {x:0,z:80,w:520,d:30,h:20,m:'#2A2B2D'},
 {x:0,z:0,w:580,d:220,h:8,yb:20,m:'#8A7258',tex:'wood'},
 {x:-380,z:30,w:200,d:40,h:6,yb:14,m:'#8A7258',tex:'wood'},
 {x:40,z:0,w:400,d:150,h:110,yb:28,m:G},
 {x:-130,z:0,w:60,d:150,h:110,yb:28,m:'#D8D2C6',tex:'plaster'},
 {x:-270,z:-100,w:5,d:5,h:110,yb:28,m:'#E5E0D6'},{x:270,z:-100,w:5,d:5,h:110,yb:28,m:'#E5E0D6'},
 {x:-270,z:100,w:5,d:5,h:110,yb:28,m:'#E5E0D6'},{x:270,z:100,w:5,d:5,h:110,yb:28,m:'#E5E0D6'},
 {x:0,z:0,w:620,d:250,h:10,yb:138,m:'#E5E0D6',tex:'plaster'}]},
{name:'Canopy Tower',place:'Singapore',coords:'1.3° N  103.8° E',year:'Concept 2040',climate:'Tropical · monsoon',program:'Vertical garden residence',levels:'6',strategy:'Rotating terraces, cross-breeze',
 concept:'Every floor turns a few degrees from the one below, so each garden terrace catches rain and shade from the terrace above. A residence that grows greener with height.',
 materials:[['White concrete','#E6E1D8'],['Planted terraces','#4E6B3D'],['Bronze screens','#8C6B47']],ground:'radial-gradient(90% 80% at 50% 70%, #1E2A20 0%, #0E120F 70%)',scale:.62,lift:330,
 preset:{room:'kitchen',mats:{floor:'terr',walls:'conc',joinery:'bronze',stone:'verde',textile:'sage'},scene:'noon'},
 boxes:(function(){var b=[{x:0,z:0,w:560,d:560,h:10,yb:-10,m:'#CFC8BB',tex:'tiles'},{x:0,z:0,w:70,d:70,h:540,m:'#E6E1D8',tex:'concrete'}];
  for(var k=0;k<6;k++){var r=k*14;b.push({gx:0,gz:0,ry:r,x:-10,z:-10,w:250,d:170,h:74,yb:k*86,m:G});b.push({gx:0,gz:0,ry:r,x:0,z:0,w:320,d:230,h:12,yb:k*86+74,m:'#ECE7DE',tex:'plaster'});b.push({gx:0,gz:0,ry:r,x:110,z:80,w:90,d:60,h:22,yb:k*86+86,m:'#4E6B3D',tex:'grass'});}
  return b;})()},
{name:'Monolith Retreat',place:'Hokkaido, Japan',coords:'43.1° N  142.6° E',year:'Concept 2032',climate:'Snow country',program:'Winter house + bath',levels:'2',strategy:'Super-insulated mass, roof wells',
 concept:'Two basalt volumes split by a single glazed seam. Daylight enters only through that seam and through wells cut in the roof, so snowlight becomes the main event.',
 materials:[['Basalt','#2C2D30'],['Charred cedar','#3A2E26'],['Bouclé wool','#EBE5DA']],ground:'radial-gradient(90% 80% at 50% 70%, #2A2E33 0%, #111317 70%)',scale:1,lift:110,
 preset:{room:'bedroom',mats:{floor:'bas',walls:'conc',joinery:'ebon',stone:'nero',textile:'boucle'},scene:'dawn'},
 boxes:[
 {x:0,z:0,w:780,d:580,h:10,yb:-10,m:'#E8ECEF',tex:'plaster'},
 {x:-110,z:0,w:260,d:300,h:200,m:'#2C2D30',tex:'concrete',top:'#DFE5EA'},
 {x:150,z:0,w:200,d:300,h:200,m:'#2C2D30',tex:'concrete',top:'#DFE5EA'},
 {x:35,z:0,w:30,d:300,h:196,m:G},
 {x:-150,z:-60,w:56,d:56,h:4,yb:200,m:G},{x:-60,z:70,w:40,d:40,h:4,yb:200,m:G},{x:180,z:40,w:50,d:50,h:4,yb:200,m:G},
 {x:35,z:240,w:30,d:180,h:4,m:'#6B5A48',tex:'wood'}]},
{name:'Bridge House',place:'Dolomites, Italy',coords:'46.4° N  11.8° E',year:'Concept 2038',climate:'Alpine · high winds',program:'Residence across a ravine',levels:'1',strategy:'Span structure, triple glazing',
 concept:'A glazed tube spans the gap between two outcrops, its long sides opening onto the ravine. Living spaces sit mid-span, exactly where the view is widest.',
 materials:[['Walnut','#5A3A26'],['Board concrete','#9B9892'],['Calacatta','#E9E4DC']],ground:'radial-gradient(90% 80% at 50% 70%, #1E2420 0%, #0E1110 70%)',scale:.9,lift:120,
 preset:{room:'living',mats:{floor:'oak',walls:'waln',joinery:'wal',stone:'calac',textile:'cognac'},scene:'night'},
 boxes:[
 {x:0,z:0,w:880,d:440,h:10,yb:-80,m:'#4A5A44',tex:'grass'},
 {x:-300,z:0,w:220,d:320,h:240,yb:-70,m:'#7D7A75',tex:'stone'},
 {x:300,z:20,w:220,d:300,h:240,yb:-70,m:'#7D7A75',tex:'stone'},
 {x:0,z:0,w:660,d:110,h:14,yb:170,m:'#9B9892',tex:'concrete'},
 {x:0,z:0,w:600,d:100,h:72,yb:184,m:G},
 {x:-316,z:0,w:28,d:110,h:72,yb:184,m:'#9B9892',tex:'concrete'},
 {x:316,z:0,w:28,d:110,h:72,yb:184,m:'#9B9892',tex:'concrete'},
 {x:0,z:0,w:660,d:120,h:12,yb:256,m:'#9B9892',tex:'concrete'},
 {x:120,z:95,w:180,d:70,h:6,yb:170,m:'#5A3A26',tex:'wood'}]},
{name:'Lattice Villa',place:'Marrakech, Morocco',coords:'31.6° N  8.0° W',year:'Concept 2033',climate:'Semi-arid · hot days',program:'Courtyard family house',levels:'2',strategy:'Wind tower, courtyard pool',
 concept:'Four wings gather around a shallow pool. A perforated tower draws hot air up and out, while its screen casts a moving pattern across the courtyard all day.',
 materials:[['Tadelakt plaster','#C0744F'],['Honey onyx','#E6CB98'],['Anodised bronze','#8C6B47']],ground:'radial-gradient(90% 80% at 50% 70%, #3A2618 0%, #17110C 70%)',scale:1,lift:110,
 preset:{room:'kitchen',mats:{floor:'terr',walls:'onyx',joinery:'bronze',stone:'travs',textile:'rust'},scene:'night'},
 boxes:[
 {x:0,z:0,w:760,d:620,h:10,yb:-10,m:'#D9B48C',tex:'plaster'},
 {x:0,z:0,w:190,d:120,h:4,m:'#3E7D8F',tex:'water'},
 {x:0,z:-180,w:480,d:100,h:120,m:'#C0744F',tex:'plaster',top:'#E2C6A4'},
 {x:0,z:180,w:480,d:100,h:80,m:'#C0744F',tex:'plaster',top:'#E2C6A4'},
 {x:210,z:0,w:60,d:260,h:120,m:'#C0744F',tex:'plaster',top:'#E2C6A4'},
 {x:-210,z:0,w:60,d:260,h:120,m:'#C0744F',tex:'plaster',top:'#E2C6A4'},
 {x:-200,z:-180,w:90,d:90,h:240,m:'#B86A46',tex:'lattice',top:'#E2C6A4'},
 {x:110,z:-110,w:24,d:24,h:6,m:'#4E6B3D',tex:'grass'},{x:-110,z:110,w:24,d:24,h:6,m:'#4E6B3D',tex:'grass'}]}
];

var HERO=[
 {x:0,z:0,w:900,d:660,h:12,yb:-12,m:'#6B4F37',tex:'tiles'},
 {x:-230,z:210,w:360,d:150,h:3,m:'#2F5566',tex:'water'},
 {x:40,z:-20,w:400,d:260,h:96,m:G},
 {x:-150,z:-40,w:90,d:200,h:96,m:'#D7D0C4',tex:'plaster'},
 {x:80,z:-30,w:580,d:330,h:14,yb:96,m:'#E8E3DA',tex:'plaster'},
 {x:150,z:-40,w:330,d:240,h:96,yb:110,m:G},
 {x:-100,z:-60,w:130,d:210,h:96,yb:110,m:'#B07A57',tex:'strata'},
 {x:-30,z:10,w:540,d:300,h:14,yb:206,m:'#E8E3DA',tex:'plaster'},
 {x:-60,z:20,w:300,d:200,h:90,yb:220,m:G},
 {x:-80,z:30,w:410,d:260,h:12,yb:310,m:'#E8E3DA',tex:'plaster'},
 {x:360,z:125,w:4,d:4,h:96,yb:110,m:'#E8E3DA'},
 {x:300,z:150,w:5,d:5,h:30,m:'#E8A64F'}
];

/* ---------- geometry ---------- */
function boxFaces(b,look,out){
 var yb=b.yb||0,cy=-(yb+b.h/2),w=b.w,h=b.h,d=b.d;
 var P='translate3d('+(b.gx||0)+'px,0px,'+(b.gz||0)+'px) rotateY('+(b.ry||0)+'deg) translate3d('+b.x+'px,'+cy+'px,'+b.z+'px) ';
 var defs=[
  ['top',w,d,'translate3d(0px,'+(-h/2)+'px,0px) rotateX(90deg) translate('+(-w/2)+'px,'+(-d/2)+'px)',1],
  ['front',w,h,'translate3d(0px,0px,'+(d/2)+'px) translate('+(-w/2)+'px,'+(-h/2)+'px)',.8],
  ['back',w,h,'translate3d(0px,0px,'+(-d/2)+'px) rotateY(180deg) translate('+(-w/2)+'px,'+(-h/2)+'px)',.5],
  ['right',d,h,'translate3d('+(w/2)+'px,0px,0px) rotateY(90deg) translate('+(-d/2)+'px,'+(-h/2)+'px)',.62],
  ['left',d,h,'translate3d('+(-w/2)+'px,0px,0px) rotateY(-90deg) translate('+(-d/2)+'px,'+(-h/2)+'px)',.72]];
 for(var i=0;i<defs.length;i++){var df=defs[i];var lk=look(b,df[0],df[4]);out.push({w:df[1],h:df[2],t:P+df[3],c:lk.c,img:lk.img,sz:lk.sz,glow:lk.glow});}
}
function makeLook(ctx){
 return function(b,k,f){
  if(b.emit&&ctx.lamps){return {c:rgb(k==='top'?[255,238,210]:[255,212,158]),img:'none',sz:'auto',glow:'0 0 46px 14px rgba(255,186,110,.42)'};}
  if(k==='top'&&b.top){var tc=b.top==='cut'?[226,221,212]:hx(b.top);return {c:rgb(ctx.shade(tc,.95)),img:'none',sz:'auto',glow:'none'};}
  if(k!=='top'&&b.sides){return {c:rgb(ctx.shade(hx(b.sides),f)),img:'none',sz:'auto',glow:'none'};}
  if(b.m==='glass'){return {c:ctx.glass,img:TEX.glass.img,sz:'auto',glow:'inset 0 0 0 1px rgba(255,255,255,.3)'};}
  var m=ctx.resolve(b);var col=ctx.shade(m.c,f);var g='none';
  if(m.glow&&ctx.lamps){col=mix(col,[255,206,140],.55);g='inset 0 0 70px rgba(255,200,120,.35)';}
  var T=TEX[m.tex]||TEX.none;
  return {c:rgb(col),img:T.img,sz:T.sz,glow:g};
 };
}
function hexResolve(b){return {c:hx(b.m),tex:b.tex||'none'};}

export { hx, mix, cl, rgb, kelvin, shader, BONE, TEX, MATS, SLOTS, mat, SCENES, scene, ROOMS, ROOM_ORDER, G, PROJECTS, HERO, boxFaces, makeLook, hexResolve };
