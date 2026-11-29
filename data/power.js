(function(){
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}

/* 関係図(上＝左×右。2-16のオームの円と同じ形)：o.t・o.l・o.r＝[記号,(名前)]、o.tv・o.lv・o.rv＝値、o.ans＝答えの位置(t・l・r)。分かっている値は灰色、答えは色つき */
function tri(o){
 var CX=150,CY=95,R=70,GL="#8a949f",MU="#5d6874",FS=21.5,b='',lab,nm=["上","左下","右下"];
 function vc(k,c){return k===o.ans?c+" b":"g b"}
 b+='<circle cx="'+CX+'" cy="'+CY+'" r="'+R+'" fill="#fff" stroke="'+GL+'" stroke-width="1.2"/>'+
  line(CX-R,CY,CX+R,CY,GL,1.2)+line(CX,CY,CX,CY+R,GL,1.2)+
  T(CX-30,CY+8,20,"÷","b","middle")+T(CX+30,CY+8,20,"÷","b","middle")+T(CX,CY+36,16,"×","b","middle")+
  TN(CX,CY-34,22,o.t[0],"m b","middle")+TN(CX,CY-14,11,o.t[1],"g","middle")+
  TN(CX-30,CY+33,20,o.l[0],"b","middle")+TN(CX-30,CY+49,11,o.l[1],"g","middle")+
  TN(CX+30,CY+33,20,o.r[0],"v b","middle")+TN(CX+30,CY+49,11,o.r[1],"g","middle");
 if(o.tv)b+=line(201,37,167,52,MU,1)+T(203,43,FS,o.tv,vc("t","m"));
 if(o.lv)b+=line(62,156,107,126,MU,1)+T(58,CY+R,FS,o.lv,vc("l","b"),"end");
 if(o.rv)b+=line(238,156,193,126,MU,1)+T(242,CY+R,FS,o.rv,vc("r","v"));
 lab="関係図。1つの円で、上が"+o.t[1].replace(/[()]/g,"")+"("+o.t[0]+")、左下が"+o.l[1].replace(/[()]/g,"")+"("+o.l[0]+")、右下が"+o.r[1].replace(/[()]/g,"")+"("+o.r[0]+")。左下と右下の間は×、上と左下の間、上と右下の間は÷"+
  (o.tv?"。上は"+o.tv:"")+(o.lv?"。左下は"+o.lv:"")+(o.rv?"。右下は"+o.rv:"")+(o.ans?"。答えは"+nm[["t","l","r"].indexOf(o.ans)]:"");
 return '<div class="fig" style="margin:.4rem 0;width:12rem;flex:0 0 auto"><svg viewBox="-24 18 348 158" role="img" aria-label="'+lab+'">'+b+'</svg></div>'}
var NP=["W","(電力)"],NV=["V","(電圧)"],NA=["A","(電流)"],NR=["Ω","(抵抗)"],NJ=["J","(電力量)"],NS=["秒","(時間)"],NWH=["Wh","(電力量)"],NH=["h","(時間)"];
/* 図と文を並べる(せまい画面では、図の下に文) */
function row(fig,txt){return '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0 1rem;margin:.9rem 0">'+fig+'<div style="flex:1 1 8rem">'+txt+'</div></div>'}

/* ---------- 図の共通(この3つの図だけで使う) ---------- */
var INK="#26303b",RED="#c2410c",BLUE="#1f5fa8",GL="#8a949f",LIGHT="#b7791f";
function figBox(y0,h,label,body){return '<div class="fig" style="margin:.4rem 0"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function rays(cx,cy,angles,r0,r1,w){
 return angles.map(function(g){var a=g*Math.PI/180;
  return '<line x1="'+n(cx+r0*Math.cos(a))+'" y1="'+n(cy+r0*Math.sin(a))+'" x2="'+n(cx+r1*Math.cos(a))+'" y2="'+n(cy+r1*Math.sin(a))+'" stroke="'+LIGHT+'" stroke-width="'+w+'" stroke-linecap="round"/>'}).join('')}

/* ---------- 電力：電球の明るさ比べ(塾長提供のアイコン。左＝光の線つき、右＝線なし) ---------- */
var IB_ON="data:image/png;base64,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",IB_OFF="data:image/png;base64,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";
function figPower(){
 var s='<image href="'+IB_ON+'" x="40" y="4" width="100" height="100"/>'+
  '<image href="'+IB_OFF+'" x="200" y="4" width="100" height="100"/>'+
  T(90,134,18,"100W","m b","middle")+T(90,154,12,"明るい","g","middle")+
  T(250,134,18,"40W","m b","middle")+T(250,154,12,"暗い","g","middle");
 return figBox(0,162,"電力の図。電球のアイコンが2つ並ぶ。左は100Wの電球で、光の線が出ていて、明るい。右は40Wの電球で、光の線がなく、暗い。電力が大きいほど、明るい",s)}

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
  T(4,117,13,"電熱線","b")+ld(48,113,92,113)+
  T(262,64,13,"温度計","b")+ld(258,60,211,62);
 return figBox(24,120,"熱量の図。水の入った容器の中に、電熱線と温度計がある。電熱線に電流を流すと、熱が出て、水が温まる。温度計の液が上がる。熱の量の単位はジュール(J)",s)}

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

var POINT=
 hd('オームの法則と電力',true)+
 tri({t:NV,l:NR,r:NA}).replace('width:12rem','width:14rem')+
 F('Ω(抵抗) ＝ V(電圧) '+M('<b>÷</b>')+' A(電流)<br>'+M('W(電力)')+' ＝ V(電圧) '+M('<b>×</b>')+' '+V('A(電流)'))+
 '<p>(例) 100V × 12A ＝ <b>1200W</b></p>'+
 figPower()+
 SM+'※ 電力は、1秒あたりに消費される電気エネルギーの量です。</p>'+
 hd('電力量(Wh・J)')+
 F(M('Wh')+' ＝ W × '+V('h')+'<br><span style="color:var(--muted)">↓ 時間を秒に変える</span><br>'+M('J')+' ＝ W × '+V('秒'))+
 SM+'※ Wh：電力量　W：電力　h：時間　J：電力量・熱量　1h ＝ 3600秒</p>'+
 F('1Wh ＝ 3600J')+
 figWh()+
 figHeat()+
 '<p>(例) 20W × 15秒 ＝ <b>300J</b></p>';

function Q(a){return a.map(function(t,i){return '<p>('+(i+1)+') '+t+'</p>'}).join('')}
var QBODY=Q([
 '100Vの電源につなぐと、5Aの電流が流れる電気ストーブがある。この電気ストーブの電力(W)を求めなさい。',
 '100Vの電源につなぐと、800Wの電力を消費する電子レンジがある。流れる電流(A)を求めなさい。',
 '40Wの電球を、25秒間つけた。消費した電力量(J)を求めなさい。']);

var ANS=
 row(tri({t:NP,l:NV,r:NA,tv:'500W',lv:'100V',rv:'5A',ans:'t'}),'<p style="margin:.2rem 0">(1) 100V × 5A ＝ <b>500W</b></p>')+
 row(tri({t:NP,l:NV,r:NA,tv:'800W',lv:'100V',rv:'8A',ans:'r'}),'<p style="margin:.2rem 0">(2) 800W ÷ 100V ＝ <b>8A</b></p>')+
 row(tri({t:NJ,l:NP,r:NS,tv:'1000J',lv:'40W',rv:'25秒',ans:'t'}),'<p style="margin:.2rem 0">(3) 40W × 25秒 ＝ <b>1000J</b></p>');

var SBODY=Q([
 '6Vの電源につないだ豆電球に、0.5Aの電流が流れた。豆電球の電力(W)を求めなさい。',
 '100Wの電球を、2分間つけた。消費した電力量(J)を求めなさい。',
 '600Wの電気器具を、3時間使った。消費した電力量(Wh)を求めなさい。',
 '1500Wの電気ヒーターを、30分間使った。消費した電力量(Wh)を求めなさい。',
 '50Wの電気器具を使って、200Whの電力量を消費した。使った時間は何時間か。',
 '20Ωの抵抗に、10Vの電圧を加えた。流れる電流(A)と、消費する電力(W)を求めなさい。']);

var SOL2=
 row(tri({t:NP,l:NV,r:NA,tv:'3W',lv:'6V',rv:'0.5A',ans:'t'}),'<p style="margin:.2rem 0">(1) 6V × 0.5A ＝ <b>3W</b></p>')+
 row(tri({t:NJ,l:NP,r:NS,tv:'12000J',lv:'100W',rv:'120秒',ans:'t'}),'<p style="margin:.2rem 0">(2) 2分 ＝ 120秒<br>100W × 120秒 ＝ <b>12000J</b></p>')+
 row(tri({t:NWH,l:NP,r:NH,tv:'1800Wh',lv:'600W',rv:'3h',ans:'t'}),'<p style="margin:.2rem 0">(3) 600W × 3h ＝ <b>1800Wh</b></p>')+
 row(tri({t:NWH,l:NP,r:NH,tv:'750Wh',lv:'1500W',rv:'0.5h',ans:'t'}),'<p style="margin:.2rem 0">(4) 30分 ＝ 0.5h<br>1500W × 0.5h ＝ <b>750Wh</b></p>')+
 row(tri({t:NWH,l:NP,r:NH,tv:'200Wh',lv:'50W',rv:'4h',ans:'r'}),'<p style="margin:.2rem 0">(5) 200Wh ÷ 50W ＝ <b>4h</b></p>')+
 '<p style="margin:1.4rem 0 0">(6) 先に電流、次に電力</p>'+
 row(tri({t:NV,l:NR,r:NA,tv:'10V',lv:'20Ω',rv:'0.5A',ans:'r'}),'<p style="margin:.2rem 0">10V ÷ 20Ω ＝ <b>0.5A</b></p>')+
 row(tri({t:NP,l:NV,r:NA,tv:'5W',lv:'10V',rv:'0.5A',ans:'t'}),'<p style="margin:.2rem 0">10V × 0.5A ＝ <b>5W</b></p>');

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
 solution:SOL2}
]};
})();
