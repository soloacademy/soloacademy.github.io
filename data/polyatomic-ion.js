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

/* ---------- 図1：原子のまとまり(枠の中に原子、右上に電荷、下に式) ---------- */
function grp(bx,atoms,chg,k,f){
 var c=k==="m"?RED:BLUE,s='<rect x="'+bx+'" y="18" width="100" height="40" rx="10" fill="#fff" stroke="'+c+'" stroke-width="1.5"/>';
 atoms.forEach(function(a,i){s+=T(bx+10+i*20,44,16,a,"","middle",NS)});
 return s+T(bx+105,26,16,chg,k+" b","start",NS)+T(bx+50,84,16,f,k+" b","middle",NS)}
function figGroup(){
 var s=grp(20,["N","H","H","H","H"],"+","m","NH₄⁺")+grp(196,["S","O","O","O","O"],"2"+MN,"v","SO₄²⁻");
 return '<div class="fig" style="margin-top:.2rem"><svg viewBox="0 0 340 96" role="img" aria-label="多原子イオンの図。丸みのある枠の中に原子が並び、枠の右上に電荷が書いてある。左は、窒素N1個と水素H4個がまとまった、アンモニウムイオンNH₄⁺で、電荷は+。右は、硫黄S1個と酸素O4個がまとまった、硫酸イオンSO₄²⁻で、電荷は2−">'+s+'</svg></div>'}

/* ---------- 図2：覚える5つ(電荷ごとの枠。+＝赤、−＝青、名前＝灰) ---------- */
var GRP=[
 {c:"m",x:4,w:172,y:0,o:48,L:["nh4"]},
 {c:"v",x:4,w:172,y:50,o:48,L:["oh","no3"]},
 {c:"v",x:184,w:152,y:0,o:54,L:["co3","so4"]}];
function figList(){
 var s='',al=[];
 GRP.forEach(function(g){
  var h=g.L.length*22+16;
  s+='<rect x="'+g.x+'" y="'+g.y+'" width="'+g.w+'" height="'+h+'" rx="14" fill="#fff" stroke="'+(g.c==="m"?RED:BLUE)+'" stroke-width="1.5"/>';
  g.L.forEach(function(k,i){var r=ION[k],y=g.y+24+i*22;
   s+=T(g.x+14,y,16,r[0],g.c+' b','start',NS)+T(g.x+14+g.o,y,10,'('+r[1]+'イオン)','g','start',NS);
   al.push(r[1]+'イオン'+r[0])})});
 return '<div class="fig"><svg viewBox="0 0 340 112" role="img" aria-label="覚える多原子イオンの一覧。'+al.join('、')+'">'+s+'</svg></div>'}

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
var POINT='<p>2種類以上の原子が結びついたまま、全体でイオンになるものを、<b>多原子イオン</b>といいます。</p>'+figGroup()+
 SM+'※ 電荷は、まとまり全体につきます。</p>'+
 figList();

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
