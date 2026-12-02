(function(){
var BOX="#b4bbc3",MUTED="#5d6874",RD="#c2410c",BL="#1f5fa8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+' style="stroke:none">'+txt+'</text>'}

/* ---------- 式の見せ方(3-2・3-3と同じ形) ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
function nm(x){return '<span style="font-size:.75rem;color:var(--muted)">('+x+')</span>'}
function R(t){return '<span class="m">'+t+'</span>'}
function B(t){return '<span class="v">'+t+'</span>'}
function Pc(t){return '<span class="m">'+t+'</span>'}
function Q(t){return '<span class="v">'+t+'</span>'}
function eqr(a,last){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.45rem;row-gap:.05rem;font-size:.95rem;margin:0 0 '+(last?'0':'.6rem')+'">'+
 a.map(function(x){return '<span style="white-space:nowrap">'+x[0]+(x[1]?'<span style="margin-left:.35rem">'+x[1]+'</span>':'')+'</span>'}).join('')+'</div>'}
function lb(t,top){return '<p class="note" style="font-size:.8rem;margin:'+(top?'.7rem':'0')+' 0 .1rem">'+t+'</p>'}
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function box(h){return '<div class="formula" style="white-space:normal;padding:.8rem 1rem">'+h+'</div>'}

/* ---------- 酸とアルカリ：電離の式7つ ---------- */
var EQAA=box(
 lb('酸')+
 eqr([["HCl"+nm("塩化水素"),"→"],[R("H⁺")+nm("水素イオン"),"+"],["Cl⁻"+nm("塩化物イオン")]])+
 eqr([["H₂SO₄"+nm("硫酸"),"→"],["2"+R("H⁺")+nm("水素イオン"),"+"],["SO₄²⁻"+nm("硫酸イオン")]])+
 eqr([["HNO₃"+nm("硝酸"),"→"],[R("H⁺")+nm("水素イオン"),"+"],["NO₃⁻"+nm("硝酸イオン")]],true)+
 lb('アルカリ',true)+
 eqr([["NaOH"+nm("水酸化ナトリウム"),"→"],["Na⁺"+nm("ナトリウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]])+
 eqr([["NH₃"+nm("アンモニア"),"+"],["H₂O","→"],["NH₄⁺"+nm("アンモニウムイオン"),"+"],[Q("OH⁻")+nm("水酸化物イオン")]],true));

/* ---------- 塩：酸の陰イオン(青)＋アルカリの陽イオン(赤)→塩(黒) ---------- */
var EQSALT=box(
 lb('水に溶けやすい塩(電離している)')+
 eqr([["Cl⁻","+"],["Na⁺","→"],["NaCl"+nm("塩化ナトリウム")]])+
 lb('水に溶けにくい塩(沈殿ができる)',true)+
 eqr([["SO₄²⁻","+"],["Ba²⁺","→"],["BaSO₄"+nm("硫酸バリウム")]],true));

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
  G=[[["H⁺","m"],["H⁺","m"],["SO₄²⁻","x"]],[["OH⁻","v"],["OH⁻","v"],["Ba²⁺","x"]],[["H₂O","x"],["H₂O","x"],null],[null,null,["BaSO₄","x"]]],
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
 '<p>酸の陰イオンと、アルカリの陽イオンが結びついてできる物質を、<b><ruby>塩<rt style="font-size:.75rem">えん</rt></ruby></b>といいます。</p>'+EQSALT+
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
function parts(a){return a.map(function(e){return {label:e.k,text:'<b>'+e.name+'</b>',type:"eq",L:e.L,R:e.R,choices:e.ch}})}
function sol(a){return a.map(function(e){return '<p style="margin:.9rem 0 .15rem">'+e.k+' '+e.name+'</p>'+eqr(e.s,true)}).join('')}

/* ---------- イオンの数の変化：塩酸に水酸化ナトリウム水溶液を加える。グラフ4つ(ア〜エ)を2列2段。x＝加えた量(中性が1)、y＝イオンの数(最初のH⁺が1) ---------- */
var GL=[["ア","Na⁺","k",[[0,0],[3,3]],"0から増え続ける"],
 ["イ","OH⁻","v",[[0,0],[2,0],[3,1]],"中性まで0で、そのあと増える"],
 ["ウ","Cl⁻","k",[[0,2],[3,2]],"変わらない"],
 ["エ","H⁺","m",[[0,2],[2,0],[3,0]],"減って、中性で0になる"]];
function gp(ox,oy,g,named){
 var X0=ox+34,XW=120,BASE=oy+100,c=named?(g[2]==="m"?RD:g[2]==="v"?BL:"#26303b"):"#26303b";
 function px(x){return X0+x*XW/3}
 function py(y){return BASE-y*27}
 return T(ox+4,oy+14,14,g[0],"b")+(named?T(X0-8,py(2)+4.5,13,"2個","g","end")+'<line x1="'+(X0-4)+'" y1="'+py(2)+'" x2="'+X0+'" y2="'+py(2)+'" stroke="'+MUTED+'" stroke-width="1.2"/>'+T(px(2),BASE+17,13,"2回目","g","middle"):"")+(named?T(ox+24,oy+14,14,g[1],g[2]+" b"):"")+
  '<line x1="'+n(px(2))+'" y1="'+(oy+20)+'" x2="'+n(px(2))+'" y2="'+BASE+'" stroke="'+BOX+'" stroke-width="1.2" stroke-dasharray="3 3"/>'+
  '<line x1="'+X0+'" y1="'+(oy+18)+'" x2="'+X0+'" y2="'+BASE+'" stroke="'+MUTED+'" stroke-width="1.2"/>'+
  '<line x1="'+X0+'" y1="'+BASE+'" x2="'+(X0+XW+6)+'" y2="'+BASE+'" stroke="'+MUTED+'" stroke-width="1.2"/>'+
  '<polyline points="'+g[3].map(function(q){return n(px(q[0]))+","+n(py(q[1]))}).join(" ")+'" fill="none" stroke="'+c+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'}
function figG(named){
 var s='',al=[];
 GL.forEach(function(g,i){s+=gp((i%2)*176,Math.floor(i/2)*(named?130:118),g,named);al.push(g[0]+(named?"は、"+g[1]+"。":"は、")+g[4])});
 return '<div class="fig"><svg viewBox="0 0 340 '+(named?252:222)+'" role="img" aria-label="塩酸に水酸化ナトリウム水溶液を加えたときの、イオンの数の変化を表すグラフ4つ。横軸は加えた'+(named?"回数":"量")+'、縦軸はイオンの数。'+(named?"縦軸の目盛は2個、横軸の目盛は2回目で、":"")+'点線は中性。'+al.join('。')+'">'+s+'</svg></div>'}
var QG='<p>塩酸に水酸化ナトリウム水溶液を加えていきます。次のイオンの数の変化を表すグラフを、ア〜エから選びなさい。</p>'+figG(false)+SM+'※ 横は加えた量、縦はイオンの数です。点線は中性です。</p>';
/* ---------- 解答の図：ビーカーに、H⁺とCl⁻を2個ずつ。Na⁺とOH⁻を1個ずつ加えていく(0〜3回目。2回目が中性)。場所は固定：H⁺(1段目)、Cl⁻(2段目)、Na⁺(3段目と4段目の左)、OH⁻(4段目の右) ---------- */
function ib(cx,y,txt,k){var c=k==="m"?RD:k==="v"?BL:k==="w"?"url(#hw2)":BOX;
 return '<rect x="'+n(cx-26)+'" y="'+y+'" width="52" height="24" rx="7" fill="#fff" stroke="'+c+'" stroke-width="1.4"/>'+T(cx,y+17.5,14,txt,(k==="x"||k==="w"?"":k+" ")+"b","middle")}
function harr(x1,x2,y){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="#26303b" stroke-width="2"/><path d="M'+(x2-8)+','+(y-6)+' L'+x2+','+y+' L'+(x2-8)+','+(y+6)+'" fill="none" stroke="#26303b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'}
function figBeaker(){
 var s='<defs><linearGradient id="hw2" x1="0" y1="0" x2="1" y2="0"><stop offset="0.5" stop-color="'+RD+'"/><stop offset="0.5" stop-color="'+BL+'"/></linearGradient></defs>',al=[],k,i,OY=206,WC=["#fdf5c8","#fdf5c8","#dff2db","#dce9f8"],TT=["(酸性)","(酸性)","(中性)","(アルカリ性)"],NMK=["最初","1回目","2回目","3回目"];
 for(k=0;k<4;k++){
  var ox=k%2?206:6,oy=k<2?0:OY,hN=Math.max(0,2-k),nN=k,oN=k===3?1:0,wN=Math.min(2,k),cx=[ox+34,ox+94];
  function ry(r){return oy+38+r*30}
  s+='<path d="M'+ox+','+(oy+32)+' V'+(oy+148)+' Q'+ox+','+(oy+162)+' '+(ox+14)+','+(oy+162)+' H'+(ox+114)+' Q'+(ox+128)+','+(oy+162)+' '+(ox+128)+','+(oy+148)+' V'+(oy+32)+' Z" fill="'+WC[k]+'" stroke="none"/>'+
   '<path d="M'+ox+','+(oy+24)+' V'+(oy+148)+' Q'+ox+','+(oy+162)+' '+(ox+14)+','+(oy+162)+' H'+(ox+114)+' Q'+(ox+128)+','+(oy+162)+' '+(ox+128)+','+(oy+148)+' V'+(oy+24)+'" fill="none" stroke="'+BOX+'" stroke-width="1.8"/>'+
   T(ox+64,oy+16,14,NMK[k]+TT[k],"b","middle");
  for(i=0;i<hN;i++)s+=ib(cx[i],ry(0),"H⁺","m");
  for(i=hN;i<hN+wN&&i<2;i++)s+=ib(cx[i],ry(0),"H₂O","w");
  for(i=0;i<2;i++)s+=ib(cx[i],ry(1),"Cl⁻","x");
  for(i=0;i<nN;i++)s+=ib(cx[i===2?0:i],ry(i===2?3:2),"Na⁺","x");
  if(oN)s+=ib(cx[1],ry(3),"OH⁻","v");
  al.push(NMK[k]+TT[k]+"は、H⁺"+hN+"個、H₂O"+wN+"個、Cl⁻2個、Na⁺"+nN+"個、OH⁻"+oN+"個")}
 /* 矢印：NaOH水溶液を加える。0→1、2→3は横の矢印、1→2は下に折れる矢印 */
 s+=harr(144,196,96)+T(170,88,14,'Na<tspan class="v">OH</tspan>',"g","middle")+
  harr(144,196,OY+96)+T(170,OY+88,14,'Na<tspan class="v">OH</tspan>',"g","middle")+
  '<path d="M270,168 V188 H70 V'+(OY-4)+'" fill="none" stroke="#26303b" stroke-width="2" stroke-linejoin="round"/>'+
  '<path d="M62,'+(OY-12)+' L70,'+(OY-4)+' L78,'+(OY-12)+'" fill="none" stroke="#26303b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'+
  T(170,182,14,'Na<tspan class="v">OH</tspan>',"g","middle");
 return '<div class="fig"><svg viewBox="0 0 340 '+(OY+170)+'" role="img" aria-label="塩酸にH⁺とCl⁻が2個ずつ入ったビーカーに、NaOHを加えて、Na⁺とOH⁻を1個ずつ加えていく図。0回目、1回目、2回目、3回目の順に、矢印でつながっている。'+al.join('。')+'">'+s+'</svg></div>'}
var SOLG=figBeaker()+SM+'※ 赤と青の枠の H₂O は、'+R('H⁺')+'と'+B('OH⁻')+'が結びついてできた水です。</p>'+figG(true);
function gq(lab,k,ans){return {label:'<b'+(k?' class="'+k+'"':'')+'>'+lab[0]+'</b>',type:"choice",choices:["ア","イ","ウ","エ"],accept:[ans]}}

window.UNIT={
no:"3-4",title:"酸とアルカリ",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>次の中和の化学反応式を書きなさい。</p>'+HOW,parts:parts(E1)},
{type:"answer",html:sol(E1)},
{type:"problem",title:"補充問題",body:QG,
 parts:[gq(["Cl⁻","塩化物イオン"],"","ウ"),gq(["Na⁺","ナトリウムイオン"],"","ア"),gq(["H⁺","水素イオン"],"m","エ"),gq(["OH⁻","水酸化物イオン"],"v","イ")],
 solution:SOLG}
]};
})();
