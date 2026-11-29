(function(){
var BOX="#b4bbc3",MUTED="#5d6874",RD="#c2410c",BL="#1f5fa8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+' style="stroke:none">'+txt+'</text>'}
function arr(x1,x2,y,k){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="'+k+'" stroke-width="1.5"/><path d="M'+(x2-5)+','+(y-4)+' L'+x2+','+y+' L'+(x2-5)+','+(y+4)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}

/* ---------- 式の見せ方(3-2・3-3と同じ形) ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
function nm(x){return '<span style="font-size:.7rem;color:var(--muted)">('+x+')</span>'}
function R(t){return '<span class="m">'+t+'</span>'}
function B(t){return '<span class="v">'+t+'</span>'}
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
 eqr([["H₂SO₄"+nm("硫酸"),"→"],["2"+R("H⁺")+nm("水素イオン"),"+"],[B("SO₄²⁻")+nm("硫酸イオン")]])+
 eqr([["HNO₃"+nm("硝酸"),"→"],[R("H⁺")+nm("水素イオン"),"+"],[B("NO₃⁻")+nm("硝酸イオン")]],true)+
 lb('アルカリ',true)+
 eqr([["NaOH"+nm("水酸化ナトリウム"),"→"],[R("Na⁺")+nm("ナトリウムイオン"),"+"],[B("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["Ba(OH)₂"+nm("水酸化バリウム"),"→"],[R("Ba²⁺")+nm("バリウムイオン"),"+"],["2"+B("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["Ca(OH)₂"+nm("水酸化カルシウム"),"→"],[R("Ca²⁺")+nm("カルシウムイオン"),"+"],["2"+B("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["NH₃"+nm("アンモニア"),"+"],["H₂O","→"],[R("NH₄⁺")+nm("アンモニウムイオン"),"+"],[B("OH⁻")+nm("水酸化物イオン")]],true));

/* ---------- 塩：酸の陰イオン(青)＋アルカリの陽イオン(赤)→塩(黒) ---------- */
var EQSALT=box(
 lb('水に溶けやすい塩(電離している)')+
 eqr([[B("Cl⁻"),"+"],[R("Na⁺"),"→"],["NaCl"+nm("塩化ナトリウム")]])+
 lb('水に溶けにくい塩(沈殿ができる)',true)+
 eqr([[B("SO₄²⁻"),"+"],[R("Ba²⁺"),"→"],["BaSO₄"+nm("硫酸バリウム")]],true));

/* ---------- 中和 ---------- */
var EQNEUT=box(eqr([[R("H⁺")+nm("水素イオン"),"+"],[B("OH⁻")+nm("水酸化物イオン"),"→"],["H₂O"+nm("水")]],true));
var EQEX=box(lb('化学反応式(硫酸と水酸化カルシウム)')+
 eqr([["H₂SO₄"+nm("硫酸"),"+"],["Ca(OH)₂"+nm("水酸化カルシウム"),"→"],["2H₂O"+nm("水"),"+"],["CaSO₄"+nm("硫酸カルシウム")]],true));

/* 図：硫酸と水酸化カルシウムのイオン。H⁺とOH⁻→水、SO₄²⁻とCa²⁺→塩 */
function ibox(cx,y,w,txt,k){
 var c=k==="m"?RD:k==="v"?BL:BOX;
 return '<rect x="'+n(cx-w/2)+'" y="'+y+'" width="'+w+'" height="26" rx="8" fill="#fff" stroke="'+c+'" stroke-width="1.5"/>'+
  T(cx,y+19,15,txt,(k==="x"?"":k+" ")+"b","middle")}
function figNeut(){
 var C1=60,C2=164,C3=291,ys=[26,64,102],R3=[["H⁺","m","OH⁻","v","H₂O"],["H⁺","m","OH⁻","v","H₂O"],["SO₄²⁻","v","Ca²⁺","m","CaSO₄"]],
  s=T(C1,14,11,"硫酸","g","middle")+T(C2,14,11,"水酸化カルシウム","g","middle")+T(C3,14,11,"水と塩","g","middle");
 R3.forEach(function(r,i){var y=ys[i];
  s+=ibox(C1,y,60,r[0],r[1])+T(112,y+19,15,"+","g","middle")+ibox(C2,y,60,r[2],r[3])+arr(206,246,y+13,MUTED)+ibox(C3,y,70,r[4],"x")});
 return '<div class="fig"><svg viewBox="0 0 340 134" role="img" aria-label="硫酸と水酸化カルシウムの中和の図。硫酸からH⁺が2個とSO₄²⁻が1個、水酸化カルシウムからOH⁻が2個とCa²⁺が1個。H⁺とOH⁻の組は、それぞれ水H₂Oになる。SO₄²⁻とCa²⁺の組は、塩のCaSO₄になる">'+s+'</svg></div>'}

var POINT=hdg('酸とアルカリ',true)+
 '<p>水に溶けて電離し、<b class="m">H⁺</b>を出す物質を<b>酸</b>、<b class="v">OH⁻</b>を出す物質を<b>アルカリ</b>といいます。</p>'+EQAA+
 SM+'※ 塩酸・硫酸・硝酸・炭酸・酢酸などの「酸」は、酸性の「酸」。酸化銅・酸化銀・二酸化炭素などの「酸」は、酸素の「酸」で、別のものです。</p>'+
 SM+'※ アンモニアは、水に溶けるとアルカリ性を示します。</p>'+
 hdg('塩')+
 '<p>酸の<span class="v">陰イオン</span>と、アルカリの<span class="m">陽イオン</span>が結びついてできる物質を、<b>塩</b>といいます。</p>'+EQSALT+
 hdg('中和')+
 '<p>酸の<b class="m">H⁺</b>と、アルカリの<b class="v">OH⁻</b>が結びついて、水ができる反応を、<b>中和</b>といいます。</p>'+EQNEUT+
 figNeut()+EQEX;

/* ---------- 問題・補充問題 ---------- */
var HOW='<p class="note" style="font-size:.8rem;margin:.2rem 0">点線の枠をタップして、語群から化学式を選びます。左の小さい枠は係数で、タップするたびに 2→3→4→空欄(1) と変わります。係数が1のときは、空欄のままにします。</p>';
/* s＝解答の式。名前は、3-3の解答と同じく、HClは塩化水素 */
var E1=[
 {k:"(1)",name:"塩酸と水酸化ナトリウムの中和",L:[["HCl",1],["NaOH",1]],R:[["H₂O",1],["NaCl",1]],
  ch:["OH⁻","NaCl","H₂O","HCl","H⁺","NaOH"],
  s:[["HCl"+nm("塩化水素"),"+"],["NaOH"+nm("水酸化ナトリウム"),"→"],["H₂O"+nm("水"),"+"],["NaCl"+nm("塩化ナトリウム")]]},
 {k:"(2)",name:"硫酸と水酸化バリウムの中和",L:[["H₂SO₄",1],["Ba(OH)₂",1]],R:[["H₂O",2],["BaSO₄",1]],
  ch:["BaSO₄","H₂SO₄","OH⁻","Ba(OH)₂","H₂O","SO₄²⁻"],
  s:[["H₂SO₄"+nm("硫酸"),"+"],["Ba(OH)₂"+nm("水酸化バリウム"),"→"],["2H₂O"+nm("水"),"+"],["BaSO₄"+nm("硫酸バリウム")]]},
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

window.UNIT={
no:"3-4",title:"酸とアルカリ",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>次の中和の化学反応式を書きなさい。</p>'+HOW,parts:parts(E1)},
{type:"answer",html:sol(E1)},
{type:"problem",title:"補充問題",body:'<p>次の中和の化学反応式を書きなさい。</p>'+HOW,parts:parts(E2),solution:sol(E2)}
]};
})();
