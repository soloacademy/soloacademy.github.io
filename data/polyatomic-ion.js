(function(){
var MN="\u2212";
/* 電離の式：多原子の陽イオン＝赤、多原子の陰イオン＝青(少し大きく太字)、そのほか＝黒、( )の中＝小さい灰色。
   「+」「→」は、すぐ前の化学式にくっつけ、幅がたりないときは、化学式の間で折り返す */
var BIG='font-size:1.1rem;font-weight:700';
function Pc(t){return '<span class="m" style="display:inline-block;line-height:1.45;border:1.5px solid currentColor;border-radius:.5rem;padding:0 .4rem;font-weight:700">'+t+'</span>'}
function Q(t){return '<span class="v" style="display:inline-block;line-height:1.45;border:1.5px solid currentColor;border-radius:.5rem;padding:0 .4rem;font-weight:700">'+t+'</span>'}
function Rd(t){return '<span class="m">'+t+'</span>'}
function Bl(t){return '<span class="v">'+t+'</span>'}
function nm(x){return '<span style="font-size:.7rem;color:var(--muted)">('+x+')</span>'}
function eqr(a,last){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.45rem;row-gap:.05rem;font-size:.95rem;margin:0 0 '+(last?'0':'.6rem')+'">'+
 a.map(function(x){return '<span style="white-space:nowrap">'+x[0]+(x[1]?'<span style="margin-left:.35rem">'+x[1]+'</span>':'')+'</span>'}).join('')+'</div>'}
var EQS='<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+
 eqr([["H₂SO₄"+nm("硫酸"),"→"],["2"+Rd("H⁺"),"+"],[Q("SO₄²⁻")+nm("硫酸イオン")]])+
 eqr([["HNO₃"+nm("硝酸"),"→"],[Rd("H⁺"),"+"],[Q("NO₃⁻")+nm("硝酸イオン")]])+
 eqr([["H₂CO₃"+nm("炭酸"),"→"],["2"+Rd("H⁺"),"+"],[Q("CO₃²⁻")+nm("炭酸イオン")+" ※"]])+
 eqr([["NH₃"+nm("アンモニア"),"+"],["H₂O","→"],[Pc("NH₄⁺")+nm("アンモニウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]],true)+'</div>';

var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var EQ0='<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+
 eqr([["CuCl₂"+nm("塩化銅"),"→"],[Rd("Cu²⁺")+nm("銅イオン"),"+"],["2"+Bl("Cl⁻")+nm("塩化物イオン")]])+
 eqr([["HCl"+nm("塩化水素"),"→"],[Rd("H⁺")+nm("水素イオン"),"+"],[Bl("Cl⁻")+nm("塩化物イオン")]],true)+'</div>';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var POINT=hdg('電離',true)+
 '<p>物質が水に溶けて、陽イオンと陰イオンに分かれることを、<b>電離</b>といいます。電離のようすは、式で表します。</p>'+EQ0+
 hdg('多原子イオン')+
 '<p>2個以上の原子が結びついたまま、全体でイオンになるものを、<b>多原子イオン</b>といいます(枠で囲んだもの)。</p>'+EQS+
 '<p class="note" style="font-size:.75rem;line-height:1.6;margin:.2rem 0">※ 参考:炭酸の実際の電離は、<br>1段階　H₂CO₃ ⇄ H⁺ + HCO₃⁻<br>2段階　HCO₃⁻ ⇄ H⁺ + CO₃²⁻<br>のように、2段階で起こります。ここでは、CO₃²⁻を説明するために、まとめて書いています。</p>';

/* 問題：原子のまとまりをタップして、電荷を選ぶ(順番はばらばら) */
var IQ=[["SO₄","硫酸","2"+MN],["NH₄","アンモニウム","+"],["OH","水酸化物",MN],["CO₃","炭酸","2"+MN],["NO₃","硝酸",MN]];
var QBODY='<p>次のイオンの式になるように、<span style="white-space:nowrap">原子のまとまりをタップして、</span><span style="white-space:nowrap">電荷を選びなさい。</span></p>';

/* 補充問題：電離の式(語群は、電気分解でできる物質もまぜる) */
var HOW='<p class="note" style="font-size:.8rem;margin:.2rem 0">点線の枠をタップして、語群から化学式を選びます。左の小さい枠は係数で、タップするたびに 2→3→4→空欄(1) と変わります。係数が1のときは、空欄のままにします。</p>';
function R(t){return '<span class="m">'+t+'</span>'}
function B(t){return '<span class="v">'+t+'</span>'}
var E=[
 {k:"(1)",name:"塩化ナトリウム",L:[["NaCl",1]],R:[["Na⁺",1],["Cl⁻",1]],ch:["Na","Cl₂","NaCl","Na⁺","Cl⁻","H⁺"],
  s:[["NaCl"+nm("塩化ナトリウム"),"→"],[R("Na⁺")+nm("ナトリウムイオン"),"+"],[B("Cl⁻")+nm("塩化物イオン")]]},
 {k:"(2)",name:"硫酸銅",L:[["CuSO₄",1]],R:[["Cu²⁺",1],["SO₄²⁻",1]],ch:["Cu²⁺","SO₄²⁻","CuSO₄","Cu","SO₄","O²⁻"],
  s:[["CuSO₄"+nm("硫酸銅"),"→"],[R("Cu²⁺")+nm("銅イオン"),"+"],[B("SO₄²⁻")+nm("硫酸イオン")]]},
 {k:"(3)",name:"水酸化ナトリウム",L:[["NaOH",1]],R:[["Na⁺",1],["OH⁻",1]],ch:["OH⁻","Na","NaOH","H⁺","Na⁺","O²⁻"],
  s:[["NaOH"+nm("水酸化ナトリウム"),"→"],[R("Na⁺")+nm("ナトリウムイオン"),"+"],[B("OH⁻")+nm("水酸化物イオン")]]},
 {k:"(4)",name:"水酸化バリウム",L:[["Ba(OH)₂",1]],R:[["Ba²⁺",1],["OH⁻",2]],ch:["Ba²⁺","BaOH","Ba(OH)₂","OH⁻","Ba","O²⁻"],
  s:[["Ba(OH)₂"+nm("水酸化バリウム"),"→"],[R("Ba²⁺")+nm("バリウムイオン"),"+"],["2"+B("OH⁻")+nm("水酸化物イオン")]]}];
var SOL=E.map(function(e){return '<p style="margin:.9rem 0 .15rem">'+e.k+' '+e.name+'の電離</p>'+eqr(e.s,true)}).join('');

/* ---------- 問題の解答：2-4の解答の形(式の下に、左右へ開く斜めの線と、元素の名前と電荷) ----------
   電荷は、2-4の周期表のとおり((5+)・(6+)などの小さい灰色の電荷も使う)。+＝赤、−＝青 */
var FW={S:13.5,O:15.5,C:14.5,N:15,H:15.5,"₃":10,"₄":10,"²":8,"⁻":8,"⁺":8};
function fw(t){var w=0,i;for(i=0;i<t.length;i++)w+=FW[t.charAt(i)]||12;return w}
function lw(t){var w=0,i,c,k;for(i=0;i<t.length;i++){c=t.charAt(i);k=c.charCodeAt(0);w+=k>0x2E80?12:(c==="("||c===")")?4.5:(c==="+"||c===MN||c==="×")?7:(c>="A"&&c<="Z")?8.2:6.7}return w}
function segW(a){return a.reduce(function(t,g){return t+lw(g[0])},0)}
function segT(a){return a.map(function(g){return g[1]?'<tspan class="'+g[1]+'">'+g[0]+'</tspan>':g[0]}).join('')}
function segP(a){return a.map(function(g){return g[0]}).join('')}
var MUTED="#5d6874";
function ln(x1,y1,x2,y2){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+MUTED+'" stroke-width="1"/>'}
function n(v){return Math.round(v*10)/10}
function mkA(nameJ,s1,s2,rest,k,c1,n1,c2,n2){
 function lab(nmJ,c,m){var g=[[nmJ,""],["("+c+")",c.indexOf("+")>=0?"m":"v"]];if(m>1)g.push(["×"+m,""]);return g}
 return {n:nameJ,s1:s1,s2:s2,rest:rest,k:k,l:[lab(c1[0],c1[1],n1),lab(c2[0],c2[1],n2)]}}
var A=[
 mkA("硫酸イオン","S","O","₄²⁻","v",["硫黄","6+"],1,["酸素","2"+MN],4),
 mkA("アンモニウムイオン","N","H","₄⁺","m",["窒素","3"+MN],1,["水素","+"],4),
 mkA("水酸化物イオン","O","H","⁻","v",["酸素","2"+MN],1,["水素","+"],1),
 mkA("炭酸イオン","C","O","₃²⁻","v",["炭素","4+"],1,["酸素","2"+MN],3),
 mkA("硝酸イオン","N","O","₃⁻","v",["窒素","5+"],1,["酸素","2"+MN],3)];
function figAns(){
 var TY=3,SX=13,LF=11,G=10,PITCH=80,CW=170,s='',al=[];
 A.forEach(function(r,i){
  var rw=Math.floor(i/2),cl0=i%2,ox=cl0*CW,CF=ox+CW/2,oy=rw*PITCH,base=oy+38,ly=base+TY+SX+12,
   w1=fw(r.s1),w2=fw(r.s2),tot=w1+w2+fw(r.rest),xs=CF-tot/2,ca=xs+w1/2,cb=xs+w1+w2/2,
   wl=segW(r.l[0])*LF/12,wr=segW(r.l[1])*LF/12,cl=ca-TY-SX,cr=cb+TY+SX,g0=(cr-wr/2)-(cl+wl/2),d=g0<G?(G-g0)/2:0;
  cl-=d;cr+=d;
  /* 元素記号は1つずつ、斜めの線の上端の真上に置く(フォントがちがっても、線がずれない) */
  s+='<text x="'+(ox+4)+'" y="'+(oy+13)+'" font-size="14" style="stroke:none">'+r.n+'</text>'+
   '<text x="'+n(ca)+'" y="'+base+'" font-size="20" class="'+r.k+' b" text-anchor="middle" style="stroke:none">'+r.s1+'</text>'+
   '<text x="'+n(cb)+'" y="'+base+'" font-size="20" class="'+r.k+' b" text-anchor="middle" style="stroke:none">'+r.s2+'</text>'+
   '<text x="'+n(xs+w1+w2)+'" y="'+base+'" font-size="20" class="'+r.k+' b" style="stroke:none">'+r.rest+'</text>'+
   ln(ca-TY,base+TY,ca-TY-SX,base+TY+SX)+ln(cb+TY,base+TY,cb+TY+SX,base+TY+SX)+
   '<text x="'+n(cl)+'" y="'+ly+'" font-size="'+LF+'" class="g" text-anchor="middle" style="stroke:none">'+segT(r.l[0])+'</text>'+
   '<text x="'+n(cr)+'" y="'+ly+'" font-size="'+LF+'" class="g" text-anchor="middle" style="stroke:none">'+segT(r.l[1])+'</text>';
  al.push(r.n+r.s1+r.s2+r.rest+'は、'+segP(r.l[0])+'と'+segP(r.l[1])+'。')});
 var rows=Math.ceil(A.length/2);
 return '<div class="fig"><svg viewBox="0 0 340 '+(PITCH*(rows-1)+70)+'" role="img" aria-label="多原子イオンの式の作り方。各イオンの式の下に、元素の名前と電荷が書いてある。'+al.join('。')+'">'+s+'</svg></div>'}

window.UNIT={
no:"3-2",title:"イオン(多原子イオン)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,cols:2,
 parts:IQ.map(function(q){return {label:"",text:q[1]+"イオン",type:"charge",els:[q[0]],accept:[q[2]]}})},
{type:"answer",html:figAns()},
{type:"problem",title:"補充問題",body:'<p>次の物質の電離のようすを、化学式で表しなさい。</p>'+HOW,
 parts:E.map(function(e){return {label:e.k,text:'<b>'+e.name+'の電離</b>',type:"eq",L:e.L,R:e.R,choices:e.ch}}),
 solution:SOL}
]};
})();
