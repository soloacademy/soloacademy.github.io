(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",MUTED="#5d6874",GRAY="#8a949f",GREEN="#d9edcf",GUARD="#b4d9a0",GVEIN="#78a468",ROOT="#b8892f",RFILL="#f7edc9";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w,dash,cap){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"'+(dash?' stroke-dasharray="3 3"':'')+(cap?' stroke-linecap="round"':'')+'/>'}
function path(d,f,k,w){return '<path d="'+d+'" fill="'+f+'" stroke="'+k+'" stroke-width="'+(w||1)+'" stroke-linejoin="round" stroke-linecap="round"/>'}
/* 名前の線：(x1,y1)から(x2,y2)まで。先に点 */
function ld(x1,y1,x2,y2){return line(x1,y1,x2,y2,INK,1)+'<circle cx="'+n(x2)+'" cy="'+n(y2)+'" r="2.5" fill="'+INK+'"/>'}

/* ---------- 植物全体(左) ---------- */
function leaf(d,mx,my,tx,ty){
 var s=path(d,GREEN,INK,1.2),i,u,px,py,vx=tx-mx,vy=ty-my,L=Math.hypot(vx,vy),a=Math.atan2(vy,vx),k,b,ex,ey;
 [.22,.42,.62,.82].forEach(function(u){px=mx+vx*u;py=my+vy*u;
  [-1,1].forEach(function(sg){b=a+sg*0.95;k=15*(1-u*.55);ex=px+k*Math.cos(b);ey=py+k*Math.sin(b);s+=line(px,py,ex,ey,GVEIN,1.2,false,true)})});
 return s}
/* 茎の左右の端に、維管束が1つずつ(内側=道管の青、外側=師管の赤)。それが、葉に入って、上側=道管、下側=師管になる。(sx,sy)＝葉のつけ根、(tx,ty)＝葉の先、jr＝その側の師管の茎での位置 */
function vessels(sx,sy,tx,ty,jb,jr,bl){
 var dx=tx-sx,dy=ty-sy,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,nx=uy,ny=-ux,o=1.6,a=7,s='';
 if(ny>0){nx=-nx;ny=-ny}
 function P(t,q){return [sx+ux*t+nx*q,sy+uy*t+ny*q]}
 [[bl?GRAY:BLUE,jb,o],[bl?GRAY:RED,jr,-o]].forEach(function(v){
  var p0=P(a,v[2]),p1=P(L-4,v[2]);
  s+='<path d="M'+v[1]+','+(sy+12)+' Q'+v[1]+','+sy+' '+n(p0[0])+','+n(p0[1])+' L'+n(p1[0])+','+n(p1[1])+'" fill="none" stroke="'+v[0]+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'});
 return s}
function plant(bl){
 var s='',CB=bl?GRAY:BLUE,CR=bl?GRAY:RED;
 s+=line(4,240,140,240,GRAY,1,true)+T(4,234,12,"地面","g");
 /* 根 */
 s+=line(70,240,70,352,ROOT,3,false,true)+
  path("M70,262 Q52,270 34,296",'none',ROOT,2.2)+path("M70,262 Q92,268 110,300",'none',ROOT,2.2)+
  path("M70,292 Q52,302 44,326",'none',ROOT,2.2)+path("M70,306 Q88,314 98,334",'none',ROOT,2.2);
 /* 茎 */
 s+='<rect x="62" y="100" width="16" height="140" fill="'+GREEN+'" stroke="'+INK+'" stroke-width="1.2"/>';
 /* 葉(左と右) */
 s+=leaf("M62,122 C52,80 28,66 8,70 C14,100 40,122 62,122 Z",62,122,9,71);
 s+=leaf("M78,108 C72,70 100,40 138,38 C140,70 112,104 78,108 Z",78,108,138,38);
 [[65,CR],[68.5,CB],[71.5,CB],[75,CR]].forEach(function(v){s+='<path d="M'+v[0]+',238 V103" fill="none" stroke="'+v[1]+'" stroke-width="1.6" stroke-linecap="round"/>'});
 s+=vessels(62,122,9,71,68.5,65,bl)+vessels(78,108,138,38,71.5,75,bl);
 /* 拡大する場所(点線の丸)と、拡大の丸へのつなぎ */
 [[112,66,155,56],[70,196,155,202],[110,300,155,334]].forEach(function(c){
  s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="10" fill="none" stroke="'+MUTED+'" stroke-width="1" stroke-dasharray="3 3"/>'+
   line(c[0]+10,c[1]+(c[3]-c[1])*.08,c[2],c[3],MUTED,1,true)});
 return s}

/* ---------- 拡大の丸(右) ---------- */
var CX=205,R=50;
function frame(cy){return '<circle cx="'+CX+'" cy="'+cy+'" r="'+R+'" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'}
/* 葉の裏：角の丸い2つの孔辺細胞(曲がった太い線)が、上下のはしで、ほとんど接する。真ん中のすき間が気孔 */
function inset1(){
 var s=frame(56);
 function cell(m){var P=function(x){return m?410-x:x},d='M'+P(196.5)+',24 Q'+P(172)+',56 '+P(196.5)+',88';
  return '<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="19" stroke-linecap="round"/>'+
   '<path d="'+d+'" fill="none" stroke="'+GUARD+'" stroke-width="16" stroke-linecap="round"/>'}
 return s+cell(0)+cell(1)}
/* 茎の断面：維管束が輪のように並ぶ。外側が師管(赤)、内側が道管(青) */
function bundle(a,bl){var cr=bl?MUTED:RED,cb=bl?MUTED:BLUE;
 return '<g transform="translate('+CX+',190) rotate('+a+') translate(0,-30)">'+
  '<path d="M-7,0 V-7 A5,5 0 0 1 -2,-12 H2 A5,5 0 0 1 7,-7 V0 Z" fill="'+cr+'" fill-opacity=".35"/>'+
  '<path d="M-7,0 V7 A5,5 0 0 0 -2,12 H2 A5,5 0 0 0 7,7 V0 Z" fill="'+cb+'" fill-opacity=".35"/>'+
  '<path d="M-7,0 H7" stroke="'+MUTED+'" stroke-width=".8" fill="none"/>'+
  '<path d="M-7,-7 A5,5 0 0 1 -2,-12 H2 A5,5 0 0 1 7,-7 V7 A5,5 0 0 1 2,12 H-2 A5,5 0 0 1 -7,7 Z" fill="none" stroke="'+INK+'" stroke-width="1.2"/></g>'}
function inset2(bl){
 var s=frame(190),a;
 for(a=0;a<360;a+=60)s+=bundle(a,bl);
 return '<g transform="translate(0,12)">'+s+'</g>'}
/* 根の先：根毛 */
function inset3(){
 var cy=315,s=frame(cy),ys=[294,302,310,318,326,334,342],i,len,y;
 s+=path("M195,278 V335 Q195,352 205,352 Q215,352 215,335 V278",RFILL,INK,1.2);
 for(i=0;i<ys.length;i++){y=ys[i];len=i===3?18:12+(i%3)*3;
  s+=line(195,y,195-len,y-4,INK,1,false,true)+line(215,y,215+len,y-4,INK,1,false,true)}
 return '<g transform="translate(0,19)">'+s+'</g>'}

/* ---------- 名前の欄(右)と、葉脈(左) ---------- */
var BW=56;
/* id、名前、欄の左はし、線(出る点x,y、先x,y) */
var LB=[
 {id:"a1",nm:"気孔",x:259,y:16,tx:263,ls:[[259,16,207,54]]},
 {id:"a7",nm:"孔辺細胞",x:259,y:80,bw:64,fs:12,tx:263,ls:[[259,80,219,76],[259,80,191,82]]},
 {id:"a2",nm:"葉脈",x:4,y:14,tx:4,ls:[[32,26,34.7,95.7]]},
 {id:"a3",nm:"維管束",x:259,y:162,tx:263,ls:[[259,162,212,172]]},
 {id:"a5",nm:"師管",x:259,y:204,tx:263,ls:[[259,204,238,185]],c:"m"},
 {id:"a4",nm:"道管",x:259,y:246,tx:263,ls:[[259,246,207,226]],c:"v"},
 {id:"a6",nm:"根毛",x:259,y:326,tx:263,ls:[[259,326,233,331]]}];
function labels(blank){
 return LB.map(function(b){
  var w=b.bw||BW,fs=b.fs||13,cx=b.x+w/2,ty=b.y+4.7,s=b.ls.map(function(l){return ld(l[0],l[1],l[2],l[3])}).join('');
  if(blank)return s+'<g class="bl" data-b="'+b.id+'"><rect x="'+b.x+'" y="'+(b.y-12)+'" width="'+w+'" height="24" rx="4"/>'+
   '<text class="bt" x="'+cx+'" y="'+n(ty)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
   '<text class="bm" x="'+(b.x+w+3)+'" y="'+n(ty)+'" font-size="13"></text></g>';
  return s+T(b.tx,ty,13,b.nm,(b.c?b.c+" ":"")+"b")}).join('')}

function fig(blank){
 var base="植物のからだの図。左に、葉、茎、根のある植物。"+
  (blank?"茎の中は、左右の両側に、線が通る。葉に入ると、線は葉の上側と下側につながる。":"茎の中は、左右の両側に、内側が青、外側が赤の線が通る。葉に入ると、青い線は葉の上側、赤い線は葉の下側につながる。")+
  "右に、拡大した丸が3つ、縦に並ぶ。上は葉の裏の拡大で、2つの細胞が輪のようにならび、真ん中にすき間がある。真ん中は茎の断面の拡大で、6つの維管束が輪のように並び"+(blank?"、":"、それぞれの外側が赤、内側が青。")+(blank?"":"")+
  "下は根の先の拡大で、細い毛が出ている。",
  lab=blank?base+"気孔、孔辺細胞、葉脈、維管束、道管、師管、根毛の名前が空欄":
  base+"輪をつくる2つの細胞が孔辺細胞、真ん中のすき間が気孔。左上の葉の線が葉脈。茎の断面では、外側が赤の師管、内側が青の道管。根の先の細い毛が根毛";
 return '<div class="fig"><svg viewBox="0 0 340 392" role="img" aria-label="'+lab+'">'+plant(blank)+inset1()+inset2(blank)+inset3()+labels(blank)+'</svg></div>'}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var Vc=function(t){return '<span class="v">'+t+'</span>'},Mc=function(t){return '<span class="m">'+t+'</span>'};
/* 図の下に、小さく：つくりごとのはたらき(2-9と同じ形) */
function rl(nm,c,t){return '<b'+(c?' class="'+c+'"':'')+'>'+nm+'</b><span>'+t+'</span>'}
var ROLE='<div style="display:grid;grid-template-columns:max-content 1fr;column-gap:.7rem;row-gap:.3rem;align-items:baseline;margin:.5rem 0 .2rem;font-size:.8rem;line-height:1.7;color:var(--muted)">'+
 rl('気孔','',nw('酸素・二酸化炭素・水蒸気の')+nw('出入り口。')+nw('ふつう葉の裏側に多い'))+
 rl('孔辺細胞','',nw('気孔を囲む2つの細胞。')+nw('開閉して、')+nw('気孔の大きさを変える'))+
 rl('葉脈','',nw('維管束が葉で枝分かれしたもの。')+nw(Vc('上側が道管')+'、')+nw(Mc('下側が師管')))+
 rl('維管束','',nw('道管と師管が集まった束。')+nw('茎では、')+nw(Vc('内側が道管')+'、')+nw(Mc('外側が師管')))+
 rl('道管','v',nw('根から吸い上げた')+nw('水や養分の通り道'))+
 rl('師管','m',nw('葉でつくられた')+nw('栄養の通り道'))+
 rl('根毛','',nw('根の先端付近の細い毛。')+nw('表面積を広げて、')+nw('吸収効率を上げる'))+'</div>';

var POINT='<p>'+nw('植物のからだには、')+nw('水や栄養の通り道と、')+nw('気体の出入り口があります。')+'</p>'+fig(false)+
 SM+'※ '+nw('右の丸は拡大した図です')+nw('(上から、葉の裏、茎の断面、根の先)。')+'</p>'+ROLE;

var QBODY='<p>'+nw('植物のからだのつくりの名前を、')+nw('下の語群から選んで、')+nw('図の空欄に入れなさい。')+'</p>';
var ANS={a1:"気孔",a2:"葉脈",a3:"維管束",a4:"道管",a5:"師管",a6:"根毛",a7:"孔辺細胞"};
var CH=["師管","根毛","気孔","孔辺細胞","維管束","葉脈","道管"];

var ANSW=fig(false)+'<p>'+nw('維管束の内側が')+nw('<b class="v">道管</b>、')+nw('外側が')+nw('<b class="m">師管</b>です。')+'</p>';

var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';
var SBODY=TIGHT+'<p>'+nw('次のはたらきをもつつくりを、')+nw('選びなさい。')+'</p>';

window.UNIT={
no:"2-10",title:"植物のつくり",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[{type:"tree",svg:fig(true),answers:ANS,choices:CH}]},
{type:"answer",html:ANSW},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",text:nw("根から葉へ、")+nw("水や養分を")+nw("運ぶ管"),type:"pick",choices:["師管","道管","維管束","葉脈"],accept:["道管"]},
  {label:"(2)",text:nw("葉でつくられた")+nw("栄養を運ぶ管"),type:"pick",choices:["道管","維管束","師管","気孔"],accept:["師管"]},
  {label:"(3)",text:nw("茎の中を通る、")+nw("2種類の管の束"),type:"pick",choices:["維管束","葉脈","根毛","師管"],accept:["維管束"]},
  {label:"(4)",text:nw("葉の中で")+nw("枝分かれした維管束"),type:"pick",choices:["気孔","道管","根毛","葉脈"],accept:["葉脈"]},
  {label:"(5)",text:nw("2つの孔辺細胞の間にある、")+nw("すき間"),type:"pick",choices:["葉脈","気孔","維管束","根毛"],accept:["気孔"]},
  {label:"(6)",text:nw("根の先に生えている、")+nw("細い毛のような部分"),type:"pick",choices:["気孔","師管","根毛","葉脈"],accept:["根毛"]}
 ]}
]};
})();
