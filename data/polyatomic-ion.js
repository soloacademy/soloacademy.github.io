(function(){
var MN="\u2212";
/* 電離の式：多原子の陽イオン＝赤、多原子の陰イオン＝青(少し大きく太字)、そのほか＝黒、( )の中＝小さい灰色。
   「+」「→」は、すぐ前の化学式にくっつけ、幅がたりないときは、化学式の間で折り返す */
var BIG='font-size:1.1rem;font-weight:700';
function Pc(t){return '<span class="m" style="'+BIG+'">'+t+'</span>'}
function Q(t){return '<span class="v" style="'+BIG+'">'+t+'</span>'}
function nm(x){return '<span style="font-size:.7rem;color:var(--muted)">('+x+')</span>'}
function eqr(a,last){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.45rem;row-gap:.05rem;font-size:.95rem;margin:0 0 '+(last?'0':'.6rem')+'">'+
 a.map(function(x){return '<span style="white-space:nowrap">'+x[0]+(x[1]?'<span style="margin-left:.35rem">'+x[1]+'</span>':'')+'</span>'}).join('')+'</div>'}
var EQS='<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+
 eqr([["H₂SO₄"+nm("硫酸"),"→"],["2H⁺","+"],[Q("SO₄²⁻")+nm("硫酸イオン")]])+
 eqr([["HNO₃"+nm("硝酸"),"→"],["H⁺","+"],[Q("NO₃⁻")+nm("硝酸イオン")]])+
 eqr([["H₂CO₃"+nm("炭酸"),"→"],["2H⁺","+"],[Q("CO₃²⁻")+nm("炭酸イオン")+" ※"]])+
 eqr([["NH₃"+nm("アンモニア"),"+"],["H₂O","→"],[Pc("NH₄⁺")+nm("アンモニウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]],true)+'</div>';

var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var EQ0='<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+
 eqr([["CuCl₂"+nm("塩化銅"),"→"],["Cu²⁺"+nm("銅イオン"),"+"],["2Cl⁻"+nm("塩化物イオン")]])+
 eqr([["HCl"+nm("塩化水素"),"→"],["H⁺"+nm("水素イオン"),"+"],["Cl⁻"+nm("塩化物イオン")]],true)+'</div>';
var POINT='<p>物質が水に溶けて、陽イオンと陰イオンに分かれることを、<b>電離</b>といいます。電離のようすは、式で表します。</p>'+EQ0+
 '<p>2種類以上の原子が結びついたまま、全体でイオンになるものを、<b>多原子イオン</b>といいます。</p>'+EQS+
 SM+'※ 炭酸の実際の電離は、<br>1段階　H₂CO₃ ⇄ H⁺ + HCO₃⁻<br>2段階　HCO₃⁻ ⇄ H⁺ + CO₃²⁻<br>のようになるが、CO₃²⁻を説明するために便宜的に記している</p>';

/* 問題：原子のまとまりをタップして、電荷を選ぶ(順番はばらばら) */
var IQ=[["SO₄","硫酸","2"+MN],["NH₄","アンモニウム","+"],["OH","水酸化物",MN],["CO₃","炭酸","2"+MN],["NO₃","硝酸",MN]];
var QBODY='<p>次のイオンの式になるように、<span style="white-space:nowrap">原子のまとまりをタップして、</span><span style="white-space:nowrap">電荷を選びなさい。</span></p>';

/* 補充問題：電離の式(語群は、電気分解でできる物質もまぜる) */
var HOW='<p class="note" style="font-size:.8rem;margin:.2rem 0">点線の枠をタップして、語群から化学式を選びます。左の小さい枠は係数で、タップするたびに 2→3→4→空欄(1) と変わります。係数が1のときは、空欄のままにします。</p>';
var E=[
 {k:"(1)",name:"塩化ナトリウム",L:[["NaCl",1]],R:[["Na⁺",1],["Cl⁻",1]],ch:["Na","Cl₂","NaCl","Na⁺","Cl⁻","H⁺"],
  s:[["NaCl"+nm("塩化ナトリウム"),"→"],["Na⁺"+nm("ナトリウムイオン"),"+"],["Cl⁻"+nm("塩化物イオン")]]},
 {k:"(2)",name:"硫酸銅",L:[["CuSO₄",1]],R:[["Cu²⁺",1],["SO₄²⁻",1]],ch:["Cu²⁺","SO₄²⁻","CuSO₄","Cu","SO₄","O²⁻"],
  s:[["CuSO₄"+nm("硫酸銅"),"→"],["Cu²⁺"+nm("銅イオン"),"+"],[Q("SO₄²⁻")+nm("硫酸イオン")]]},
 {k:"(3)",name:"水酸化ナトリウム",L:[["NaOH",1]],R:[["Na⁺",1],["OH⁻",1]],ch:["OH⁻","Na","NaOH","H⁺","Na⁺","O²⁻"],
  s:[["NaOH"+nm("水酸化ナトリウム"),"→"],["Na⁺"+nm("ナトリウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]]},
 {k:"(4)",name:"水酸化バリウム",L:[["Ba(OH)₂",1]],R:[["Ba²⁺",1],["OH⁻",2]],ch:["Ba²⁺","BaOH","Ba(OH)₂","OH⁻","Ba","O²⁻"],
  s:[["Ba(OH)₂"+nm("水酸化バリウム"),"→"],["Ba²⁺"+nm("バリウムイオン"),"+"],["2"+Q("OH⁻")+nm("水酸化物イオン")]]}];
var SOL=E.map(function(e){return '<p style="margin:.9rem 0 .15rem">'+e.k+' '+e.name+'の電離</p>'+eqr(e.s,true)}).join('');

window.UNIT={
no:"3-2",title:"イオン(多原子イオン)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,cols:2,
 parts:IQ.map(function(q){return {label:"",text:q[1]+"イオン",type:"charge",els:[q[0]],accept:[q[2]]}})},
{type:"problem",title:"補充問題",body:'<p>次の物質の電離のようすを、化学式で表しなさい。</p>'+HOW,
 parts:E.map(function(e){return {label:e.k,text:'<b>'+e.name+'の電離</b>',type:"eq",L:e.L,R:e.R,choices:e.ch}}),
 solution:SOL}
]};
})();
