(function(){
var BOX="#b4bbc3",INK="#26303b",MUTED="#5d6874",RD="#c2410c",BL="#1f5fa8",MN="\u2212";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+' style="stroke:none">'+txt+'</text>'}
function L(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1.5)+'"/>'}
/* 横向きの矢印：x1から出て、x2に矢じり */
function arr(x1,x2,y,k){var d=x2>x1?-1:1;return L(x1,y,x2,y,k)+'<path d="M'+(x2+d*5)+','+(y-4)+' L'+x2+','+y+' L'+(x2+d*5)+','+(y+4)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
function svg(h,label,body,top){return '<div class="fig"'+(top?' style="margin:.2rem 0 1rem"':'')+'><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}

/* ---------- 装置：ビーカー、2本の電極、電源。左＝陰極(−につなぐ)、右＝陽極(+につなぐ)
   o.yb＝ビーカーの底、o.col＝配線と電極に色をつける(+側＝赤、−側＝青) ---------- */
var XL=75,XR=265;
function frame(o){
 var yb=o.yb,yr=yb-25,cL=o.col?BL:MUTED,cR=o.col?RD:MUTED;
 return '<path d="M15,95 V'+(yb-10)+' Q15,'+yb+' 25,'+yb+' H315 Q325,'+yb+' 325,'+(yb-10)+' V95 Z" fill="#e3edf8" stroke="none"/>'+
  '<path d="M15,70 V'+(yb-10)+' Q15,'+yb+' 25,'+yb+' H315 Q325,'+yb+' 325,'+(yb-10)+' V70" fill="none" stroke="'+BOX+'" stroke-width="1.5"/>'+
  '<rect x="'+(XL-5)+'" y="50" width="10" height="'+(yr-50)+'" fill="#fff" stroke="'+cL+'" stroke-width="1.5"/>'+
  '<rect x="'+(XR-5)+'" y="50" width="10" height="'+(yr-50)+'" fill="#fff" stroke="'+cR+'" stroke-width="1.5"/>'+
  '<path d="M163,30 H'+XL+' V50" fill="none" stroke="'+cL+'" stroke-width="1.5"/>'+
  '<path d="M177,30 H'+XR+' V50" fill="none" stroke="'+cR+'" stroke-width="1.5"/>'+
  (o.sol?T(170,yb-8,12,o.sol,'g','middle'):'')+L(163,23,163,37,INK,1.5)+L(177,17,177,43,INK,1.5)+
  T(163,13,16,MN,'v b','middle')+T(177,13,16,'+','m b','middle')}
function lab(){return T(44,57,15,'陰極','v b','middle')+T(296,57,15,'陽極','m b','middle')}
function eminus(){return T(118,18,13,'2e⁻','v b','middle')+arr(132,104,24,BL)+T(221,18,13,'2e⁻','v b','middle')+arr(233,209,24,BL)}

/* ---------- 生じた物質のしるし(灰色)：気体＝小さい泡、固体＝電極にうすくつく。side＝L(陰極側)/R(陽極側) ---------- */
function bub(side){var P=[[3,130,3],[7,153,2.5],[4,166,3]];
 return P.map(function(q){return '<circle cx="'+(side==="R"?XR+5+q[0]:XL-5-q[0])+'" cy="'+q[1]+'" r="'+q[2]+'" fill="#fff" stroke="#9aa5b1" stroke-width="1.2"/>'}).join('')}
function film(){return '<rect x="'+(XL+5)+'" y="152" width="4" height="38" rx="1.5" fill="#9aa5b1"/>'}

/* 折れ線の矢印：(x,y1)から縦に、y2で曲がって、x2へ(矢じりは右か左) */
function elb(x,y1,y2,x2){var d=x2>x?-1:1;return '<path d="M'+x+','+y1+' V'+y2+' H'+x2+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/><path d="M'+(x2+d*5)+','+(y2-4)+' L'+x2+','+y2+' L'+(x2+d*5)+','+(y2+4)+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
/* 陽極の左側(液の側)の泡 */
function bubA(){return [[257,150,3],[256,164,2.5],[257,178,3]].map(function(q){return '<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+q[2]+'" fill="#fff" stroke="#9aa5b1" stroke-width="1.2"/>'}).join('')}
/* ---------- 厳選ポイントの図：塩化銅水溶液の電気分解(陽極・陰極も、この図で見せる) ---------- */
function figCu(){
 var s=frame({yb:215,col:true,sol:'塩化銅水溶液(<tspan class="m">Cu²⁺</tspan>・<tspan class="v">Cl⁻</tspan>・<tspan class="v">Cl⁻</tspan>)'})+lab()+eminus()+
  T(98,120,13,'2e⁻','v b','middle')+arr(86,110,130,BL)+T(136,135,14,'Cu²⁺','m b','middle')+elb(136,146,170,118)+film()+T(88,175,14,'Cu','b','start')+
  T(205,114,14,'Cl⁻','v b','middle')+T(238,103,12,'e⁻','v b','middle')+arr(226,250,109,BL)+
  T(205,142,14,'Cl⁻','v b','middle')+T(238,131,12,'e⁻','v b','middle')+arr(226,250,137,BL)+
  elb(205,150,170,222)+T(239,175,14,'Cl₂','b','middle')+bubA()+
  T(75,243,12,'電子と結びつく','g','middle')+T(265,243,12,'電子をうばわれる','g','middle')+
  '<text x="75" y="266" font-size="15" text-anchor="middle" style="stroke:none"><tspan class="m">Cu²⁺</tspan> + <tspan class="v">2e⁻</tspan> → Cu</text>'+
  '<text x="265" y="266" font-size="15" text-anchor="middle" style="stroke:none">2<tspan class="v">Cl⁻</tspan> → Cl₂ + <tspan class="v">2e⁻</tspan></text>';
 return svg(276,'塩化銅水溶液の電気分解の図。水溶液の名前の横に、中に入っているイオン、Cu²⁺とCl⁻2個が、書いてある。陽イオンのCu²⁺は陰極へ、陰イオンのCl⁻2個は陽極へ向かう。電子(e⁻)は、陽極から電源を通って陰極へ移る。陰極では、電極から水溶液中に2e⁻が出て、Cu²⁺にぶつかり、矢印で、陰極の表面の銅Cuを指す。陽極では、2個のCl⁻から、e⁻が1個ずつ陽極にうばわれ、矢印で、塩素Cl₂(泡)を指す。図の下に、陰極でCu²⁺が2e⁻と結びついてCuになる式と、陽極で2Cl⁻が2e⁻をうばわれてCl₂になる式が書いてある。電源の+極につないだ右の電極が陽極、'+MN+'極につないだ左の電極が陰極',s,true)}

/* ---------- 問題・解答の図：塩酸の電気分解 ---------- */
function bk(id,x,y,w,h,fs){var cx=x+w/2;
 return '<g class="bl" data-b="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+(y+h-7)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx)+'" y="'+(y-4)+'" font-size="13" text-anchor="middle"></text></g>'}
/* 2つのイオンの矢印を、「[」の形(左の陰極側)か「]」の形(右の陽極側)で合流させ、合流点から電極へ矢印を出す。青い2e⁻の矢印を、合流の線に添える */
function brk(x0,xv,y1,y2,k){return '<path d="M'+x0+','+y1+' H'+xv+' V'+y2+' H'+x0+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
/* 縦の矢印：(x,y1)から(x,y2)へ。矢じりは(x,y2) */
function varr(x,y1,y2,k){var d=y2>y1?-1:1;return L(x,y1,x,y2,k)+'<path d="M'+(x-4)+','+(y2+d*5)+' L'+x+','+y2+' L'+(x+4)+','+(y2+d*5)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
/* 電極の上に重ねる「2e⁻」(白ぶちつき) */
function EL(x,y){return '<text x="'+x+'" y="'+y+'" font-size="12" class="v b" text-anchor="middle">2e⁻</text>'}
function figHCl(blank){
 var kh=blank?MUTED:RD,kc=blank?MUTED:BL,hs=blank?96:100,cs=blank?244:241,lb,
  s=frame({yb:215,col:!blank,sol:'塩酸'})+
  brk(hs,88,118,164,kh)+arr(88,62,141,kh)+varr(75,120,134,BL)+EL(75,116)+
  brk(cs,252,118,164,kc)+arr(252,278,141,kc)+varr(265,134,120,BL)+EL(265,116);
 if(blank){
  s+=bk('a1',22,40,44,24,15)+bk('a2',274,40,44,24,15)+bk('a3',96,106,36,24,15)+bk('a4',96,152,36,24,15)+bk('a5',208,106,36,24,15)+bk('a6',208,152,36,24,15)+bk('a7',19,128,40,24,15)+bk('a8',281,128,40,24,15);
  lb='塩酸の電気分解の図。ビーカーに電極が2本入っていて、電源の+極につないだのは右、'+MN+'極につないだのは左。左の電極の名前、右の電極の名前、左へ向かうイオン2個、右へ向かうイオン2個、左の電極にできる物質、右の電極にできる物質が、空欄。2個のイオンの矢印は合流して、電極へ向かう。左では、陰極の中を上から電子(2e⁻)の矢印が下向きに、右では、陽極の中を電子(2e⁻)の矢印が上向きに通っていて、合流の矢印は、電極をこえて、左右の空欄につながる';
 }else{
  s+=lab()+T(114,123,14,'H⁺','m b','middle')+T(114,169,14,'H⁺','m b','middle')+T(226,123,14,'Cl⁻','v b','middle')+T(226,169,14,'Cl⁻','v b','middle')+T(50,145,14,'H₂','b','middle')+T(291,145,14,'Cl₂','b','middle')+bub('L')+bub('R');
  lb='塩酸の電気分解の図。左の電極は、'+MN+'極につないだ陰極で、陽イオンのH⁺2個の矢印が合流して陰極へ向かい、陰極の中を上から電子2e⁻の矢印が下向きに通り、合流の矢印は、電極をこえて、水素H₂につながる。右の電極は、+極につないだ陽極で、陰イオンのCl⁻2個の矢印が合流して陽極へ向かい、陽極の中を電子2e⁻の矢印が上向きに通り、合流の矢印は、電極をこえて、塩素Cl₂につながる';
 }
 return svg(224,lb,s,!blank?false:true)}
var ANS={a1:"陰極",a2:"陽極",a3:"H⁺",a4:"H⁺",a5:"Cl⁻",a6:"Cl⁻",a7:"H₂",a8:"Cl₂"};
/* 語群：ばらばら。ひっかけは、O₂とOH⁻ */
var CH=["Cl₂","H⁺","陽極","H₂","OH⁻","Cl⁻","陰極","O₂"];

/* ---------- 式の見せ方(3-2と同じ形) ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
function nm(x){return '<span style="font-size:.75rem;color:var(--muted)">('+x+')</span>'}
function R(t){return '<span class="m">'+t+'</span>'}
function B(t){return '<span class="v">'+t+'</span>'}
function eqr(a,last){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.45rem;row-gap:.05rem;font-size:.95rem;margin:0 0 '+(last?'0':'.6rem')+'">'+
 a.map(function(x){return '<span style="white-space:nowrap">'+x[0]+(x[1]?'<span style="margin-left:.35rem">'+x[1]+'</span>':'')+'</span>'}).join('')+'</div>'}
function lb(t,top){return '<p class="note" style="font-size:.8rem;margin:'+(top?'.7rem':'0')+' 0 .1rem">'+t+'</p>'}
var EQ='<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+
 lb('電気分解：生じた物質を書く')+
 eqr([["CuCl₂"+nm("塩化銅"),"→"],["Cu"+nm("銅"),"+"],["Cl₂"+nm("塩素")]])+
 lb('電離：溶けた状態を書く',true)+
 eqr([["CuCl₂"+nm("塩化銅"),"→"],[R("Cu²⁺")+nm("銅イオン"),"+"],["2"+B("Cl⁻")+nm("塩化物イオン")]],true)+'</div>';

var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var POINT=hdg('電気分解',true)+
 '<p>電源の<b class="m">+極</b>につないだ電極が<b class="m">陽極</b>、<b class="v">'+MN+'極</b>につないだ電極が<b class="v">陰極</b>です。</p>'+
 '<p>塩化銅水溶液に電流を流すと、銅と塩素に分解します。</p>'+figCu()+
 SM+'※ <span class="m">陽イオン</span>は<span class="v">陰極</span>へ、<span class="v">陰イオン</span>は<span class="m">陽極</span>へ引かれます。<br>電子(<span class="v">e⁻</span>)は、陽極から陰極へ移ります。</p>'+
 hdg('電気分解と電離')+
 '<p>同じ塩化銅でも、電気分解と電離では、書く式がちがいます。</p>'+EQ;

var ANSHTML=figHCl(false)+SM+'※ 2個の<span class="m">H⁺</span>は<span class="v">陰極</span>へ、2個の<span class="v">Cl⁻</span>は<span class="m">陽極</span>へ引かれて、H₂とCl₂になります。</p>';

/* ---------- 補充問題：式を書く(eq型) ---------- */
var HOW='<p class="note" style="font-size:.8rem;margin:.2rem 0">点線の枠をタップして、語群から化学式を選びます。左の小さい枠は係数で、タップするたびに 2→3→4→空欄(1) と変わります。係数が1のときは、空欄のままにします。</p>';
var E=[
 {k:"(1)",name:"塩酸の電気分解",desc:"塩酸に電流を流すと、水素と塩素に分解する。",L:[["HCl",2]],R:[["H₂",1],["Cl₂",1]],
  ch:["Cl₂","H⁺","HCl","Cl⁻","H₂","Cl"],
  s:[["2HCl"+nm("塩化水素"),"→"],["H₂"+nm("水素"),"+"],["Cl₂"+nm("塩素")]]},
 {k:"(2)",name:"塩酸の電離",desc:"塩化水素が水に溶けて、陽イオンと陰イオンに分かれる。",L:[["HCl",1]],R:[["H⁺",1],["Cl⁻",1]],
  ch:["Cl⁻","H₂","HCl","Cl₂","H⁺","H"],
  s:[["HCl"+nm("塩化水素"),"→"],[R("H⁺")+nm("水素イオン"),"+"],[B("Cl⁻")+nm("塩化物イオン")]]},
 {k:"(3)",name:"水の電気分解",desc:"水に水酸化ナトリウムを溶かして電流を流すと、水素と酸素に分解する。",L:[["H₂O",2]],R:[["H₂",2],["O₂",1]],
  ch:["O₂","H₂O","OH⁻","H₂","H⁺","O"],
  s:[["2H₂O"+nm("水"),"→"],["2H₂"+nm("水素"),"+"],["O₂"+nm("酸素")]]}];
var SOL=E.map(function(e){return '<p style="margin:.9rem 0 .15rem">'+e.k+' '+e.name+'</p>'+eqr(e.s,true)}).join('');

window.UNIT={
no:"3-3",title:"電気分解",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>塩酸(塩化水素の水溶液)を電気分解したときのようすです。空欄に入るものを、語群から選びなさい。</p><p class="note" style="font-size:.8rem;margin:.2rem 0">語群は、何度でも選べます。</p>',
 parts:[{type:"tree",svg:figHCl(true),answers:ANS,choices:CH,reuse:true}]},
{type:"answer",html:ANSHTML},
{type:"problem",title:"補充問題",body:'<p>次の変化を表す式を、化学式で書きなさい。</p>'+HOW,
 parts:E.map(function(e){return {label:e.k,text:'<b>'+e.name+'</b><br>'+e.desc,type:"eq",L:e.L,R:e.R,choices:e.ch}}),
 solution:SOL}
]};
})();
