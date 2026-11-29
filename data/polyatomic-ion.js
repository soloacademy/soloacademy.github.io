(function(){
var BOX="#b4bbc3",MUTED="#5d6874",INK="#26303b",RED="#c2410c",BLUE="#1f5fa8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor,st){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+(st?' style="'+st+'"':'')+'>'+txt+'</text>'}
var NS='stroke:none';
var MN="\u2212";

/* 5つのイオン：[式, 名前, 色(m=+の赤, v=−の青)] */
var ION={
 nh4:["NH₄⁺","アンモニウム","m"],
 oh:["OH⁻","水酸化物","v"],
 no3:["NO₃⁻","硝酸","v"],
 co3:["CO₃²⁻","炭酸","v"],
 so4:["SO₄²⁻","硫酸","v"]};

/* ---------- 問題の図：名前の右に、式の空欄(順番はばらばら、色・枠のヒントなし) ---------- */
var ORD=["no3","oh","so4","nh4","co3"],RX=152,RW=66,RP=36;
function rowY(i){return i*RP+2}
function figBlank(){
 var s='',al=[];
 ORD.forEach(function(k,i){var y=rowY(i);
  s+=T(4,y+18,14,ION[k][1]+'イオン','',null,NS)+
   '<g class="bl" data-b="i'+(i+1)+'"><rect x="'+RX+'" y="'+y+'" width="'+RW+'" height="26" rx="4"/>'+
   '<text class="bt" x="'+(RX+RW/2)+'" y="'+(y+18)+'" font-size="14" text-anchor="middle"></text>'+
   '<text class="bm" x="'+(RX+RW+16)+'" y="'+(y+19)+'" font-size="16" text-anchor="middle"></text></g>';
  al.push(ION[k][1]+'イオン')});
 return '<div class="fig"><svg viewBox="0 0 340 '+(4*RP+30)+'" role="img" aria-label="多原子イオンの名前が5つ並び、それぞれの右に、式を入れる空欄がある。上から、'+al.join('、')+'">'+s+'</svg></div>'}

/* ---------- 解答の図：問題と同じ配置。式は+＝赤、−＝青 ---------- */
function figAns(){
 var s='',al=[];
 ORD.forEach(function(k,i){var y=rowY(i),r=ION[k];
  s+=T(4,y+18,14,r[1]+'イオン','',null,NS)+T(RX+RW/2,y+19,16,r[0],r[2]+' b','middle',NS);
  al.push(r[1]+'イオン'+r[0])});
 return '<div class="fig"><svg viewBox="0 0 340 '+(4*RP+30)+'" role="img" aria-label="問題の答え。上から、'+al.join('、')+'">'+s+'</svg></div>'}

var ANS={},CH=["SO₄²⁻","NH₄⁺","CO₃²⁻","OH⁻","NO₃⁻"];
ORD.forEach(function(k,i){ANS["i"+(i+1)]=ION[k][0]});

var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
/* 電離の式(PDFの形)：多原子の陽イオン＝赤、多原子の陰イオン＝青、そのほか＝黒、( )の中＝小さい灰色。
   「+」「→」は、すぐ前の化学式にくっつけ、幅がたりないときは、化学式の間で折り返す */
function Pc(t){return '<span class="m">'+t+'</span>'}
function Q(t){return '<span class="v">'+t+'</span>'}
function nm(x){return '<span style="font-size:.7rem;color:var(--muted)">('+x+')</span>'}
function eqr(a,last){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.45rem;row-gap:.05rem;font-size:.95rem;margin:0 0 '+(last?'0':'.6rem')+'">'+
 a.map(function(x){return '<span style="white-space:nowrap">'+x[0]+(x[1]?'<span style="margin-left:.35rem">'+x[1]+'</span>':'')+'</span>'}).join('')+'</div>'}
var EQS='<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+
 eqr([["H₂SO₄"+nm("硫酸"),"→"],["2H⁺","+"],[Q("SO₄²⁻")+nm("硫酸イオン")]])+
 eqr([["HNO₃"+nm("硝酸"),"→"],["H⁺","+"],[Q("NO₃⁻")+nm("硝酸イオン")]])+
 eqr([["H₂CO₃"+nm("炭酸"),"→"],["2H⁺","+"],[Q("CO₃²⁻")+nm("炭酸イオン")+" ※"]])+
 eqr([["NH₃"+nm("アンモニア"),"+"],["H₂O","→"],[Pc("NH₄⁺")+nm("アンモニウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]],true)+'</div>';
var POINT='<p>2種類以上の原子が結びついたまま、全体でイオンになるものを、<b>多原子イオン</b>といいます。</p>'+
 '<p>物質が水に溶けて、陽イオンと陰イオンに分かれることを、<b>電離</b>といいます。電離のようすは、式で表します。</p>'+EQS+
 SM+'※ 炭酸の実際の電離は、<br>1段階　H₂CO₃ ⇄ H⁺ + HCO₃⁻<br>2段階　HCO₃⁻ ⇄ H⁺ + CO₃²⁻<br>のようになるが、CO₃²⁻を説明するために便宜的に記している</p>';

/* 補充問題：原子のまとまりをタップして、電荷を選ぶ(順番はばらばら) */
var IQ=[["SO₄","硫酸","2"+MN],["NH₄","アンモニウム","+"],["OH","水酸化物",MN],["CO₃","炭酸","2"+MN],["NO₃","硝酸",MN]];
var QBODY='<p>次のイオンの式になるように、<span style="white-space:nowrap">原子のまとまりをタップして、</span><span style="white-space:nowrap">電荷を選びなさい。</span></p>';

window.UNIT={
no:"3-2",title:"イオン(多原子イオン)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>次のイオンの式を、下の語群から選んで、空欄に入れなさい。</p>',
 parts:[{type:"tree",svg:figBlank(),answers:ANS,choices:CH}]},
{type:"answer",html:figAns()},
{type:"problem",title:"補充問題",body:QBODY,cols:2,
 parts:IQ.map(function(q){return {label:"",text:q[1]+"イオン",type:"charge",els:[q[0]],accept:[q[2]]}})}
]};
})();
