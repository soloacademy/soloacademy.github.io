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
/* 日本列島：緯度・経度から、北が上の図に投影した(横 9.4px/度、縦 11.9px/度)。島は、北海道・本州・四国・九州 */
function pj(a){return a.map(function(q){return [105+(q[0]-129.7)*9.4,68+(45.6-q[1])*11.9]})}
var HK=pj([[141.7,45.5],[142.4,44.8],[143.5,44.3],[144.4,43.9],[145.3,44.3],[145.1,43.7],[145.8,43.4],[144.4,42.95],[143.3,42.0],[142.2,42.5],[141.4,42.55],[140.9,42.3],[141.1,41.75],[140.3,41.4],[140.1,41.9],[140.4,43.2],[141.0,43.3],[141.6,43.9],[141.7,44.7]]);
var HN=pj([[140.9,41.5],[141.4,41.4],[141.5,40.5],[142.0,39.6],[141.6,38.9],[141.5,38.3],[141.0,37.2],[140.6,36.3],[140.9,35.7],[140.3,35.1],[139.85,34.9],[139.6,35.2],[138.9,34.7],[138.2,34.6],[137.0,34.6],[136.9,34.3],[136.3,33.7],[135.75,33.45],[135.15,34.05],[135.0,34.6],[133.9,34.5],[132.5,34.2],[131.0,34.05],[131.5,34.45],[132.6,35.4],[133.5,35.55],[134.9,35.7],[135.9,35.6],[136.1,36.3],[136.7,36.7],[136.7,37.3],[137.3,37.5],[137.1,36.8],[137.7,37.0],[138.5,37.5],[139.2,38.0],[139.8,39.0],[139.9,39.8],[140.0,40.3],[140.3,41.2],[140.9,41.2]]);
var SK=pj([[134.2,33.25],[134.7,34.2],[133.8,34.35],[133.0,34.1],[132.5,33.6],[132.0,33.35],[132.5,33.0],[133.0,32.75],[133.7,33.3]]);
var KY=pj([[130.95,33.9],[131.7,33.4],[132.0,33.25],[131.7,32.4],[131.5,31.5],[131.3,31.4],[130.7,31.0],[130.6,31.6],[130.2,31.3],[130.2,32.4],[129.7,32.8],[129.8,33.5],[130.3,33.6]]);
function land(sw){
 return '<rect x="0" y="0" width="340" height="262" fill="'+SEA+'"/>'+
  '<polygon points="'+P(CO,0)+'" fill="'+FILL+'"/>'+
  [HK,HN,SK,KY].map(function(a){return '<polygon points="'+P(a,0)+'" fill="#fff" stroke="'+INK+'" stroke-width="'+sw+'" stroke-linejoin="round"/>'}).join('')}
function frame(sw){return '<rect x="'+sw/2+'" y="'+sw/2+'" width="'+(340-sw)+'" height="'+(262-sw)+'" fill="none" stroke="'+BOX+'" stroke-width="'+sw+'"/>'}
/* 気団：id＝空欄の番号、k＝色(m＝温暖＝赤、v＝寒冷＝青)、bw＝空欄の幅 */
var AM=[
 {id:"a3",cx:74,cy:72,rx:62,ry:40,k:"v",nm:"シベリア気団",pr:"寒冷・乾燥",bw:96},
 {id:"a1",cx:270,cy:34,rx:66,ry:28,k:"v",nm:"オホーツク海気団",pr:"寒冷・湿潤",bw:124},
 {id:"a2",cx:262,cy:216,rx:66,ry:34,k:"m",nm:"小笠原気団",pr:"温暖・湿潤",bw:104}];
function ell(a,col,sw,dash){return '<ellipse cx="'+a.cx+'" cy="'+a.cy+'" rx="'+a.rx+'" ry="'+a.ry+'" fill="none" stroke="'+col+'" stroke-width="'+sw+'"'+(dash?' stroke-dasharray="5 4"':'')+'/>'}
/* 厳選ポイントの図だけ、4隅に同じ大きさで置く(右上＝オホーツク海、左上＝シベリア、右下＝小笠原。左下＝揚子江は下で描く) */
var PTP={a1:[272,36],a3:[70,50],a2:[272,214]};
function ptpos(a){return {id:a.id,cx:PTP[a.id][0],cy:PTP[a.id][1],rx:62,ry:30,k:a.k,nm:a.nm,pr:a.pr,bw:a.bw}}
/* mode＝pt(名前と性質)、bl(問題：空欄・色なし)、an(解答：名前だけ) */
function map(mode){
 var bl=mode==="bl",s=land(1.5);
 if(!bl)s+=TN(10,22,12,"大陸","g");
 AM.forEach(function(a){
  if(mode==="pt")a=ptpos(a);
  s+=ell(a,bl?MUTED:(a.k==="m"?RED:BLUE),1.8,true);
  if(bl)s+=box(a.id,a.cx,a.cy,a.bw,26,14);
  else{s+=TN(a.cx,a.cy+(mode==="pt"?-1:5),14,a.nm,(mode==="pt"?a.k+" ":"")+"b","middle");
   if(mode==="pt")s+=TN(a.cx,a.cy+17,12,a.pr,"g","middle")}});
 if(mode==="pt")s+=ell({cx:54,cy:212,rx:46,ry:28},MUTED,1.8,true)+TN(54,216,12,"(揚子江気団)","g","middle");
 s+=frame(1.2);
 var lab="日本付近の気団の位置を表した略図。北が上。左の灰色の面が大陸で、まわりは海。日本は、北海道・本州・四国・九州の4つの島で表してある。"+
  (bl?"気団は、大陸の上、日本の北東の海の上、日本の南東の海の上に、点線の楕円で3つある。名前は3つとも空欄":
  "大陸の上にシベリア気団、日本の北東の海の上にオホーツク海気団、日本の南東の海の上に小笠原気団がある。"+(mode==="pt"?"シベリア気団は寒冷・乾燥、オホーツク海気団は寒冷・湿潤、小笠原気団は温暖・湿潤。左下に、灰色の点線で、揚子江気団":""));
 return svg(262,lab,s)}

/* ---------- 補充の解答の図：4コマの略図(2×2)。答えの気団に印 ---------- */
var SC=164/340;
function mini(ox,oy,kind){
 var m,a;
 if(kind==="s")m='<ellipse cx="96" cy="100" rx="58" ry="34" fill="'+INK+'" fill-opacity=".14" stroke="'+INK+'" stroke-width="3.4"/>'+
  '<line x1="150" y1="112" x2="196" y2="136" stroke="'+INK+'" stroke-width="5" stroke-linecap="round"/>'+
  '<path d="M180,138 L196,136 L190,121" fill="none" stroke="'+INK+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
 else{a=AM.filter(function(q){return q.id===kind})[0];
  m='<ellipse cx="'+a.cx+'" cy="'+a.cy+'" rx="'+a.rx+'" ry="'+a.ry+'" fill="'+(a.k==="m"?RED:BLUE)+'" fill-opacity=".2" stroke="'+(a.k==="m"?RED:BLUE)+'" stroke-width="3.4"/>'}
 return '<g transform="translate('+ox+','+oy+') scale('+n(SC*1000)/1000+')">'+land(3.4)+m+frame(3)+'</g>'}
function figSupp(){
 var C=[["(1) 春","移動性高気圧","","s"],["(2) 梅雨","オホーツク海気団","v","a1"],["(3) 夏","小笠原気団","m","a2"],["(4) 冬","シベリア気団","v","a3"]],s='',i,c,ox,oy;
 for(i=0;i<4;i++){c=C[i];ox=(i%2)*174;oy=20+Math.floor(i/2)*156;
  s+=TN(ox+1,oy-6,12,c[0]+'：<tspan class="b">'+c[1]+'</tspan>',"b")+mini(ox,oy,c[3])}
 return svg(306,"春・梅雨・夏・冬の4つの場面の略図。春は、日本の西の大陸側にある移動性高気圧が、東の日本へ向かう。梅雨は、日本の北東の海にあるオホーツク海気団。夏は、日本の南東の海にある小笠原気団。冬は、大陸の上にあるシベリア気団。それぞれ、答えの気団に色がつけてある",s)}


/* ---------- 厳選ポイントの図：冬(西高東低)と夏(南高北低)。高・低の丸は、地図の外側に、12px以上の文字で置く ---------- */
function pmk(cx,cy,ch,k){var c=k==="m"?RED:BLUE;
 return '<circle cx="'+n(cx)+'" cy="'+n(cy)+'" r="13" fill="#fff" stroke="'+c+'" stroke-width="1.5"/>'+TN(cx,cy+5,15,ch,k+" b","middle")}
function figPress(){
 var Q=[{t:'冬',h:[60,80],l:[290,80]},
        {t:'夏',h:[200,224],l:[200,40]}],s='',i,q,ox,oy=24;
 for(i=0;i<2;i++){q=Q[i];ox=i*176;
  s+=TN(ox+1,16,14,q.t,"b")+'<g transform="translate('+ox+','+oy+') scale('+n(SC*1000)/1000+')">'+land(3.4)+frame(3)+'</g>'+
   pmk(ox+q.h[0]*SC,oy+q.h[1]*SC,"高","m")+pmk(ox+q.l[0]*SC,oy+q.l[1]*SC,"低","v")}
 return svg(156,"冬と夏の、日本付近の気圧配置の略図。北が上。左は冬で、同じ高さで、西(左)に高気圧、東(右)に低気圧があり、西高東低。右は夏で、同じ左右の位置で、北(上)に低気圧、南(下)に高気圧があり、南高北低",s)}

/* ---------- 参考の図：ジェット気流と気団(上＝春・秋、下＝梅雨)。ユーラシア大陸(左)と日本(右)の模式図。高原は灰色の台形、ジェット気流は灰色の帯 ---------- */
function jpn(){return '<g transform="translate(198,11.4) scale(.5)">'+[HK,HN,SK,KY].map(function(a){return '<polygon points="'+P(a,0)+'" fill="#fff" stroke="'+INK+'" stroke-width="2.4" stroke-linejoin="round"/>'}).join('')+'</g>'}
function mts(y){return '<polygon points="20,'+y+' 34,'+(y-14)+' 138,'+(y-14)+' 152,'+y+'" fill="'+MUTED+'"/>'+TN(20,y-20,12,"チベット高原","g")}
function jband(d){return '<path d="'+d+'" fill="none" stroke="'+BOX+'" stroke-width="10"/>'}
function jhead(pts){return '<polygon points="'+pts+'" fill="'+BOX+'"/>'}
function rarr(x1,x2,y){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="'+INK+'" stroke-width="1.5"/><path d="M'+(x2-6)+','+(y-4)+' L'+x2+','+y+' L'+(x2-6)+','+(y+4)+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
/* 2つの図は、同じ地図：チベット高原・揚子江気団・オホーツク海気団・日本は同じ位置。変わるのは、ジェット気流の通り道だけ。上＝梅雨、下＝春・秋 */
function pnl(oy,title,jets,hot,over){
 return '<g transform="translate(0,'+oy+')"><rect x="0" y="0" width="340" height="160" fill="'+SEA+'"/>'+
  '<polygon points="0,0 232,0 232,40 226,80 218,110 212,160 0,160" fill="'+FILL+'"/>'+jpn()+TN(292,150,12,"日本","g","middle")+mts(84)+jets+
  '<ellipse cx="100" cy="130" rx="42" ry="19" fill="none" stroke="'+MUTED+'" stroke-width="1.8" stroke-dasharray="5 4"/>'+TN(100,142,12,"揚子江気団","g","middle")+
  '<ellipse cx="300" cy="22" rx="38" ry="20" fill="none" stroke="'+(hot?BLUE:MUTED)+'" stroke-width="1.8" stroke-dasharray="5 4"/>'+TN(300,19,12,"オホーツク",hot?"v b":"g","middle")+TN(300,34,12,"海気団",hot?"v b":"g","middle")+
  over+TN(4,18,14,title,"b")+
  '<rect x=".6" y=".6" width="338.8" height="158.8" fill="none" stroke="'+BOX+'" stroke-width="1.2"/></g>'}
function figRef(){
 var W=jband('M8,36 H196 Q232,36 240,62')+jband('M8,98 H196 Q234,98 240,66')+jband('M240,64 L256,52')+jhead('266,42 262.5,58.3 249.7,45.5')+TN(100,26,12,"ジェット気流","b"),
 S=jband('M8,122 H232')+jhead('232,112 248,122 232,132')+TN(4,110,12,"ジェット気流","b"),
 PC='<ellipse cx="178" cy="122" rx="24" ry="13" fill="none" stroke="'+INK+'" stroke-width="1.8" stroke-dasharray="5 4"/>'+TN(178,152,12,"移動性高気圧","b","middle"),
 G='<path d="M54,175 L60,168 L66,175 M60,168 V192" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'+TN(72,186,12,"夏へ北上","b")+
  '<path d="M194,185 L200,192 L206,185 M200,168 V192" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'+TN(212,186,12,"冬へ南下","b");
 return svg(360,"参考の図。ユーラシア大陸(左)と日本(右)の同じ地図が、上下に2つ並ぶ。チベット高原、揚子江気団、オホーツク海気団、日本の位置は、2つとも同じ。灰色の帯の矢印がジェット気流で、変わるのはこの通り道だけ。下は春・秋で、ジェット気流はチベット高原の南を通り、揚子江気団の上を通って日本へ向かう。揚子江気団の一部がちぎれて、移動性高気圧になり、ジェット気流に乗って日本へ来る。上は梅雨で、ジェット気流はチベット高原の北と南に分かれ、東で合流する。合流するところに、オホーツク海気団ができる。春・秋から梅雨へ、ジェット気流は北へ上がる(夏へ北上)。梅雨から春・秋へ、南へ下がる(冬へ南下)。2つの図の間に、上向きの矢印と、下向きの矢印がある",
  pnl(0,"梅雨",W,true,'')+pnl(200,"春・秋",S,false,PC)+G)}
var HI='<span class="m">高</span>',LO='<span class="v">低</span>';

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function j(){return Array.prototype.slice.call(arguments).map(nw).join('')}
var M=function(t){return '<b class="m">'+t+'</b>'},V=function(t){return '<b class="v">'+t+'</b>'};

/* 四季と気団の表：夏を中心に、冬から冬までの1年の流れ */
function seasonTbl(){
 var C='text-align:left;padding:.3rem .6rem;line-height:1.5;background:#fff;',
  H='text-align:left;padding:.3rem .6rem;line-height:1.5;',
  OG=nw(M('小笠原気団')+'と')+'<br>'+nw(V('オホーツク海気団')),
  GS=function(t){return nw('<span style="color:var(--muted)">'+t+'</span>')},
  AU=nw(M('小笠原気団')+'と')+'<br>'+GS('オホーツク海気団')+'<br>'+GS('(揚子江気団)')+'<br>'+GS('シベリア気団'),
  MV=nw('<b>移動性高気圧</b>')+'<br>'+GS('(揚子江気団)'),AL=nw('低気圧と交互'),
  WN=nw('<b>西'+HI+'東'+LO+'</b>'),SU=nw('<b>南'+HI+'北'+LO+'</b>'),SB=nw(V('シベリア気団')),
  R=[['冬',SB,WN],
     ['春',MV,AL],
     ['梅雨',OG,nw('<b>梅雨前線</b>')],
     ['夏',nw(M('小笠原気団')),SU],
     ['秋雨',AU,nw('<b>秋雨前線</b>')],
     ['秋',MV,AL],
     ['冬',null,null]],
  GR='color:var(--muted);',
  s='<table style="margin:.6rem 0;font-size:.9rem"><tr><th style="'+H+'">季節</th><th style="'+H+'">気団など</th><th style="'+H+'">気圧配置・前線</th></tr>';
 R.forEach(function(r){
  if(!r[1]){s+='<tr><td style="'+C+GR+'">'+r[0]+'</td><td style="'+C+GR+'">'+nw('シベリア気団')+'</td><td style="'+C+GR+'">'+nw('西高東低')+'</td></tr>';return}
  s+='<tr><td style="'+C+'font-weight:700">'+r[0]+'</td><td style="'+C+'">'+r[1]+'</td><td style="'+C+'">'+r[2]+'</td></tr>'});
 return s+'</table>'}

var POINT=hdg('気団',true)+
 '<p>'+j('<b>気団</b>は、','気温や湿度が','ほぼ同じ','空気のかたまりです。')+'<br>'+j('できた場所の','性質をもちます。')+'</p>'+
 '<p>'+j('北は'+V('寒冷')+'、','南は'+M('温暖')+'。')+'<br>'+j('大陸は乾燥、','海は湿潤です。')+'</p>'+map("pt")+
 hdg('停滞前線')+
 '<p>'+j('<b>停滞前線</b>は、',V('寒気')+'と'+M('暖気')+'の','勢力が同じくらいで、','ほとんど動かない','前線です。')+'<br>'+j('梅雨前線と','秋雨前線は、停滞前線です。')+'</p>'+
 hdg('四季と気団')+
 '<p>'+j('冬は','西'+HI+'東'+LO+'の','気圧配置。')+'<br>'+j('夏は','南'+HI+'北'+LO+'の','気圧配置になります。')+'</p>'+figPress()+
 seasonTbl()+
 SM+'※ '+j('秋は、','シベリア気団や','移動性高気圧も、','小笠原気団と','ぶつかります。')+'</p>'+
 SM+'※ '+j('大陸南部の、','温暖・乾燥の','揚子江気団の','一部が、','移動性高気圧に','なります。')+'</p>';

var QBODY='<p>'+j('図は、','日本付近の','気団の位置です。','空欄に入る名前を、','語群から選びなさい。')+'</p>';
var ANSQ={a1:"オホーツク海気団",a2:"小笠原気団",a3:"シベリア気団"};
/* 語群：並びをバラバラにする。ひっかけは、移動性高気圧と揚子江気団 */
var CH=["移動性高気圧","小笠原気団","シベリア気団","揚子江気団","オホーツク海気団"];

var ANS=map("an")+
 '<p>'+j('<b>シベリア気団</b>：','北の大陸 → '+V('寒冷')+'・乾燥')+'<br>'+
 j('<b>オホーツク海気団</b>：','北の海 → '+V('寒冷')+'・湿潤')+'<br>'+
 j('<b>小笠原気団</b>：','南の海 → '+M('温暖')+'・湿潤')+'</p>';

var SBODY='<style>.pick button.choice{white-space:nowrap}</style>'+
 '<p>'+j('次の場面に','当てはまるものを選びなさい。')+'</p>';
var PC=["シベリア気団","オホーツク海気団","小笠原気団","移動性高気圧"];
function pk(k,t,a){return {label:k,text:t,type:"pick",choices:PC,accept:[a]}}
var SOL=figSupp()+
 '<p>(1) '+j('春は、低気圧と交互に通る','→<b>移動性高気圧</b>')+'<br>'+
 '(2) '+j('梅雨は、小笠原気団とぶつかる','→<b>オホーツク海気団</b>')+'<br>'+
 '(3) '+j('夏は、','南'+HI+'北'+LO,'→<b>小笠原気団</b>')+'<br>'+
 '(4) '+j('冬は、','西'+HI+'東'+LO,'→<b>シベリア気団</b>')+'</p>';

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
 solution:SOL},
{type:"text",title:"参考：ジェット気流と気団",html:figRef()}
]};
})();
