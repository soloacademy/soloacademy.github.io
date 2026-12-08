(function(){
var INK="#26303b",FLD="#1f5fa8",CUR="#c2410c",MUTED="#5d6874",BOX="#b4bbc3",NF="#f7d8c8",SF="#e6e9ec";
/* 色の約束(2-18)：電流＝赤(CUR・.m)、磁界＝青(FLD・.v)。力・針・磁石の文字＝黒。N極を赤にしない(赤は電流の色) */
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w,dash){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"'+(dash?' stroke-dasharray="4 3"':'')+'/>'}
function svgY(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 先は(x2,y2)。頭は「く」の字 */
function arr(x1,y1,x2,y2,k,w){var a=Math.atan2(y2-y1,x2-x1),L=(w||1.5)>2.5?10:7;w=w||1.5;
 function p(t){return n(x2-L*Math.cos(a+t))+','+n(y2-L*Math.sin(a+t))}
 return line(x1,y1,x2,y2,k,w)+'<path d="M'+p(.5)+' L'+n(x2)+','+n(y2)+' L'+p(-.5)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
/* 方位磁針：N極＝黒、S極＝うすい灰 */
function needle(cx,cy,dx,dy,L,w){var l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,px=-uy,py=ux;
 function P(t,q){return n(cx+ux*t+px*q)+','+n(cy+uy*t+py*q)}
 return '<polygon points="'+P(L,0)+' '+P(0,w)+' '+P(0,-w)+'" fill="'+INK+'"/><polygon points="'+P(-L,0)+' '+P(0,w)+' '+P(0,-w)+'" fill="'+BOX+'"/>'}
function tg(R,pt,ph){var dx=pt/(2*Math.PI)-DX*R*Math.sin(ph),dy=-R*Math.cos(ph)-DY*R*Math.sin(ph),l=Math.hypot(dx,dy);return [dx/l,dy/l]}
function leads(xs,cy,R,pt,P0,turns,len,s,w){
 var ph1=P0+2*Math.PI*turns,sx0=xs+DX*R*Math.cos(P0),sx1=xs+pt*turns+DX*R*Math.cos(ph1),t0=tg(R,pt,P0),t1=tg(R,pt,ph1),
  c0=[sx0-s*t0[0],cy-s*t0[1]],c1=[sx1+s*t1[0],cy+s*t1[1]],
  st='" fill="none" stroke="'+INK+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round" stroke-linejoin="round"/>';
 return {x0:c0[0],x1:c1[0],
  p:'<path d="M'+n(c0[0])+','+n(cy+len)+' Q'+n(c0[0])+','+n(c0[1])+' '+n(sx0)+','+n(cy)+st+
    '<path d="M'+n(sx1)+','+n(cy)+' Q'+n(c1[0])+','+n(c1[1])+' '+n(c1[0])+','+n(cy+len)+st}}
/* 矢じり(「く」の字)。a＝進む向き、L＝腕の長さ、w＝線の太さ */
function chv(x,y,a,k,L,w){L=L||7;function p(t){return n(x-L*Math.cos(a+t))+','+n(y-L*Math.sin(a+t))}
 return '<path d="M'+p(.55)+' L'+n(x)+','+n(y)+' L'+p(-.55)+'" fill="none" stroke="'+k+'" stroke-width="'+(w||2.2)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function chev(x,y,a,k){return chv(x,y,a,k,7,2.2)}
/* 立体の見せ方：奥行き(手前向き)を、左下の斜めで表す。手前向き＝(-0.6,+0.45)の向き */
var DX=-0.6,DY=0.45;
function runs(a,k,w,dash){return a.map(function(r){return '<polyline points="'+r.map(function(p){return n(p[0])+','+n(p[1])}).join(' ')+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="4 3"':'')+'/>' }).join('')}
/* コイル(らせん)：手前側(front)と奥側(back)に分ける。軸は横。巻き始めは、下のはし */
function helix(xs,cy,R,pitch,turns,ph0){var P0=(ph0==null?-Math.PI/2:ph0);
 var N=turns*60,back=[],front=[],cur=[],side=null,i,ph,z,sx,sy,f;
 for(i=0;i<=N;i++){ph=P0+2*Math.PI*turns*i/N;z=Math.cos(ph);
  sx=xs+pitch*(ph-P0)/(2*Math.PI)+DX*R*z;sy=cy-R*Math.sin(ph)+DY*R*z;f=z>=0;
  if(side===null)side=f;
  if(f!==side){cur.push([sx,sy]);(side?front:back).push(cur);cur=[[sx,sy]];side=f}else cur.push([sx,sy])}
 (side?front:back).push(cur);return {back:back,front:front}}

/* ---------- 図1：直線の導線の立体図。同心円状の磁界(楕円の矢印)と、方位磁針。右に、右手 ---------- */
function ell(r,t0,t1){var s='',t,k=0,K=.32;for(t=t0;t<=t1+.001;t+=Math.PI/18){s+=(k++?'L':'M')+n(170+r*Math.cos(t))+','+n(112-K*r*Math.sin(t))}return '<path d="'+s+'" fill="none" stroke="'+FLD+'" stroke-width="1.5"/>'}
var HANDIMG="data/magnetism-hand.png";
function figStraight(){
 var s='',R2=[66],K=.32,cx=104,cy=112;
 /* 左側(導線と磁界)：全体を左へずらして、右に手の場所をあける */
 s+='<g transform="translate(-60,0)">';
 /* 方位磁針の円盤：いちばん先に描く。磁界の輪(奥側)が円盤の上を通る */
 s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="28" ry="16" fill="#fff" stroke="'+BOX+'" stroke-width="1.2"/>';
 R2.forEach(function(r){s+=ell(r,0,Math.PI)});
 s+=arr(170,182,170,24,CUR,3.5);
 /* 手前側の半円と、磁界の向きの矢じるし：右斜め奥(右上45°)と、左斜め手前(左下45°) */
 R2.forEach(function(r){
  s+=ell(r,Math.PI,2*Math.PI);
  [Math.PI/4,5*Math.PI/4].forEach(function(t){
   s+=chev(170+r*Math.cos(t),112-K*r*Math.sin(t),Math.atan2(-K*Math.cos(t),-Math.sin(t)),FLD)})});
 /* 方位磁針：針は電流と平行(縦)。N極(下)は手前で大きく、S極(上)は奥へ倒れて、短く細く見える */
 s+='<polygon points="'+cx+','+(cy+15)+' '+(cx+5)+','+(cy-1)+' '+(cx-5)+','+(cy-1)+'" fill="'+INK+'"/>'+
  '<polygon points="'+cx+','+(cy-15)+' '+(cx+5)+','+(cy-1)+' '+(cx-5)+','+(cy-1)+'" fill="'+BOX+'"/>'+
  T(cx,cy+36,13,"N","b","middle")+T(cx-6,cy-30,12,"方位磁針","g","middle")+
  T(184,40,13,"電流","m b")+T(232,80,13,"磁界","v b");
 s+='</g>';
 /* 右側：手のひら側から見た手。親指＝電流の向き(上)、4本の指＝導線をにぎる向き */
 var hcx=262,hcy=112,hr=66,Kh=.32,pa='',pb='',tt;
 for(tt=0;tt<=Math.PI+.001;tt+=Math.PI/36)pb+=(pb?'L':'M')+n(hcx+hr*Math.cos(tt))+','+n(hcy-Kh*hr*Math.sin(tt));
 for(tt=Math.PI;tt<=2*Math.PI+.001;tt+=Math.PI/36)pa+=(pa?'L':'M')+n(hcx+hr*Math.cos(tt))+','+n(hcy-Kh*hr*Math.sin(tt));
 s+='<path d="'+pb+'" fill="none" stroke="'+FLD+'" stroke-width="2.5" stroke-linecap="round"/>';
 s+='<image href="'+HANDIMG+'" x="215" y="44" width="100" height="102"/>';
 s+=arr(262,182,262,24,CUR,3.5)+'<path d="'+pa+'" fill="none" stroke="'+FLD+'" stroke-width="2.5" stroke-linecap="round"/>';
 [250*Math.PI/180,290*Math.PI/180].forEach(function(t){s+=chev(hcx+hr*Math.cos(t),hcy-Kh*hr*Math.sin(t),Math.atan2(-Kh*Math.cos(t),-Math.sin(t)),FLD)});
 return svgY(196,"直線の導線と右手の図。左側は、導線の立体図。導線を上向きに電流が流れる(赤い矢印)。導線のまわりに、水平な円状の磁界(青い横長の楕円)があり、上から見て反時計まわり。輪に、右斜め奥と左斜め手前に、磁界の向きの矢じるしがある。輪の左はしに方位磁針があり、針の中心が輪の上にある。針は電流と平行で、N極(黒)が手前、S極(灰色)が奥に倒れて見える。右側は、手のひら側から見た手で、親指を上向きに立て、ほかの4本の指で導線をにぎる。親指に重ねた赤い矢印が電流の向き。そのまわりを回る青い矢印が磁界の向きで、手に隠れた奥側は見えず、手の外に出たところから、再び見える",s)}

/* ---------- 図2：コイル。o.cur＝手前側の電流(up/down)、o.ends＝{l,r}のN・S、o.ask＝手前側に「?」、o.hand＝下に手(r/l) ---------- */
function figCoil(o){
 var R=34,pitch=30,turns=4,xs=102.5,cy=85,P0=Math.atan(DY),h=helix(xs,cy,R,pitch,turns+.5,P0),s='',i,a,sx,sy,sx0=xs+DX*R*Math.cos(P0),sx1=xs+pitch*(turns+.5)-DX*R*Math.cos(P0),ld=leads(xs,cy,R,pitch,P0,turns+.5,36,24);
 s+=ld.p+runs(h.back,BOX,1.8,true)+runs(h.front,INK,2.4);
 for(i=0;i<turns;i++){sx=xs+pitch*(i+1-P0/(2*Math.PI))+DX*R;sy=cy+DY*R;
  if(o.cur){a=Math.atan2(-R,pitch/(2*Math.PI));if(o.cur==="down")a+=Math.PI;s+=chev(sx+5*Math.cos(a),sy+5*Math.sin(a),a,CUR)}
  if(o.ask)s+=T(sx+12,sy+6,18,"?","b","middle")}
 if(o.ends)s+=T(sx0-26,cy+8,22,o.ends.l,"b","middle")+T(sx1+26,cy+8,22,o.ends.r,"b","middle");
 if(o.hand){var hx=126,hy=156,hw=88,hh=90,hcx=hx+hw/2,hcy=hy+hh/2;
  s+='<image href="'+HANDIMG+'" x="'+hx+'" y="'+hy+'" width="'+hw+'" height="'+hh+'" transform="rotate('+(o.hand==="r"?90:-90)+' '+hcx+' '+hcy+')"/>';
  }
 var lab="コイルの立体図。導線が何回も巻かれている。"+(o.ends?"左端が"+o.ends.l+"極、右端が"+o.ends.r+"極。":"")+
  (o.cur?"手前側の導線の電流は、"+(o.cur==="up"?"上":"下")+"向き。":"")+(o.ask?"手前側の電流の向きが「?」。":"")+
  (o.hand?"下に、手のひら側から見た手の図がある。4本の指は電流の向き、親指はN極の向き。":"");
 return svgY(o.hand?258:160,lab,s)}

/* ---------- 図3：直線の導線と方位磁針。orient＝down(下向き電流・すぐ右に磁針) / right(右向き電流・すぐ下に磁針)。ans＝答えを書く ---------- */
function disc(cx,cy,ask,dir){
 var s='<ellipse cx="'+cx+'" cy="'+cy+'" rx="26" ry="15" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>';
 if(ask)return s+T(cx,cy+6,18,"?","b","middle");
 var k=dir==="toward"?1:-1;
 return s+needle(cx,cy,k*DX,k*DY,19,5)}
function figWire(orient,ans){
 var s,h,lab;
 if(orient==="down"){h=ans?170:140;
  s=arr(160,16,160,128,CUR,3.5)+T(146,50,13,"電流","m b","end")+disc(212,84,!ans,"toward")+
   (ans?T(184,112,13,"N","b","end"):"")+T(212,124,12,"方位磁針","g","middle")+(ans?T(212,152,13,"N極は手前向き","b","middle"):"");
  lab="下向きの電流が流れる導線の立体図。導線のすぐ右に、方位磁針がある"+(ans?"。N極は、手前(左下の斜め)向きを指す":"")}
 else{h=ans?150:126;
  s=arr(50,34,290,34,CUR,3.5)+T(64,22,13,"電流","m b")+disc(170,80,!ans,"away")+
   (ans?T(198,62,13,"N","b"):"")+T(170,112,12,"方位磁針","g","middle")+(ans?T(170,140,13,"N極は奥向き","b","middle"):"");
  lab="右向きの電流が流れる導線の立体図。導線のすぐ下に、方位磁針がある"+(ans?"。N極は、奥(右上の斜め)向きを指す":"")}
 return svgY(h,lab,s)}

/* ---------- 図4：U字磁石とコイル。U字磁石は、口を手前に向け、上の腕がN極(またはS極)、下の腕がS極(またはN極)。磁界＝y軸。
   コイルは水平で、U字磁石の奥(つなぎの部分)を回りこむ。奥の辺は、磁石に隠れる。磁石の間を通る手前の辺の電流＝x軸。力＝手前・奥(z軸)。
   cur＝right/left(磁石の間の辺の電流)、fld＝down(上がN極)/up(上がS極)、force＝toward/away(なければ「力は?」) ---------- */
function figFl(o){
 var s='',T0=o.fld==="down"?"N":"S",B0=o.fld==="down"?"S":"N",R=o.cur==="right",Y0=112,fT=o.fld==="down"?NF:SF,fB=o.fld==="down"?SF:NF;
 function pg(q,f){return '<polygon points="'+q.map(function(v){return n(v[0])+','+n(v[1])}).join(' ')+'" fill="'+f+'" stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"/>'}
 function rc(x,y,w,h,f){return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="'+INK+'" stroke-width="1.5"/>'}
 function pt(x,t){return [x+.6*t,Y0-.45*t]}
 function mid(p,q){return [(p[0]+q[0])/2,(p[1]+q[1])/2]}
 function ang(p,q){return Math.atan2(q[1]-p[1],q[0]-p[0])}
 function pl(q){return q.map(function(v){return n(v[0])+','+n(v[1])}).join(' ')}
 /* コイル(4点)：手前の辺は t=10(磁石の間)、奥の辺は t=75(磁石の奥)。幅は磁石より広い */
 var F1=pt(80,10),F2=pt(265,10),B2=pt(265,75),B1=pt(80,75),seq=R?[F1,F2,B2,B1,F1]:[F2,F1,B1,B2,F2],i,m;
 /* 1 奥の辺と、左右の辺(磁石より奥にある部分は、あとで磁石が隠す) */
 s+='<polyline points="'+pl([F1,B1,B2,F2])+'" fill="none" stroke="'+CUR+'" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
 for(i=0;i<4;i++){if(i===0)continue;m=mid(seq[i],seq[i+1]);if(i===2)continue;s+=chv(m[0],m[1],ang(seq[i],seq[i+1]),CUR,7,2.2)}
 /* 2 U字磁石：奥のつなぎ(t=36〜60)→下の腕→上の腕の順 */
 /* つなぎ目の線は引かない：奥のつなぎ(正面の壁)は、色だけ上下に分けて、枠は外側だけ。右の面は、C字の1枚。上の面は、上の腕の手前から奥まで1枚 */
 function nf(q,f){return '<polygon points="'+pl(q)+'" fill="'+f+'" stroke="none"/>'}
 function ol(q){return '<polygon points="'+pl(q)+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"/>'}
 var RF=[[230,40],[266,13],[266,157],[230,184],[230,150],[251.6,133.8],[251.6,57.8],[230,74]];
 s+=nf([[131.6,23.8],[251.6,23.8],[251.6,95.8],[131.6,95.8]],fT)+nf([[131.6,95.8],[251.6,95.8],[251.6,167.8],[131.6,167.8]],fB)+ol([[131.6,23.8],[251.6,23.8],[251.6,167.8],[131.6,167.8]])+
  pg([[110,150],[230,150],[251.6,133.8],[131.6,133.8]],fB)+
  nf(RF,fT)+nf([[230,112],[266,85],[266,157],[230,184],[230,150],[251.6,133.8],[251.6,95.8]],fB)+ol(RF)+
  pg([[110,40],[230,40],[266,13],[146,13]],fT)+
  rc(110,150,120,34,fB)+TN(170,175,22,B0,"b","middle")+rc(110,40,120,34,fT)+TN(170,65,22,T0,"b","middle");
 /* 3 磁界の矢印と、磁石の間の辺(手前)、力 */
 [140,215].forEach(function(x){s+=o.fld==="down"?arr(x,84,x,134,FLD,2):arr(x,134,x,84,FLD,2)});
 s+=T(146,98,12,"磁界","v b")+
  '<line x1="'+n(F1[0])+'" y1="'+n(F1[1])+'" x2="'+n(F2[0])+'" y2="'+n(F2[1])+'" stroke="'+CUR+'" stroke-width="2.4" stroke-linecap="round"/>';
 m=mid(seq[0],seq[1]);s+=chv(m[0],m[1],ang(seq[0],seq[1]),CUR,7,2.2);
 s+=T(78,F1[1]+4,12,"電流","m b","end");
 var c=mid(F1,F2);
 if(o.force==="toward")s+=arr(c[0],c[1],c[0]-19,c[1]+14.3,INK,3)+T(c[0]-32,c[1]+36,14,"力","b");
 else if(o.force==="away")s+=arr(c[0],c[1],c[0]+19,c[1]-14.3,INK,3)+T(c[0]+26,c[1]-14,14,"力","b");
 else s+=T(228,130,14,"力は?","b");
 var lab="U字磁石とコイルの立体図。U字磁石は口を手前に向け、上の腕が"+T0+"極、下の腕が"+B0+"極。磁界は"+(o.fld==="down"?"下":"上")+"向き(青い矢印)。水平なコイルが、U字磁石の奥を回りこみ、奥の辺は磁石に隠れている。磁石の間を通る手前の辺の電流は"+(R?"右":"左")+"向き(赤い矢じるし)。"+(o.force?"力は"+(o.force==="toward"?"手前(左下の斜め)":"奥(右上の斜め)")+"向き(黒い矢印)":"力の向きが「?」");
 return svgY(200,lab,s)}

var FLEMIMG="data/magnetism-flem.png";
/* ---------- 図5：左手(中指＝電流、人差し指＝磁界、親指＝力) ---------- */
function figHandL(){
 /* 左手の写真：人差し指は上、中指は右、親指は手前(指先がこちら向き) */
 var s='<image href="'+FLEMIMG+'" x="96" y="24" width="162" height="162"/>';
 /* 矢印は、指の付け根の1点(原点)からxyzの3方向に出す：磁界＝青(人差し指・上)、電流＝赤(中指・右)、力＝黒(親指・手前) */
 s+='<circle cx="174" cy="89" r="3.2" fill="'+INK+'"/>'+
  arr(174,89,262,89,CUR,3.5)+T(250,75,13,"電流","m b","middle")+
  arr(174,89,174,6,FLD,3.5)+T(189,20,13,"磁界","v b")+
  arr(174,89,134,129,INK,3.5)+T(128,146,13,"力","b","end");
 return svgY(210,"左手の図。人差し指を上向き、中指を右向き、親指を手前向き(指先がこちらを向いている)に、たがいに直角に開いた左手。薬指と小指は曲げている。手首には袖口がある。指の付け根の1点から、磁界の青い矢印が人差し指に沿って上へ、電流の赤い矢印が中指に沿って右へ、力の黒い矢印が親指の向きに左下へ出ていて、3つの向きはたがいに直角になっている",s)}

/* ---------- 図7：電磁誘導。list＝[{t,mv(in/out/stop),pole(N/S),deg(針の角度。nullで「?」),cap}]。磁石は、pole の極を、コイルに向ける ----------
   針が振れた向きは、針のそばの小さい弧の矢印で表す(deg が 0 でも null でもないとき) */
function figInd(list,o){
 o=o||{};var s='',lab=[],k=o.big?1.7:1,GY=92,PY=133,RG=23,RA=19.5,NL=16,
  base=o.big?0:(340-113*list.length)/2+1.5;
 list.forEach(function(p,i){var x0=o.big?0:base+113*i,mx=p.mv==="stop"?x0+10:x0+2,R=14,pt=9,cy=52,P0=Math.atan(DY),xs=x0+55.7,h=helix(xs,cy,R,pt,4.5,P0),
  sx0=xs+DX*R*Math.cos(P0),sx1=xs+pt*4.5-DX*R*Math.cos(P0),mc=(sx0+sx1)/2,a=p.pole==="N"?["S","N"]:["N","S"],d=6,ox=-DX*d,oy=-DY*d,g='',r,e1,sg;
  function pg(q,f){return '<polygon points="'+q.map(function(v){return n(v[0])+','+n(v[1])}).join(' ')+'" fill="'+f+'" stroke="'+INK+'" stroke-width="1.2" stroke-linejoin="round"/>'}
  if(!o.big)g+=T(x0+56,12,13,p.t,"g b","middle");
  g+=leads(xs,cy,R,pt,P0,4.5,GY-cy,10,1.8).p+runs(h.back,BOX,1.4,true);
  /* 磁石：上の面は白、前と横の面は、N＝うすい赤、S＝うすい灰 */
  [0,1].forEach(function(j){var X=mx+16*j;g+=pg([[X,45],[X+16,45],[X+16+ox,45+oy],[X+ox,45+oy]],"#fff")});
  g+=pg([[mx+32,45],[mx+32+ox,45+oy],[mx+32+ox,59+oy],[mx+32,59]],a[1]==="N"?NF:SF);
  [0,1].forEach(function(j){g+='<rect x="'+(mx+16*j)+'" y="45" width="16" height="14" fill="'+(a[j]==="N"?NF:SF)+'" stroke="'+INK+'" stroke-width="1.2"/>'+TN(mx+16*j+8,56,12,a[j],"b","middle")});
  g+=runs(h.front,INK,1.8,false);
  if(p.mv==="in")g+=arr(x0+8,26,x0+34,26,INK,2);
  if(p.mv==="out")g+=arr(x0+34,26,x0+8,26,INK,2);
  /* 検流計：角の丸い四角。0が中心の電流計(針は、中心から左右に振れる) */
  g+='<rect x="'+n(sx0-6)+'" y="'+GY+'" width="'+n(sx1-sx0+12)+'" height="'+(PY+9-GY)+'" rx="9" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'+
   '<path d="M'+n(mc-RG*Math.sin(.87))+','+n(PY-RG*Math.cos(.87))+' A'+RG+','+RG+' 0 0 1 '+n(mc+RG*Math.sin(.87))+','+n(PY-RG*Math.cos(.87))+'" fill="none" stroke="'+MUTED+'" stroke-width="1.2"/>'+
   TN(mc,106,12,"0","g b","middle");
  if(p.deg==null)g+=TN(mc,PY-3,18,"?","b","middle");
  else{r=p.deg*Math.PI/180;g+=line(mc,PY,mc+NL*Math.sin(r),PY-NL*Math.cos(r),INK,2)+'<circle cx="'+n(mc)+'" cy="'+PY+'" r="2.4" fill="'+INK+'"/>';
   if(p.deg!==0){sg=p.deg>0?1:-1;e1=[mc+RA*Math.sin(r),PY-RA*Math.cos(r)];
    g+='<path d="M'+n(mc)+','+n(PY-RA)+' A'+RA+','+RA+' 0 0 '+(sg>0?1:0)+' '+n(e1[0])+','+n(e1[1])+'" fill="none" stroke="'+INK+'" stroke-width="1.4" stroke-linecap="round"/>'+
     chv(e1[0],e1[1],Math.atan2(sg*Math.sin(r),sg*Math.cos(r)),INK,5,1.4)}}
  s+=o.big?'<g transform="translate('+n(170-k*56)+',0) scale('+k+')">'+g+'</g>'+T(170,16,13,p.t,"g b","middle"):g;
  lab.push(p.t+"：磁石は"+p.pole+"極をコイルに向けている。"+(p.cap||""))});
 return svgY(o.big?252:148,"磁石と、何回も巻いたコイルと、検流計の図"+(o.big?"":"が並ぶ")+"。検流計は、0が中心の電流計で、針が左右に振れる。針が振れた向きは、針のそばの小さい弧の矢印で表している。"+lab.join("。"),s)}

/* ---------- 文章 ---------- */
var M=function(t){return '<span class="m">'+t+'</span>'},V=function(t){return '<span class="v">'+t+'</span>'};
var nw=function(t){return '<span style="white-space:nowrap">'+t+'</span>'};
var P=function(){return '<p>'+Array.prototype.join.call(arguments,'')+'</p>'};
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HD='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hd(x,first){return '<h3 style="'+HD+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';
var DIR4=["上","下","手前","奥"],SW=["右に振れる","左に振れる","振れない"];

var POINT=hd('右ねじの法則',true)+
 P(nw('導線に')+M('電流')+nw('が流れると、')+nw('まわりに')+V('磁界')+nw('ができます。')+nw('磁界は同心円状で、')+nw('方位磁針のN極は、')+nw('磁界の向きを指します。'))+figStraight()+
 P(nw('右手の親指を')+M('電流')+nw('の向きに合わせると、')+nw('ほかの4本の指が')+V('磁界')+nw('の向きです。'))+
 figCoil({cur:"down",ends:{l:"S",r:"N"},hand:"r"})+
 P(nw('コイルでは、')+nw('4本の指を')+M('電流')+nw('の向きに合わせると、')+nw('親指が')+V('磁界')+nw('の向きです。'))+
 hd('フレミングの左手の法則')+
 P(V('磁界')+nw('の中の導線に')+M('電流')+nw('を流すと、')+nw('導線に<b>力</b>が働きます。'))+figHandL()+
 P(nw('左手の中指＝'+M('電流')+'、')+nw('人差し指＝'+V('磁界')+'、')+nw('親指＝力の向きです。'))+
 P(nw('中指・人差し指・親指の順に、')+nw('<b>'+M('電')+V('磁')+'力</b>と覚えます。')+nw('親指は、力強い指です。'))+
 hd('電磁誘導')+
 P(nw('コイルの中で磁石を動かすと、')+nw('コイルに<b>誘導電流</b>が流れます。')+nw('この現象を<b>電磁誘導</b>といいます。'))+
 P(nw('誘導電流は、')+nw('磁石を動かしている間だけ流れます。')+nw('電流が流れると、')+nw('<b>検流計</b>の針が振れます。'))+
 figInd([{t:"N極を近づける",mv:"in",pole:"N",deg:-40}],{big:1})+
 SM+nw('※ N極・S極と、')+nw('近づける・遠ざけるの、')+nw('どちらか一方を逆にすると、')+nw('針は反対に振れます。')+'</p>'+
 SM+nw('※ 磁石を止めると、')+nw('針は振れません。')+'</p>';

/* ---------- 問題：図と問いを、1組ずつ並べる(図のすぐ下に、答える欄) ---------- */
function pk(l,t,c,a){return {label:l,text:t,type:"pick",choices:c,accept:[a]}}
var QS=[
 {title:"問題",body:TIGHT+'<p>(1) 下向きの電流が流れる導線の、すぐ右に方位磁針を置いた。</p>'+figWire("down",false),parts:[pk("","N極が指す向き",DIR4,"手前")]},
 {body:'<p>(2) 電流を流すと、コイルの左端がN極になった。</p>'+figCoil({ends:{l:"N",r:"S"},ask:true}),parts:[pk("","手前側の導線の、電流の向き",["上","下","右","左"],"上")]},
 {body:'<p>(3) U字磁石の間にコイルを通して、電流を流す。磁石の間の電流は右向き、磁界は下向きである。</p>'+figFl({cur:"right",fld:"down",force:null}),parts:[pk("","導線が受ける力の向き",["手前","奥"],"奥")]},
 {body:'<p>(4) コイルに磁石を出し入れして、検流計の針の動きを調べた。S極を近づけると、針は右に振れた。</p>'+
  figInd([{t:"S極を近づける",mv:"in",pole:"S",deg:40,cap:"針は右に振れた"},{t:"N極を遠ざける",mv:"out",pole:"N",deg:null,cap:"針は?"}]),parts:[pk("","N極を遠ざけたときの、針の動き",SW,"右に振れる")]}];

var ANS='<p>(1) 右手の親指＝電流(下向き)。右側の磁界は、<b>手前向き</b>です。</p>'+
 '<p>(2) 右手の親指＝N極(左)。4本の指が電流の向きで、手前側は<b>上向き</b>です。</p>'+figCoil({cur:"up",ends:{l:"N",r:"S"},hand:"l"})+
 '<p>(3) 左手の中指＝電流(右)、人差し指＝磁界(下)。親指＝力は、<b>奥向き</b>です。</p>'+figFl({cur:"right",fld:"down",force:"away"})+
 '<p>(4) '+nw('極も動きも、')+nw('逆にしています。')+nw('2回逆にすると')+nw('元にもどるので、')+nw('<b>右に振れます</b>。')+'</p>'+
 figInd([{t:"S極を近づける",mv:"in",pole:"S",deg:40},{t:"N極を遠ざける",mv:"out",pole:"N",deg:40}]);

/* ---------- 補充問題 ---------- */
var SOL2='<p>(1) 右手の親指＝電流(右向き)。真下の磁界は、<b>奥向き</b>です。</p>'+figWire("right",true)+
 '<p>(2) 左手の中指＝電流(左)、人差し指＝磁界(下)。親指＝力は、<b>手前向き</b>です。</p>'+figFl({cur:"left",fld:"down",force:"toward"})+
 '<p>電流も磁界も逆にすると、力は同じ<b>手前向き</b>です。</p>'+figFl({cur:"right",fld:"up",force:"toward"})+
 '<p>(3) 動きは同じで、極だけ逆です。針は反対の、<b>左に振れます</b>。</p>'+
 figInd([{t:"N極を遠ざける",mv:"out",pole:"N",deg:40},{t:"S極を遠ざける",mv:"out",pole:"S",deg:-40},{t:"N極を止める",mv:"stop",pole:"N",deg:0}])+
 '<p>磁石が止まると、誘導電流は流れません。<b>振れません</b>。</p>';

var SS=[
 {title:"補充問題",body:'<p>(1) 右向きの電流が流れる導線の、すぐ下に方位磁針を置いた。</p>'+figWire("right",false),parts:[pk("","N極が指す向き",DIR4,"奥")]},
 {body:'<p>(2) U字磁石の間にコイルを通して、電流を流す。磁石の間の電流は左向き、磁界は下向きである。</p>'+figFl({cur:"left",fld:"down",force:null}),
  parts:[pk("","導線が受ける力の向き",["手前","奥"],"手前"),pk("",nw('電流と磁界の向きを')+nw('両方逆にしたときの、')+nw('力の向き'),["手前","奥"],"手前")]},
 {body:'<p>(3) コイルに磁石を出し入れして、検流計の針の動きを調べた。N極を遠ざけると、針は右に振れた。</p>'+
  figInd([{t:"N極を遠ざける",mv:"out",pole:"N",deg:40,cap:"針は右に振れた"},{t:"S極を遠ざける",mv:"out",pole:"S",deg:null,cap:"針は?"},{t:"N極を止める",mv:"stop",pole:"N",deg:null,cap:"針は?"}]),
  parts:[pk("","S極を遠ざけたときの、針の動き",SW,"左に振れる"),pk("",nw('N極をコイルの中で')+nw('止めたときの、')+nw('針の動き'),SW,"振れない")],solution:SOL2}];

function prob(q){var o={type:"problem",body:q.body,parts:q.parts};if(q.title)o.title=q.title;if(q.solution)o.solution=q.solution;return o}
window.UNIT={
no:"2-18",title:"電流と磁界",
sections:[{type:"text",point:true,title:"厳選ポイント",html:POINT}].concat(QS.map(prob),[{type:"answer",html:ANS}],SS.map(prob))};
})();
