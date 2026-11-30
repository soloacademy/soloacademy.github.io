(function(){
var BOX="#b4bbc3",INK="#26303b",MUTED="#5d6874",RD="#c2410c",BL="#1f5fa8",RULE="#c9d0d7",MN="\u2212";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+' style="stroke:none">'+txt+'</text>'}
function L(x1,y1,x2,y2,k,w,d){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1.5)+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'}
/* 横向きの矢印：x1から出て、x2に矢じり */
function arr(x1,x2,y,k){var d=x2>x1?-1:1;return L(x1,y,x2,y,k)+'<path d="M'+(x2+d*5)+','+(y-4)+' L'+x2+','+y+' L'+(x2+d*5)+','+(y+4)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
function rc(x,y,w,h,f,k){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+k+'" stroke-width="1.5"/>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}

/* ---------- 式の見せ方(3-2〜3-5と同じ形) ---------- */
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

/* ---------- 図1：電気分解の簡略図。電源の部分に点線の丸と「電池」 ---------- */
function figBat(){
 var yb=176,s='<path d="M15,112 V'+(yb-10)+' Q15,'+yb+' 25,'+yb+' H315 Q325,'+yb+' 325,'+(yb-10)+' V112 Z" fill="#e3edf8" stroke="none"/>'+
  '<path d="M15,92 V'+(yb-10)+' Q15,'+yb+' 25,'+yb+' H315 Q325,'+yb+' 325,'+(yb-10)+' V92" fill="none" stroke="'+BOX+'" stroke-width="1.5"/>'+
  rc(70,86,10,64,'#fff',BL)+rc(260,86,10,64,'#fff',RD)+
  '<path d="M163,46 H75 V86" fill="none" stroke="'+BL+'" stroke-width="1.5"/>'+
  '<path d="M177,46 H265 V86" fill="none" stroke="'+RD+'" stroke-width="1.5"/>'+
  L(163,39,163,53,INK,3)+L(177,33,177,59,INK,1.5)+
  T(163,67,15,MN,'v b','middle')+T(177,67,15,'+','m b','middle')+
  '<circle cx="170" cy="46" r="28" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-dasharray="4 3"/>'+
  '<text x="170" y="12" font-size="13" text-anchor="middle" style="stroke:none"><tspan font-weight="700">電池</tspan><tspan class="g" font-size="10" dx="4">この単元で学ぶ</tspan></text>'+
  T(44,104,15,'陰極','v b','middle')+T(296,104,15,'陽極','m b','middle')+
  T(170,166,11,'水溶液','g','middle');
 return svg(186,'電気分解の装置の図。ビーカーに電極が2本入っていて、導線で電源につながっている。電源の部分を点線の丸で囲み、電池、この単元で学ぶ、と書いてある。'+MN+'極につないだ左の電極は陰極、+極につないだ右の電極は陽極',s)}

/* ---------- 図2：ダニエル電池型の装置図(厳選ポイント・問題・解答で共通) ----------
   o＝{mL,mR 金属 / sL,sR 水溶液 / iL 左で増えるイオン / iR 右で減るイオン / pr 右につく物質}
   blank＝true：空欄(問題用。色・矢印のヒントなし) */
function bk(id,x,y,w,h,fs){var cx=x+w/2;
 return '<g class="bl" data-b="'+id+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+(y+h-7)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx)+'" y="'+(y-4)+'" font-size="13" text-anchor="middle"></text></g>'}
function figCell(o,blank){
 var s='<path d="M6,100 V172 Q6,182 16,182 H324 Q334,182 334,172 V100 Z" fill="#e3edf8" stroke="none"/>'+
  '<path d="M6,84 V172 Q6,182 16,182 H324 Q334,182 334,172 V84" fill="none" stroke="'+BOX+'" stroke-width="1.5"/>'+
  '<rect x="167" y="84" width="6" height="98" fill="#fff" stroke="'+BOX+'" stroke-width="1.5" stroke-dasharray="3 3"/>'+
  T(170,77,10,'素焼き板','g','middle')+
  rc(65,64,10,90,'#fff',blank?MUTED:BL)+rc(265,64,10,90,'#fff',blank?MUTED:RD)+
  '<path d="M70,64 V40 H270 V64" fill="none" stroke="'+MUTED+'" stroke-width="1.5"/>'+
  T(36,90,15,o.mL,'b','middle')+T(304,90,15,o.mR,'b','middle')+
  T(88,176,10,o.sL,'g','middle')+T(253,176,10,o.sR,'g','middle'),lb;
 if(blank){
  s+=bk('a1',14,48,44,22,13)+bk('a2',282,48,44,22,13)+bk('a3',98,114,44,22,13)+bk('a4',198,114,44,22,13)+bk('a5',282,114,44,22,13)+bk('a6',150,28,40,22,13);
  lb='電池の図。ビーカーが素焼き板で左右に仕切られ、左の水溶液に'+o.mL+'の金属板、右の水溶液に'+o.mR+'の金属板が入っている。2枚の金属板は導線でつながっている。空欄は、左の極の名前、右の極の名前、左の水溶液の中で増えるイオン、右の水溶液の中で減るイオン、右の金属板につく物質、導線を通る粒子の、6つ';
 }else{
  s+=T(36,63,14,MN+'極','v b','middle')+T(304,63,14,'+極','m b','middle')+
   arr(100,240,28,BL)+T(170,18,13,'e⁻','v b','middle')+
   arr(80,104,124,RD)+T(130,129,15,o.iL,'m b','middle')+
   T(214,129,15,o.iR,'m b','middle')+arr(240,258,124,RD)+
   '<rect x="261" y="104" width="4" height="44" rx="1.5" fill="#9aa5b1"/>'+T(304,129,15,o.pr,'b','middle');
  lb='電池の図。ビーカーが素焼き板で左右に仕切られている。左は、'+MN+'極の'+o.mL+'の金属板が'+o.sL+'に入っていて、'+o.mL+'が溶けて'+o.iL+'になる。右は、+極の'+o.mR+'の金属板が'+o.sR+'に入っていて、'+o.iR+'が金属板に'+o.pr+'となってつく。電子e⁻は、導線を通って、'+MN+'極から+極へ移る';
 }
 return svg(190,lb,s)}
var DAN={mL:"Zn",mR:"Cu",sL:"硫酸亜鉛水溶液",sR:"硫酸銅水溶液",iL:"Zn²⁺",iR:"Cu²⁺",pr:"Cu"};
var MAG={mL:"Mg",mR:"Ag",sL:"硫酸マグネシウム水溶液",sR:"硝酸銀水溶液",iL:"Mg²⁺",iR:"Ag⁺",pr:"Ag"};

/* ---------- 厳選ポイントの式：各極 ---------- */
var EQD=box(
 lb(B(MN+'極'))+
 eqr([["Zn"+nm("亜鉛"),"→"],[R("Zn²⁺")+nm("亜鉛イオン"),"+"],["2"+B("e⁻")+nm("電子")]])+
 lb(R('+極'),true)+
 eqr([[R("Cu²⁺")+nm("銅イオン"),"+"],["2"+B("e⁻")+nm("電子"),"→"],["Cu"+nm("銅")]],true));

var POINT=hdg('電池と電気分解',true)+
 '<p>電気分解は、電源につないで、物質を分解します。この単元では、電源の部分にあたる<b>電池</b>を学びます。</p>'+figBat()+
 SM+'※ 電気分解の電極は、電源の+につないだほうが<b class="m">陽極</b>、'+MN+'につないだほうが<b class="v">陰極</b>です。</p>'+
 SM+'※ 電池の電極は、陽極・陰極とはいわず、<b class="m">+極</b>・<b class="v">'+MN+'極</b>といいます。</p>'+
 hdg('ダニエル電池')+
 '<p>亜鉛板と硫酸亜鉛水溶液、銅板と硫酸銅水溶液を、素焼き板で仕切った電池を、<b>ダニエル電池</b>といいます。</p>'+figCell(DAN,false)+EQD+
 SM+'※ 電子は、<b class="v">'+MN+'極</b>から導線を通って、<b class="m">+極</b>へ移ります。</p>'+
 SM+'※ 2種類の金属のうち、イオンになりやすい(イオン化傾向が大きい)ほうが、<b class="v">'+MN+'極</b>になります。</p>'+
 SM+'※ 素焼き板のはたらきは、下の「参考」で見ます。</p>';

/* ---------- 問題：MgとAgの電池(tree型、空欄6個、語群8個) ---------- */
var ANS={a1:MN+"極",a2:"+極",a3:"Mg²⁺",a4:"Ag⁺",a5:"Ag",a6:"e⁻"};
var CH=["Ag","Mg²⁺","+極","Cu²⁺","e⁻","Mg",MN+"極","Ag⁺"];
var QBODY='<p>MgとAgを使った電池です。空欄に入るものを、語群から選びなさい。</p>';
var ANSHTML=figCell(MAG,false)+'<p>Mgは、Agより左(イオンになりやすい)ので、<b class="v">'+MN+'極</b>になります。</p>';

/* ---------- 補充問題：CuとAgの電池(eq型) ---------- */
var HOW='<p class="note" style="font-size:.8rem;margin:.2rem 0">点線の枠をタップして、語群から化学式を選びます。左の小さい枠は係数で、タップするたびに 2→3→4→空欄(1) と変わります。係数が1のときは、空欄のままにします。</p>';
var E=[
 {k:"(1)",name:"Cu板("+MN+"極)の変化",desc:"銅と銀の電池で、"+MN+"極の銅板で起こる変化を、式で表す。",
  L:[["Cu",1]],R:[["Cu²⁺",1],["e⁻",2]],ch:["Cu²⁺","Ag","e⁻","Cu","Ag⁺","Cu⁺"]},
 {k:"(2)",name:"Ag板(+極)の変化",desc:"銅と銀の電池で、+極の銀板で起こる変化を、式で表す。",
  L:[["Ag⁺",1],["e⁻",1]],R:[["Ag",1]],ch:["Ag⁺","Cu²⁺","e⁻","Ag","Ag²⁺","Cu"]},
 {k:"(3)",name:"電池全体の変化",desc:"銅と銀の電池で、電池全体で起こる変化を、式で表す。",
  L:[["Cu",1],["Ag⁺",2]],R:[["Cu²⁺",1],["Ag",2]],ch:["Ag","Cu²⁺","e⁻","Ag⁺","Cu","Cu⁺"]}];
function parts(a){return a.map(function(e){return {label:e.k,text:'<b>'+e.name+'</b><br>'+e.desc,type:"eq",L:e.L,R:e.R,choices:e.ch}})}

/* 解答：筆算の形。列＝[見出し,c1,+,c2,+,c3,→,d1,+,d2,+,d3]。e⁻は、c3とd2にそろえる */
var E2='2'+B('e⁻');
function S(t){return '<span style="text-decoration:line-through;text-decoration-thickness:1.5px">'+t+'</span>'}
function gr(a){return a.map(function(c,i){return '<span style="text-align:center;white-space:nowrap'+(i===0?';font-size:.7rem;color:var(--muted);text-align:left':'')+'">'+c+'</span>'}).join('')}
var RULEROW='<div style="grid-column:1/-1;border-top:1px solid #c9d0d7;margin:.1rem 0"></div>';
var SOL='<div style="overflow-x:auto"><div style="display:grid;grid-template-columns:repeat(12,max-content);column-gap:.2rem;row-gap:.4rem;align-items:baseline;font-size:.8rem;margin:.6rem 0 .4rem">'+
 gr(["(1)","Cu","","","","","→",R("Cu²⁺"),"+",E2,"",""])+
 gr(["(2)","","","2"+R("Ag⁺"),"+",E2,"→","","","","","2Ag"])+
 RULEROW+
 gr(["","Cu","+","2"+R("Ag⁺"),"+",S(E2),"→",R("Cu²⁺"),"+",S(E2),"+","2Ag"])+
 gr(["(3)","Cu","+","2"+R("Ag⁺"),"","","→",R("Cu²⁺"),"+","2Ag","",""])+
 '</div></div>'+
 SM+'※ (2)は、e⁻の数を(1)とそろえるため、Ag⁺ + e⁻ → Ag を2倍にしています。たすと、e⁻が消えて、(3)になります。</p>';

/* ---------- 参考：素焼き板のはたらき(3段の図)、燃料電池 ---------- */
function panel(oy,m){
 var yw=oy+16,yp=oy+20,yp2=oy+62,yt=oy+30,yl=oy+38,yb=oy+68,cap,
  s='<path d="M30,'+yl+' V'+(yb-8)+' Q30,'+yb+' 38,'+yb+' H302 Q310,'+yb+' 310,'+(yb-8)+' V'+yl+' Z" fill="#e3edf8" stroke="none"/>'+
  '<path d="M30,'+yt+' V'+(yb-8)+' Q30,'+yb+' 38,'+yb+' H302 Q310,'+yb+' 310,'+(yb-8)+' V'+yt+'" fill="none" stroke="'+BOX+'" stroke-width="1.5"/>'+
  rc(88,yp,8,yp2-yp,'#fff',BL)+rc(244,yp,8,yp2-yp,'#fff',RD)+
  '<path d="M92,'+yp+' V'+yw+' H248 V'+yp+'" fill="none" stroke="'+MUTED+'" stroke-width="1.5"/>'+
  T(82,yl+24,12,'Zn','b','end')+T(258,yl+24,12,'Cu','b','start')+T(6,yw+4,12,['①','②','③'][m-1],'g');
 if(m===1){
  s+='<rect x="96" y="'+(yl+2)+'" width="4" height="26" rx="1.5" fill="#9aa5b1"/>'+T(170,oy+11,10,'電子は流れない','g','middle');
  cap='Znの表面で反応が終わり、導線に電子が流れない';
 }else if(m===2){
  s+=L(170,yt,170,yb,MUTED,3)+
   [112,132,152].map(function(x){return T(x,yl+26,15,'+','m b','middle')}).join('')+
   [190,210,230].map(function(x){return T(x,yl+26,15,MN,'v b','middle')}).join('');
  cap='<tspan class="v">'+MN+'極</tspan>側は<tspan class="m">+</tspan>、<tspan class="m">+極</tspan>側は<tspan class="v">'+MN+'</tspan>に偏って、反応が止まる';
 }else{
  s+=L(170,yt,170,yb,MUTED,3,'3 3')+arr(146,194,yl+10,RD)+arr(194,146,yl+22,BL)+
   arr(120,216,yw,BL)+T(170,oy+10,11,'e⁻','v b','middle');
  cap='<tspan class="m">陽イオン</tspan>は+極側へ、<tspan class="v">陰イオン</tspan>は'+MN+'極側へ通る';
 }
 return s+T(170,oy+86,11,cap,'','middle')}
function figPorous(){
 return svg(284,'素焼き板のはたらきを比べる3つの図。1つ目は、素焼き板がない場合で、亜鉛板の表面で反応が終わり、導線に電子が流れない。2つ目は、素焼き板のかわりに、完全にしゃ断した場合で、'+MN+'極側がプラス、+極側がマイナスに偏り、反応が止まる。3つ目は、素焼き板がある場合で、陽イオンは+極側へ、陰イオンは'+MN+'極側へ通り、電子が導線を流れる',
  panel(4,1)+panel(98,2)+panel(192,3))}

function term(cx,y,t,name){return T(cx,y,17,t,'b','middle')+T(cx,y+14,9,name,'g','middle')}
function figFuel(){
 var s=T(4,16,14,'電気分解','b')+T(336,16,10,'電気エネルギーを加える','g','end')+
  term(78,50,'2H₂O','水')+arr(150,190,44,INK)+term(236,50,'2H₂','水素')+T(268,50,17,'+','','middle')+term(298,50,'O₂','酸素')+
  L(4,77,118,77,RULE,1)+L(222,77,336,77,RULE,1)+T(170,81,10,'逆向きの反応','g','middle')+
  T(4,102,14,'燃料電池','b')+T(336,102,10,'電気エネルギーをとり出す','g','end')+
  term(52,136,'2H₂','水素')+T(83,136,17,'+','','middle')+term(113,136,'O₂','酸素')+arr(150,190,130,INK)+term(250,136,'2H₂O','水');
 return svg(160,'電気分解と燃料電池の比べる図。電気分解は、電気エネルギーを加えて、2H₂O(水)が、2H₂(水素)とO₂(酸素)に分解する。燃料電池は、逆向きの反応で、2H₂(水素)とO₂(酸素)から2H₂O(水)ができ、電気エネルギーをとり出す',s)}

var REF=hdg('素焼き板のはたらき',true)+
 '<p>素焼き板(セロハンでもよい)には小さな穴があり、水溶液は混ざりにくく、イオンは少しずつ通れます。</p>'+figPorous()+
 hdg('燃料電池')+
 '<p>水素と酸素から、電気をとり出す電池を、<b>燃料電池</b>といいます。</p>'+figFuel()+
 SM+'※ 水素と酸素が結びついて水ができるときに、電気をとり出します。出てくる物質は、水だけです。</p>';

window.UNIT={
no:"3-6",title:"電池(ダニエル電池)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,parts:[{type:"tree",svg:figCell(MAG,true),answers:ANS,choices:CH}]},
{type:"answer",html:ANSHTML},
{type:"problem",title:"補充問題",body:'<p>銅板(Cu)と銀板(Ag)を使った電池について、次の変化を式で書きなさい。</p>'+HOW,parts:parts(E),solution:SOL},
{type:"text",title:"参考",html:REF}
]};
})();
