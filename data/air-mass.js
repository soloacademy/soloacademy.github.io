(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",GRAY="#8a949f",BOX="#b4bbc3",MUTED="#5d6874",FILL="#dde2e7",SEA="#e3edf8";
function n(v){return Math.round(v*10)/10}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'" style="stroke:none"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function P(a,dy){return a.map(function(q){return n(q[0])+","+n(q[1]+dy)}).join(" ")}
/* 空欄(点線の枠) */
function box(id,cx,cy,w,h,fs){
 return '<g class="bl" data-b="'+id+'"><rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+n(cy+fs*.36)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx+w/2-2)+'" y="'+n(cy-h/2+10)+'" font-size="12" text-anchor="end"></text></g>'}

/* ---------- 位置図(独自に簡略化)：北が上。左＝大陸(灰色の面)、まわり＝海(うすい青)。日本は4つの島 ---------- */
var CO=[[0,0],[196,0],[196,26],[166,50],[134,84],[100,118],[62,152],[30,190],[0,206]];
var HK=[[238,68],[244,56],[256,54],[262,44],[276,46],[288,56],[298,60],[286,66],[272,68],[262,76],[252,72],[246,76]];
var HN=[[252,98],[254,108],[248,118],[244,128],[252,140],[238,144],[224,150],[210,152],[196,158],[182,160],[168,166],[152,168],[138,172],[126,178],
 [122,168],[134,157],[150,150],[166,144],[180,137],[192,129],[204,123],[214,114],[222,104],[230,98],[238,92],[246,86],[252,88]];
var SK=[[142,186],[154,180],[170,182],[178,188],[166,194],[150,194]];
var KY=[[92,186],[104,180],[116,184],[122,194],[120,206],[110,216],[100,210],[94,198]];
function land(sw){
 return '<rect x="0" y="0" width="340" height="262" fill="'+SEA+'"/>'+
  '<polygon points="'+P(CO,0)+'" fill="'+FILL+'"/>'+
  [HK,HN,SK,KY].map(function(a){return '<polygon points="'+P(a,24)+'" fill="#fff" stroke="'+INK+'" stroke-width="'+sw+'" stroke-linejoin="round"/>'}).join('')}
function frame(sw){return '<rect x="'+sw/2+'" y="'+sw/2+'" width="'+(340-sw)+'" height="'+(262-sw)+'" fill="none" stroke="'+BOX+'" stroke-width="'+sw+'"/>'}
/* 気団：id＝空欄の番号、k＝色(m＝温暖＝赤、v＝寒冷＝青)、bw＝空欄の幅 */
var AM=[
 {id:"a3",cx:74,cy:72,rx:62,ry:40,k:"v",nm:"シベリア気団",pr:"寒冷・乾燥",bw:96},
 {id:"a1",cx:270,cy:34,rx:66,ry:28,k:"v",nm:"オホーツク海気団",pr:"寒冷・湿潤",bw:124},
 {id:"a2",cx:262,cy:216,rx:66,ry:34,k:"m",nm:"小笠原気団",pr:"温暖・湿潤",bw:104}];
function ell(a,col,sw,dash){return '<ellipse cx="'+a.cx+'" cy="'+a.cy+'" rx="'+a.rx+'" ry="'+a.ry+'" fill="none" stroke="'+col+'" stroke-width="'+sw+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
/* mode＝pt(名前と性質)、bl(問題：空欄・色なし)、an(解答：名前だけ) */
function map(mode){
 var bl=mode==="bl",s=land(1.5);
 if(!bl)s+=TN(10,22,12,"大陸","g");
 AM.forEach(function(a){
  s+=ell(a,bl?MUTED:(a.k==="m"?RED:BLUE),1.8,true);
  if(bl)s+=box(a.id,a.cx,a.cy,a.bw,26,14);
  else{s+=TN(a.cx,a.cy+(mode==="pt"?-1:5),14,a.nm,a.k+" b","middle");
   if(mode==="pt")s+=TN(a.cx,a.cy+17,12,a.pr,"g","middle")}});
 s+=frame(1.2);
 var lab="日本付近の気団の位置を表した略図。北が上。左の灰色の面が大陸で、まわりは海。日本は、北海道・本州・四国・九州の4つの島で表してある。"+
  (bl?"気団は、大陸の上、日本の北東の海の上、日本の南東の海の上に、点線の楕円で3つある。名前は3つとも空欄":
  "大陸の上にシベリア気団、日本の北東の海の上にオホーツク海気団、日本の南東の海の上に小笠原気団がある。"+(mode==="pt"?"シベリア気団は寒冷・乾燥、オホーツク海気団は寒冷・湿潤、小笠原気団は温暖・湿潤":""));
 return svg(262,lab,s)}

/* ---------- 補充の解答の図：4コマの略図(2×2)。答えの気団に印 ---------- */
var SC=164/340;
function mini(ox,oy,kind){
 var m,a;
 if(kind==="s")m='<ellipse cx="96" cy="100" rx="58" ry="34" fill="'+INK+'" fill-opacity=".14" stroke="'+INK+'" stroke-width="3.4"/>'+
  '<line x1="152" y1="100" x2="214" y2="100" stroke="'+INK+'" stroke-width="5" stroke-linecap="round"/>'+
  '<path d="M202,89 L214,100 L202,111" fill="none" stroke="'+INK+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
 else{a=AM.filter(function(q){return q.id===kind})[0];
  m='<ellipse cx="'+a.cx+'" cy="'+a.cy+'" rx="'+a.rx+'" ry="'+a.ry+'" fill="'+(a.k==="m"?RED:BLUE)+'" fill-opacity=".2" stroke="'+(a.k==="m"?RED:BLUE)+'" stroke-width="3.4"/>'}
 return '<g transform="translate('+ox+','+oy+') scale('+n(SC*1000)/1000+')">'+land(3.4)+m+frame(3)+'</g>'}
function figSupp(){
 var C=[["(1) 春","移動性高気圧","","s"],["(2) 梅雨","オホーツク海気団","v","a1"],["(3) 夏","小笠原気団","m","a2"],["(4) 冬","シベリア気団","v","a3"]],s='',i,c,ox,oy;
 for(i=0;i<4;i++){c=C[i];ox=(i%2)*174;oy=20+Math.floor(i/2)*156;
  s+=TN(ox+1,oy-6,12,c[0]+'：<tspan class="'+(c[2]?c[2]+' ':'')+'b">'+c[1]+'</tspan>',"b")+mini(ox,oy,c[3])}
 return svg(306,"春・梅雨・夏・冬の4つの場面の略図。春は、日本の西の大陸側にある移動性高気圧が、東の日本へ向かう。梅雨は、日本の北東の海にあるオホーツク海気団。夏は、日本の南東の海にある小笠原気団。冬は、大陸の上にあるシベリア気団。それぞれ、答えの気団に色がつけてある",s)}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function j(){return Array.prototype.slice.call(arguments).map(nw).join(' ')}
var M=function(t){return '<b class="m">'+t+'</b>'},V=function(t){return '<b class="v">'+t+'</b>'};

/* 四季と気団の表 */
function seasonTbl(){
 var C='text-align:left;padding:.3rem .6rem;line-height:1.5;background:#fff;',
  H='text-align:left;padding:.3rem .6rem;line-height:1.5;',
  OG=nw(M('小笠原気団')+'と')+'<br>'+nw(V('オホーツク海気団')),
  R=[['春',nw('<b>移動性高気圧</b>'),nw('低気圧と交互')],
     ['梅雨',OG,nw('<b>梅雨前線</b>')],
     ['夏',nw(M('小笠原気団')),nw('<b>南高北低</b>')],
     ['秋',OG,nw('<b>秋雨前線</b>')],
     ['冬',nw(V('シベリア気団')),nw('<b>西高東低</b>')]],
  s='<table style="margin:.6rem 0;font-size:.9rem"><tr><th style="'+H+'">季節</th><th style="'+H+'">気団など</th><th style="'+H+'">気圧配置・前線</th></tr>';
 R.forEach(function(r){s+='<tr><td style="'+C+'font-weight:700">'+r[0]+'</td><td style="'+C+'">'+r[1]+'</td><td style="'+C+'">'+r[2]+'</td></tr>'});
 return s+'</table>'}

var POINT=hdg('気団',true)+
 '<p>'+j('<b>気団</b>は、','気温や湿度が','ほぼ同じ','空気のかたまりです。')+'<br>'+j('できた場所の','性質をもちます。')+'</p>'+
 '<p>'+j('北は'+V('寒冷')+'、','南は'+M('温暖')+'。')+'<br>'+j('大陸は乾燥、','海は湿潤です。')+'</p>'+map("pt")+
 hdg('停滞前線')+
 '<p>'+j('<b>停滞前線</b>は、',V('寒気')+'と'+M('暖気')+'の','勢力が同じくらいで、','ほとんど動かない','前線です。')+'<br>'+j('梅雨前線と','秋雨前線は、','停滞前線です。')+'</p>'+
 hdg('四季と気団')+
 '<p>'+j('<b>移動性高気圧</b>は、','春と秋に、','西から東へ','移動する','高気圧です。')+'</p>'+
 '<p>'+j('<b>気圧配置</b>は、','高気圧と低気圧の','並び方です。')+'<br>'+j('南高北低は、','南に高気圧、','北に低気圧。')+'<br>'+j('西高東低は、','西に高気圧、','東に低気圧です。')+'</p>'+
 seasonTbl()+
 SM+'※ '+j('秋は、','シベリア気団や','移動性高気圧も、','小笠原気団と','ぶつかります。')+'</p>'+
 SM+'※ '+j('大陸南部の、','温暖・乾燥の','揚子江気団の','一部が、','移動性高気圧に','なります。')+'</p>';

var QBODY='<p>'+j('図は、','日本付近の','気団の位置です。','空欄に入る名前を、','語群から','選びなさい。')+'</p>';
var ANSQ={a1:"オホーツク海気団",a2:"小笠原気団",a3:"シベリア気団"};
/* 語群：並びをバラバラにする。ひっかけは、移動性高気圧と揚子江気団 */
var CH=["移動性高気圧","小笠原気団","シベリア気団","揚子江気団","オホーツク海気団"];

var ANS=map("an")+
 '<p>'+j(V('シベリア気団')+'：','北の大陸 → '+V('寒冷')+'・乾燥')+'<br>'+
 j(V('オホーツク海気団')+'：','北の海 → '+V('寒冷')+'・湿潤')+'<br>'+
 j(M('小笠原気団')+'：','南の海 → '+M('温暖')+'・湿潤')+'</p>';

var SBODY='<style>.pick button.choice{white-space:nowrap}</style>'+
 '<p>'+j('次の場面に','当てはまるものを、','選びなさい。')+'</p>';
var PC=["シベリア気団","オホーツク海気団","小笠原気団","移動性高気圧"];
function pk(k,t,a){return {label:k,text:t,type:"pick",choices:PC,accept:[a]}}
var SOL=figSupp()+
 '<p>(1) '+j('春は、','低気圧と交互に通る','→','<b>移動性高気圧</b>')+'<br>'+
 '(2) '+j('梅雨は、','小笠原気団と','ぶつかる','→','<b class="v">オホーツク海気団</b>')+'<br>'+
 '(3) '+j('夏は、','南高北低','→','<b class="m">小笠原気団</b>')+'<br>'+
 '(4) '+j('冬は、','西高東低','→','<b class="v">シベリア気団</b>')+'</p>';

window.UNIT={
no:"2-23",title:"日本の気団と四季",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[{type:"tree",svg:map("bl"),answers:ANSQ,choices:CH}]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  pk("(1)",j("春に、","低気圧と交互に","日本を通るもの"),"移動性高気圧"),
  pk("(2)",j("梅雨前線ができるとき、","小笠原気団と","ぶつかるもの"),"オホーツク海気団"),
  pk("(3)",j("夏に、","南高北低の","気圧配置をつくるもの"),"小笠原気団"),
  pk("(4)",j("冬に、","西高東低の","気圧配置をつくるもの"),"シベリア気団")
 ],
 solution:SOL}
]};
})();
