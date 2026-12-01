(function(){
var BOX="#b4bbc3",MUTED="#5d6874",RD="#c2410c",BL="#1f5fa8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+' style="stroke:none">'+txt+'</text>'}

/* ---------- 式の見せ方(3-2・3-3と同じ形) ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
function nm(x){return '<span style="font-size:.75rem;color:var(--muted)">('+x+')</span>'}
function R(t){return '<span class="m">'+t+'</span>'}
function B(t){return '<span class="v">'+t+'</span>'}
function Pc(t){return '<span class="m" style="display:inline-block;line-height:1.45;border:1.5px solid currentColor;border-radius:.5rem;padding:0 .4rem;font-weight:700">'+t+'</span>'}
function Q(t){return '<span class="v" style="display:inline-block;line-height:1.45;border:1.5px solid currentColor;border-radius:.5rem;padding:0 .4rem;font-weight:700">'+t+'</span>'}
function eqr(a,last){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.45rem;row-gap:.05rem;font-size:.95rem;margin:0 0 '+(last?'0':'.6rem')+'">'+
 a.map(function(x){return '<span style="white-space:nowrap">'+x[0]+(x[1]?'<span style="margin-left:.35rem">'+x[1]+'</span>':'')+'</span>'}).join('')+'</div>'}
function lb(t,top){return '<p class="note" style="font-size:.8rem;margin:'+(top?'.7rem':'0')+' 0 .1rem">'+t+'</p>'}
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function box(h){return '<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+h+'</div>'}

/* ---------- 酸とアルカリ：電離の式7つ ---------- */
var EQAA=box(
 lb('酸')+
 eqr([["HCl"+nm("塩化水素"),"→"],[R("H⁺")+nm("水素イオン"),"+"],[B("Cl⁻")+nm("塩化物イオン")]])+
 eqr([["H₂SO₄"+nm("硫酸"),"→"],["2"+R("H⁺")+nm("水素イオン"),"+"],[Q("SO₄²⁻")+nm("硫酸イオン")]])+
 eqr([["HNO₃"+nm("硝酸"),"→"],[R("H⁺")+nm("水素イオン"),"+"],[Q("NO₃⁻")+nm("硝酸イオン")]],true)+
 lb('アルカリ',true)+
 eqr([["NaOH"+nm("水酸化ナトリウム"),"→"],[R("Na⁺")+nm("ナトリウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["Ba(OH)₂"+nm("水酸化バリウム"),"→"],[R("Ba²⁺")+nm("バリウムイオン"),"+"],["2"+Q("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["Ca(OH)₂"+nm("水酸化カルシウム"),"→"],[R("Ca²⁺")+nm("カルシウムイオン"),"+"],["2"+Q("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["NH₃"+nm("アンモニア"),"+"],["H₂O","→"],[Pc("NH₄⁺")+nm("アンモニウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]],true));

/* ---------- 塩：酸の陰イオン(青)＋アルカリの陽イオン(赤)→塩(黒) ---------- */
var EQSALT=box(
 lb('水に溶けやすい塩(電離している)')+
 eqr([[B("Cl⁻"),"+"],[R("Na⁺"),"→"],["NaCl"+nm("塩化ナトリウム")]])+
 lb('水に溶けにくい塩(沈殿ができる)',true)+
 eqr([[Q("SO₄²⁻"),"+"],[R("Ba²⁺"),"→"],["BaSO₄"+nm("硫酸バリウム")]],true));

/* ---------- 中和 ---------- */
var EQNEUT=box(eqr([[R("H⁺")+nm("水素イオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン"),"→"],["H₂O"+nm("水")]],true));
/* 図：化学反応式の各項の下に、イオンと分子を縦に並べる(小さい四角)。H⁺とOH⁻→水、SO₄²⁻とCa²⁺→塩 */
function ibox(cx,y,w,txt,k){
 var c=k==="m"?RD:k==="v"?BL:BOX;
 return '<rect x="'+n(cx-w/2)+'" y="'+y+'" width="'+w+'" height="22" rx="6" fill="#fff" stroke="'+c+'" stroke-width="1.3"/>'+
  T(cx,y+16,12,txt,(k==="x"?"":k+" ")+"b","middle")}
function figNeut(){
 var C=[38,119,208,285],ys=[36,62,88],
  H=[["H₂SO₄","硫酸"],["Ba(OH)₂","水酸化バリウム"],["2H₂O","水"],["BaSO₄","硫酸バリウム"]],
  OP=[[68,"+"],[174,"→"],[238,"+"]],
  G=[[["H⁺","m"],["H⁺","m"],["SO₄²⁻","v"]],[["OH⁻","v"],["OH⁻","v"],["Ba²⁺","m"]],[["H₂O","x"],["H₂O","x"],null],[null,null,["BaSO₄","x"]]],
  W={"SO₄²⁻":48,"BaSO₄":58,"Ba²⁺":44},
  s='';
 H.forEach(function(h,i){s+=T(C[i],16,14,h[0],"","middle")+T(C[i],30,12,"("+h[1]+")","g","middle")});
 OP.forEach(function(o){s+=T(o[0],16,14,o[1],"","middle")});
 G.forEach(function(col,i){col.forEach(function(q,j){if(q)s+=ibox(C[i],ys[j],W[q[0]]||40,q[0],q[1])})});
 /* 水2個を「｝」でまとめて「中和」、硫酸バリウムの横に「塩」 */
 s+='<path d="M233,36 Q239,36 239,44 L239,52 Q239,60 244,60 Q239,60 239,68 L239,76 Q239,84 233,84" fill="none" stroke="'+MUTED+'" stroke-width="1.5"/>'+
  T(250,65,12,"中和","b")+T(320,104,12,"塩","b");
 return '<div class="fig"><svg viewBox="0 0 340 120" role="img" aria-label="硫酸と水酸化バリウムの中和の化学反応式 H₂SO₄ + Ba(OH)₂ → 2H₂O + BaSO₄ の、各化学式の下に、イオンや分子を縦に並べた図。硫酸の下は、H⁺、H⁺、SO₄²⁻。水酸化バリウムの下は、OH⁻、OH⁻、Ba²⁺。水2個の下は、H₂O、H₂O。硫酸バリウムの下は、BaSO₄。H⁺とOH⁻の組は水に、SO₄²⁻とBa²⁺の組は塩になる。水2個の右に、カッコと、中和という文字があり、硫酸バリウムの右に、塩と書いてある">'+s+'</svg></div>'}

var POINT=hdg('酸とアルカリ',true)+
 '<p>水に溶けて電離し、<b class="m">H⁺</b>を出す物質を<b>酸</b>、<b class="v">OH⁻</b>を出す物質を<b>アルカリ</b>といいます。</p>'+EQAA+
 SM+'※ 塩酸・硫酸・硝酸・炭酸・酢酸などの「酸」は、酸性の「酸」。酸化銅・酸化銀・二酸化炭素などの「酸」は、酸素の「酸」で、別のものです。</p>'+
 SM+'※ アンモニアは、水に溶けるとアルカリ性を示します。</p>'+
 hdg('中和')+
 '<p>酸の<b class="m">H⁺</b>と、アルカリの<b class="v">OH⁻</b>が結びついて、水ができる反応を、<b>中和</b>といいます。</p>'+EQNEUT+
 hdg('塩')+
 '<p>酸の<span class="v">陰イオン</span>と、アルカリの<span class="m">陽イオン</span>が結びついてできる物質を、<b>塩</b>といいます。</p>'+EQSALT+
 figNeut();

/* ---------- 問題・補充問題 ---------- */
var HOW='<p class="note" style="font-size:.8rem;margin:.2rem 0">点線の枠をタップして、語群から化学式を選びます。左の小さい枠は係数で、タップするたびに 2→3→4→空欄(1) と変わります。係数が1のときは、空欄のままにします。</p>';
/* s＝解答の式。名前は、3-3の解答と同じく、HClは塩化水素 */
var E1=[
 {k:"(1)",name:"塩酸と水酸化ナトリウムの中和",L:[["HCl",1],["NaOH",1]],R:[["H₂O",1],["NaCl",1]],
  ch:["OH⁻","NaCl","H₂O","HCl","H⁺","NaOH"],
  s:[["HCl"+nm("塩化水素"),"+"],["NaOH"+nm("水酸化ナトリウム"),"→"],["H₂O"+nm("水"),"+"],["NaCl"+nm("塩化ナトリウム")]]},
 {k:"(2)",name:"硫酸と水酸化カルシウムの中和",L:[["H₂SO₄",1],["Ca(OH)₂",1]],R:[["H₂O",2],["CaSO₄",1]],
  ch:["CaSO₄","H₂SO₄","OH⁻","Ca(OH)₂","H₂O","SO₄²⁻"],
  s:[["H₂SO₄"+nm("硫酸"),"+"],["Ca(OH)₂"+nm("水酸化カルシウム"),"→"],["2H₂O"+nm("水"),"+"],["CaSO₄"+nm("硫酸カルシウム")]]},
 {k:"(3)",name:"塩酸と水酸化カルシウムの中和",L:[["HCl",2],["Ca(OH)₂",1]],R:[["H₂O",2],["CaCl₂",1]],
  ch:["H₂O","Ca(OH)₂","CaCl₂","Ca²⁺","HCl","H⁺"],
  s:[["2HCl"+nm("塩化水素"),"+"],["Ca(OH)₂"+nm("水酸化カルシウム"),"→"],["2H₂O"+nm("水"),"+"],["CaCl₂"+nm("塩化カルシウム")]]}];
var E2=[
 {k:"(1)",name:"硝酸と水酸化ナトリウムの中和",L:[["HNO₃",1],["NaOH",1]],R:[["H₂O",1],["NaNO₃",1]],
  ch:["NO₃⁻","NaNO₃","HNO₃","H₂O","NaOH","OH⁻"],
  s:[["HNO₃"+nm("硝酸"),"+"],["NaOH"+nm("水酸化ナトリウム"),"→"],["H₂O"+nm("水"),"+"],["NaNO₃"+nm("硝酸ナトリウム")]]},
 {k:"(2)",name:"硫酸と水酸化ナトリウムの中和",L:[["H₂SO₄",1],["NaOH",2]],R:[["H₂O",2],["Na₂SO₄",1]],
  ch:["Na₂SO₄","NaOH","H₂O","Na⁺","H₂SO₄","SO₄²⁻"],
  s:[["H₂SO₄"+nm("硫酸"),"+"],["2NaOH"+nm("水酸化ナトリウム"),"→"],["2H₂O"+nm("水"),"+"],["Na₂SO₄"+nm("硫酸ナトリウム")]]},
 {k:"(3)",name:"塩酸と水酸化バリウムの中和",L:[["HCl",2],["Ba(OH)₂",1]],R:[["H₂O",2],["BaCl₂",1]],
  ch:["BaCl₂","H₂O","Ba²⁺","HCl","Ba(OH)₂","Cl⁻"],
  s:[["2HCl"+nm("塩化水素"),"+"],["Ba(OH)₂"+nm("水酸化バリウム"),"→"],["2H₂O"+nm("水"),"+"],["BaCl₂"+nm("塩化バリウム")]]}];
function parts(a){return a.map(function(e){return {label:e.k,text:'<b>'+e.name+'</b>',type:"eq",L:e.L,R:e.R,choices:e.ch}})}
function sol(a){return a.map(function(e){return '<p style="margin:.9rem 0 .15rem">'+e.k+' '+e.name+'</p>'+eqr(e.s,true)}).join('')}

/* ---------- イオンの数の変化(上下2つのグラフ)。+＝赤、−＝青。x＝加えた量(中性が1)、y＝イオンの数(最初の数が1) ---------- */
var GA=[["H⁺","m",[[0,1],[1,0],[1.5,0]]],["Cl⁻","v",[[0,1],[1.5,1]]],["Na⁺","m",[[0,0],[1.5,1.5]]],["OH⁻","v",[[0,0],[1,0],[1.5,0.5]]]];
var GB=[["OH⁻","v",[[0,1],[1,0],[1.5,0]]],["Na⁺","m",[[0,1],[1.5,1]]],["Cl⁻","v",[[0,0],[1.5,1.5]]],["H⁺","m",[[0,0],[1,0],[1.5,0.5]]]];
function gpanel(y0,t,G){
 var X0=40,XW=240,BASE=y0+138;
 function px(x){return X0+x*XW/1.5}
 function py(y){return BASE-y*60}
 var s=T(4,y0+14,12,t,"g")+
  '<line x1="'+px(1)+'" y1="'+(y0+30)+'" x2="'+px(1)+'" y2="'+BASE+'" stroke="'+BOX+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+
  '<line x1="'+X0+'" y1="'+(y0+26)+'" x2="'+X0+'" y2="'+BASE+'" stroke="'+MUTED+'" stroke-width="1.2"/>'+
  '<line x1="'+X0+'" y1="'+BASE+'" x2="'+(X0+XW+6)+'" y2="'+BASE+'" stroke="'+MUTED+'" stroke-width="1.2"/>'+
  '<text transform="translate(16,'+(BASE-48)+') rotate(-90)" font-size="12" class="g" text-anchor="middle" style="stroke:none">イオンの数</text>'+
  T(px(1),BASE+16,12,"中性","g","middle")+T(X0+XW/2-30,BASE+32,12,"加えた量","g","middle");
 G.forEach(function(g){
  var c=g[1]==="m"?RD:BL,pts=g[2].map(function(q){return n(px(q[0]))+","+n(py(q[1]))}).join(" "),e=g[2][g[2].length-1];
  s+='<polyline points="'+pts+'" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>'+
   T(px(e[0])+8,py(e[1])+5,13,g[0],g[1]+" b")});
 return s}
function figIons(){
 return '<div class="fig"><svg viewBox="0 0 340 360" role="img" aria-label="中和でのイオンの数の変化のグラフ2つ。上と下に並んでいる。横軸は加えた量で、中性は点線。上は、塩酸に水酸化ナトリウム水溶液を加えたとき。H⁺は減って、中性で0になる。Cl⁻は変わらない。Na⁺は0から増え続ける。OH⁻は、中性までは0で、そのあと増える。下は、水酸化ナトリウム水溶液に塩酸を加えたとき。OH⁻は減って、中性で0になる。Na⁺は変わらない。Cl⁻は0から増え続ける。H⁺は、中性までは0で、そのあと増える">'+
  gpanel(0,"塩酸に水酸化ナトリウム水溶液を加える",GA)+gpanel(182,"水酸化ナトリウム水溶液に塩酸を加える",GB)+'</svg></div>'}
var REF=figIons()+
 SM+'※ Na⁺とCl⁻は反応しないので、水溶液の中にそのまま残ります。</p>';

window.UNIT={
no:"3-4",title:"酸とアルカリ",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>次の中和の化学反応式を書きなさい。</p>'+HOW,parts:parts(E1)},
{type:"answer",html:sol(E1)},
{type:"problem",title:"補充問題",body:'<p>次の中和の化学反応式を書きなさい。</p>'+HOW,parts:parts(E2),solution:sol(E2)},
{type:"text",title:"イオンの数の変化",html:REF}
]};
})();
