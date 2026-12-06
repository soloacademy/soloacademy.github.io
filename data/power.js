(function(){
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}

/* 関係図(上＝左×右。2-16のオームの円と同じ形)：o.t・o.l・o.r＝[記号,(名前)]、o.tv・o.lv・o.rv＝値、o.ans＝答えの位置(t・l・r)。分かっている値は灰色、答えは色つき */
function tri(o){
 var CX=150,CY=95,R=70,GL="#8a949f",MU="#5d6874",FS=21.5,b='',lab,nm=["上","左下","右下"];
 function vc(k){return k===o.ans?"b":"g b"}
 b+='<circle cx="'+CX+'" cy="'+CY+'" r="'+R+'" fill="#fff" stroke="'+GL+'" stroke-width="1.2"/>'+
  line(CX-R,CY,CX+R,CY,GL,1.2)+line(CX,CY,CX,CY+R,GL,1.2)+
  T(CX-30,CY+8,20,"÷","b","middle")+T(CX+30,CY+8,20,"÷","b","middle")+T(CX,CY+36,16,"×","b","middle")+
  TN(CX,CY-34,22,o.t[0],"m b","middle")+TN(CX,CY-14,12,o.t[1],"g","middle")+
  TN(CX-30,CY+33,20,o.l[0],"b","middle")+TN(CX-30,CY+49,12,o.l[1],"g","middle")+
  TN(CX+30,CY+33,20,o.r[0],"v b","middle")+TN(CX+30,CY+49,12,o.r[1],"g","middle");
 if(o.tv)b+=line(201,37,167,52,MU,1)+T(203,43,FS,o.tv,vc("t","m"));
 if(o.lv)b+=line(62,156,107,126,MU,1)+T(58,CY+R,FS,o.lv,vc("l","b"),"end");
 if(o.rv)b+=line(238,156,193,126,MU,1)+T(242,CY+R,FS,o.rv,vc("r","v"));
 lab="関係図。1つの円で、上が"+o.t[1].replace(/[()]/g,"")+"("+o.t[0]+")、左下が"+o.l[1].replace(/[()]/g,"")+"("+o.l[0]+")、右下が"+o.r[1].replace(/[()]/g,"")+"("+o.r[0]+")。左下と右下の間は×、上と左下の間、上と右下の間は÷"+
  (o.tv?"。上は"+o.tv:"")+(o.lv?"。左下は"+o.lv:"")+(o.rv?"。右下は"+o.rv:"")+(o.ans?"。答えは"+nm[["t","l","r"].indexOf(o.ans)]:"");
 return '<div class="fig" style="margin:.4rem 0;width:12rem;flex:0 0 auto"><svg viewBox="-24 18 348 158" role="img" aria-label="'+lab+'">'+b+'</svg></div>'}
var NV=["V","(電圧)"],NA=["A","(電流)"],NR=["Ω","(抵抗)"];
/* 図と文を並べる(せまい画面では、図の下に文) */
function st(m,t){return '<div style="display:grid;grid-template-columns:1.4rem 1fr;margin:.2rem 0"><span style="font-size:.8rem;color:var(--muted)">'+m+'</span><span>'+t+'</span></div>'}
function row(fig,txt){return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0 1rem;margin:.9rem 0">'+fig+'<div style="flex:1 1 8rem">'+txt+'</div></div>'}

/* ---------- 図の共通(この3つの図だけで使う) ---------- */
var INK="#26303b",RED="#c2410c",BLUE="#1f5fa8",GL="#8a949f",LIGHT="#b7791f";
function figBox(y0,h,label,body){return '<div class="fig" style="margin:.4rem 0"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}

/* ---------- 電力：電球の明るさ比べ(塾長提供のアイコン1つを、左右で使う。光の点：100W＝7個、40W＝5個。下に、100V-○Wと電流の計算) ---------- */
var IB="data:image/png;base64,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";
function dots(cx,cy,angles){
 return angles.map(function(g){var a=g*Math.PI/180;
  return '<line x1="'+n(cx+40*Math.sin(a))+'" y1="'+n(cy-40*Math.cos(a))+'" x2="'+n(cx+52*Math.sin(a))+'" y2="'+n(cy-52*Math.cos(a))+'" stroke="#4c4c4c" stroke-width="5" stroke-linecap="round"/>'}).join('')}
function figPower(){
 var X=[85,255],W=["100","40"],A=["1","0.4"],G=[[0,45,-45,90,-90,135,-135],[-135,-67.5,0,67.5,135]],s='',i,x1,y=176;
 for(i=0;i<2;i++){x1=X[i]-45;
  s+='<image href="'+IB+'" x="'+(X[i]-50)+'" y="26" width="100" height="100"/>'+dots(X[i],57,G[i])+
   T(X[i],154,16,'100V-<tspan class="m">'+W[i]+'W</tspan>',"b","middle")+
   /* 100V × □ ＝ ○W：□に、流れる電流を入れる */
   T(x1,y,13,"100V",null,"end")+T(x1+12,y,13,"×",null,"middle")+
   '<rect x="'+(x1+22)+'" y="'+(y-16)+'" width="36" height="22" rx="4" fill="#fff" stroke="#9aa5b1" stroke-width="1.2"/>'+
   TN(x1+40,y,13,A[i]+"A","v b","middle")+
   T(x1+68,y,13,"＝",null,"middle")+T(x1+79,y,13,W[i]+"W","m")+
   T(X[i],210,12,i?"暗い":"明るい","g","middle")}
 return figBox(0,218,"電球の図。同じ電球のアイコンが2つ並ぶ。左は100V-100Wの電球で、光の点が7個あり、明るい。式は、100V × □ ＝ 100Wで、□に入る流れる電流は1A。右は100V-40Wの電球で、光の点が5個あり、暗い。光の点は、上と、左下と右下、その間に1つずつ。式は、100V × □ ＝ 40Wで、□に入る流れる電流は0.4A。電力が大きいほど、明るい",s)}

/* ---------- 熱量(J)：電熱線で水が温まる ---------- */
function ar(x,y1,y2){return line(x,y1,x,y2,RED,1.5)+'<path d="M'+(x-4)+','+(y2+6)+' L'+x+','+y2+' L'+(x+4)+','+(y2+6)+'" fill="none" stroke="'+RED+'" stroke-width="1.5"/>'}
function ld(x1,y1,x2,y2){return line(x1,y1,x2,y2,INK,1)+'<circle cx="'+x2+'" cy="'+y2+'" r="2.5" fill="'+INK+'"/>'}
function figHeat(){
 var s='<rect x="71" y="72" width="178" height="57" fill="#cfe0f3"/>'+
  '<path d="M70,48 V130 H250 V48" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"/>'+
  /* 電熱線(コイル)と、外へ出る2本の線 */
  line(90,112,90,34,INK,1.5)+line(150,112,150,34,INK,1.5)+
  '<circle cx="90" cy="34" r="3" fill="'+INK+'"/><circle cx="150" cy="34" r="3" fill="'+INK+'"/>'+
  '<path d="M90,112 L95,104 L105,120 L115,104 L125,120 L135,104 L145,120 L150,112" fill="none" stroke="'+INK+'" stroke-width="2" stroke-linejoin="round"/>'+
  /* 熱(赤い矢印) */
  ar(105,100,90)+ar(120,100,90)+ar(135,100,90)+TN(120,85,12,"熱量(J)","m b","middle")+
  /* 温度計 */
  '<rect x="201" y="30" width="8" height="82" rx="4" fill="#fff" stroke="'+INK+'" stroke-width="1.2"/>'+
  '<circle cx="205" cy="118" r="7" fill="'+RED+'" stroke="'+INK+'" stroke-width="1.2"/>'+
  line(205,118,205,62,RED,3)+
  line(90,34,90,16,INK,1.5)+line(90,16,118,16,INK,1.5)+line(118,8,118,24,INK,1.5)+line(124,11,124,21,INK,1.5)+line(124,16,150,16,INK,1.5)+line(150,16,150,34,INK,1.5)+
  T(4,117,13,"電熱線","b")+ld(48,113,92,113)+
  T(262,64,13,"温度計","b")+ld(258,60,211,62);
 return figBox(4,140,"熱量の図。水の入った容器の中に、電熱線と温度計がある。電熱線の2本の線は、上で電池につながっている。電熱線に電流を流すと、熱が出て、水が温まる。温度計の液が上がる。熱の量の単位はジュール(J)",s)}

/* ---------- 電力量(Wh)：家電(ドライヤー) × 時計 ＝ 電力量 ---------- */
function figWh(){
 var s=
  /* ドライヤー(本体・ふき出し口・にぎり・風) */
  '<rect x="39" y="28" width="48" height="26" rx="10" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'+
  '<rect x="29" y="32" width="10" height="18" rx="2" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'+
  '<rect x="56" y="54" width="12" height="26" rx="3" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'+
  line(12,35,22,35,GL,1.5)+line(12,41,22,41,GL,1.5)+line(12,47,22,47,GL,1.5)+
  T(58,106,18,"1200W","m b","middle")+
  T(118,60,22,"×","b","middle")+
  /* 時計 */
  '<circle cx="175" cy="52" r="26" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'+
  line(175,28,175,33,INK,1.5)+line(175,71,175,76,INK,1.5)+line(151,52,156,52,INK,1.5)+line(194,52,199,52,INK,1.5)+
  line(175,52,175,37,INK,2)+line(175,52,188,59,INK,1.5)+
  T(175,106,18,"2時間","v b","middle")+
  T(232,60,22,"＝","b","middle")+
  T(290,59,20,"2400Wh","m b","middle");
 return figBox(0,116,"電力量の図。左はドライヤーで1200W。その右に、かけ算の記号と、2時間を表す時計。さらに右に、等号と2400Wh。電力量は、電力に、使った時間をかけたもの",s)}

/* 文章。 */
function M(t){return '<span class="m">'+t+'</span>'}
function V(t){return '<span class="v">'+t+'</span>'}
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HD='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hd(x,first){return '<h3 style="'+HD+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function F(h){return '<div class="formula" style="white-space:normal">'+h+'</div>'}

function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var POINT=
 hd('オームの法則と電力',true)+
 '<p>'+nw('電力は、')+nw('1秒あたりに消費される')+nw('電気エネルギーの量です。')+nw('単位は、')+nw('W(ワット)です。')+'</p>'+
 tri({t:NV,l:NR,r:NA}).replace('width:12rem','width:14rem')+
 SM+'※ '+nw('オームの法則は、')+nw('2-16で学びました。')+'</p>'+
 '<p>'+nw('Ω＝V÷A の÷を、')+nw('×にかえると、')+nw('電力の式になります。')+'</p>'+
 F('<span style="color:var(--muted)">①</span> '+nw('Ω(抵抗)')+' ＝ '+nw('V(電圧)')+' '+M('<b>÷</b>')+' '+nw('A(電流)')+'<br><span style="color:var(--muted)">②</span> '+nw(M('W(電力)'))+' ＝ '+nw('V(電圧)')+' '+M('<b>×</b>')+' '+nw(V('A(電流)'))).replace('white-space:normal','white-space:normal;font-size:.9rem')+
 '<p>'+nw('(例) 100Vの電源に、')+nw('100Wと40Wの電球を')+nw('つなぐ。')+'</p>'+
 figPower()+
 hd('電力量(J)')+
 '<p>'+nw('電力(W)に、')+nw('使った時間(秒)をかけたものが、')+nw('<b>電力量(J)</b>です。')+'</p>'+
 '<p>'+nw('③ J ＝ W × 何だっけ？')+'</p>'+
 F('<span style="color:var(--muted)">③</span> '+nw(M('J(電力量)'))+' ＝ '+nw('W(電力)')+' × '+nw(V('秒(時間)'))).replace('white-space:normal','white-space:normal;font-size:.9rem')+
 figHeat()+
 '<p>'+nw('(例) 20W × 15秒 ＝ <b>300J</b>')+'</p>'+
 hd('電力量(Wh)')+
 '<p>'+nw('時間を、')+nw('秒でなく、')+nw('時間(h)ではかると、')+nw('電力量は、')+nw('<b>Wh</b>で表せます。')+'</p>'+
 F('<span style="color:var(--muted)">④</span> '+nw(M('Wh(電力量)'))+' ＝ '+nw('W(電力)')+' × '+nw(V('h(時間)'))).replace('white-space:normal','white-space:normal;font-size:.9rem')+
 figWh()+
 F('1Wh ＝ 3600J')+
 SM+'※ '+nw('③のJの式を忘れたら、')+nw('先に④のWhの式を')+nw('思い出します。')+nw('Wh ＝ W × h だから、')+nw('hを秒にかえて、')+nw('J ＝ W × 秒です。')+nw('1h ＝ 3600秒です。')+'</p>';

function Q(a){return a.map(function(t,i){return '<p>('+(i+1)+') '+t+'</p>'}).join('')}
var QBODY=Q([
 nw('100Vの電源につなぐと、')+nw('5Aの電流が流れる')+nw('電気ストーブがある。')+nw('この電気ストーブの')+nw('電力(W)を求めなさい。'),
 nw('100Vの電源につなぐと、')+nw('800Wの電力を消費する')+nw('電子レンジがある。')+nw('流れる電流(A)を求めなさい。'),
 nw('40Wの電球を、')+nw('25秒間つけた。')+nw('消費した電力量(J)を求めなさい。')]);

/* 解答(W・J・Whは円を使わず、式→代入の手順。色は付けず、答えだけ黒の太字) */
function sol(k,steps){return '<p style="margin:.9rem 0 .2rem">'+k+'</p>'+steps.map(function(t,i){return st(['①','②','③'][i],t)}).join('')}
function sub(a,b){return nw(a)+' ＝ '+nw('<b>'+b+'</b>')}
var FW=nw('W(電力)')+' ＝ '+nw('V(電圧) × A(電流)'),
 FA=nw('A(電流)')+' ＝ '+nw('W(電力) ÷ V(電圧)'),
 FJ=nw('J(電力量)')+' ＝ '+nw('W(電力) × 秒(時間)'),
 FH=nw('Wh(電力量)')+' ＝ '+nw('W(電力) × h(時間)'),
 FT=nw('h(時間)')+' ＝ '+nw('Wh(電力量) ÷ W(電力)');

var ANS=
 sol('(1)',[FW,sub('100V × 5A','500W')])+
 sol('(2)',[FA,sub('800W ÷ 100V','8A')])+
 sol('(3)',[FJ,sub('40W × 25秒','1000J')]);

var SBODY=Q([
 nw('6Vの電源につないだ')+nw('豆電球に、')+nw('0.5Aの電流が流れた。')+nw('豆電球の電力(W)を求めなさい。'),
 nw('100Wの電球を、')+nw('2分間つけた。')+nw('消費した電力量(J)を求めなさい。'),
 nw('600Wの電気器具を、')+nw('3時間使った。')+nw('消費した')+nw('電力量(Wh)を求めなさい。'),
 nw('1500Wの電気ヒーターを、')+nw('30分間使った。')+nw('消費した')+nw('電力量(Wh)を求めなさい。'),
 nw('50Wの電気器具を使って、')+nw('200Whの電力量を')+nw('消費した。')+nw('使った時間は何時間か。'),
 nw('20Ωの抵抗に、')+nw('10Vの電圧を加えた。')+nw('流れる電流(A)と、')+nw('消費する電力(W)を求めなさい。')]);

var SOL2=
 sol('(1)',[FW,sub('6V × 0.5A','3W')])+
 sol('(2)',['2分 ＝ 120秒',FJ,sub('100W × 120秒','12000J')])+
 sol('(3)',[FH,sub('600W × 3h','1800Wh')])+
 sol('(4)',['30分 ＝ 0.5h',FH,sub('1500W × 0.5h','750Wh')])+
 sol('(5)',[FT,sub('200Wh ÷ 50W','4h')])+
 '<p style="margin:1.4rem 0 0">(6) 先に電流、次に電力</p>'+
 row(tri({t:NV,l:NR,r:NA,tv:'10V',lv:'20Ω',rv:'0.5A',ans:'r'}),st('①','10V ÷ 20Ω ＝ <b>0.5A</b>'))+
 st('②',FW)+st('③',sub('10V × 0.5A','5W'));

/* ---------- 参考：電力量と熱量の違い(電力量＝赤、熱量＝青、逃げた分＝灰色) ---------- */
function figRef(){
 var FR="#fdefe8",FB="#e3edf8",FG="#e6e9ed",s='';
 s+=T(4,16,13,"電力量","m b")+T(58,16,12,"電熱線が使った電気エネルギー","g")+
  '<rect x="4" y="24" width="332" height="34" fill="'+FR+'" stroke="'+RED+'" stroke-width="1.2"/>'+
  T(4,84,13,"熱量","v b")+T(40,84,12,"水の温度を上げるのに使われたエネルギー","g")+
  '<rect x="4" y="92" width="262" height="34" fill="'+FB+'" stroke="'+BLUE+'" stroke-width="1.2"/>'+
  '<rect x="266" y="92" width="70" height="34" fill="'+FG+'" stroke="'+GL+'" stroke-width="1.2" stroke-dasharray="4 3"/>'+
  TN(301,113,12,"逃げた分","g","middle")+
  line(336,58,336,92,GL,1)+
  T(170,152,14,'<tspan class="v">熱量</tspan> ＜ <tspan class="m">電力量</tspan>',"b","middle");
 return figBox(0,162,"電力量と熱量の図。上の長い棒が電力量で、電熱線が使った電気エネルギー。下の棒は熱量で、水の温度を上げるのに使われたエネルギー。熱量の棒は、電力量の棒より短く、右の灰色の点線の部分が、まわりに逃げた分。熱量は、電力量より小さい",s)}
var REF='<div style="font-size:.88rem;line-height:1.8">'+
 figRef()+
 '<p style="margin:.2rem 0">'+nw('実際は、')+nw('熱が容器や空気にも')+nw('逃げます。')+nw('そのため、')+nw('熱量は、')+nw('電力量より')+nw('小さくなります。')+'</p></div>';

window.UNIT={
no:"2-17",title:"電力と電力量",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {label:"(1)",unit:"W",type:"number",accept:[500],tol:0.5},
  {label:"(2)",unit:"A",type:"number",accept:[8],tol:0.05},
  {label:"(3)",unit:"J",type:"number",accept:[1000],tol:0.5}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",unit:"W",type:"number",accept:[3],tol:0.05},
  {label:"(2)",unit:"J",type:"number",accept:[12000],tol:0.5},
  {label:"(3)",unit:"Wh",type:"number",accept:[1800],tol:0.5},
  {label:"(4)",unit:"Wh",type:"number",accept:[750],tol:0.5},
  {label:"(5)",unit:"時間",type:"number",accept:[4],tol:0.05},
  {label:"(6) 電流",unit:"A",type:"number",accept:[0.5],tol:0.005},
  {label:"(6) 電力",unit:"W",type:"number",accept:[5],tol:0.05}
 ],
 solution:SOL2},
{type:"text",title:"参考：電力量と熱量の違い",html:REF}
]};
})();
