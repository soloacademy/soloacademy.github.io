(function(){
var INK="#26303b",FLD="#1f5fa8",CUR="#c2410c",GRAY="#8a949f",RULE="#c9d0d7",SOFT="#9aa5b1",SIDE="#cfd5db",HAND="#efe6dc";
/* 色の約束(2-18 rev13)：電流＝青、磁界＝赤。CUR＝電流の色(青 #1f5fa8)、FLD＝磁界の色(赤 #c2410c) */
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w,dash){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"'+(dash?' stroke-dasharray="4 3"':'')+'/>'}
function svgY(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 先は(x2,y2)。頭は「く」の字 */
function arr(x1,y1,x2,y2,k,w){var a=Math.atan2(y2-y1,x2-x1),L=(w||1.5)>2.5?10:7;w=w||1.5;
 function p(t){return n(x2-L*Math.cos(a+t))+','+n(y2-L*Math.sin(a+t))}
 return line(x1,y1,x2,y2,k,w)+'<path d="M'+p(.5)+' L'+n(x2)+','+n(y2)+' L'+p(-.5)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function needle(cx,cy,dx,dy,L,w){var l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,px=-uy,py=ux;
 function P(t,q){return n(cx+ux*t+px*q)+','+n(cy+uy*t+py*q)}
 return '<polygon points="'+P(L,0)+' '+P(0,w)+' '+P(0,-w)+'" fill="'+CUR+'"/><polygon points="'+P(-L,0)+' '+P(0,w)+' '+P(0,-w)+'" fill="'+SOFT+'"/>'}
function tg(R,pt,ph){var dx=pt/(2*Math.PI)-DX*R*Math.sin(ph),dy=-R*Math.cos(ph)-DY*R*Math.sin(ph),l=Math.hypot(dx,dy);return [dx/l,dy/l]}
function leads(xs,cy,R,pt,P0,turns,len,s,w){
 var ph1=P0+2*Math.PI*turns,sx0=xs+DX*R*Math.cos(P0),sx1=xs+pt*turns+DX*R*Math.cos(ph1),t0=tg(R,pt,P0),t1=tg(R,pt,ph1),
  c0=[sx0-s*t0[0],cy-s*t0[1]],c1=[sx1+s*t1[0],cy+s*t1[1]],
  st='" fill="none" stroke="'+INK+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round" stroke-linejoin="round"/>';
 return {x0:c0[0],x1:c1[0],
  p:'<path d="M'+n(c0[0])+','+n(cy+len)+' Q'+n(c0[0])+','+n(c0[1])+' '+n(sx0)+','+n(cy)+st+
    '<path d="M'+n(sx1)+','+n(cy)+' Q'+n(c1[0])+','+n(c1[1])+' '+n(c1[0])+','+n(cy+len)+st}}
function chev(x,y,a,k){var L=7;function p(t){return n(x-L*Math.cos(a+t))+','+n(y-L*Math.sin(a+t))}
 return '<path d="M'+p(.55)+' L'+n(x)+','+n(y)+' L'+p(-.55)+'" fill="none" stroke="'+k+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'}
/* 立体の見せ方：奥行き(手前向き)を、左下の斜めで表す。手前向き＝(-0.6,+0.45)の向き */
var DX=-0.6,DY=0.45;
function tube(d,w){return '<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="'+(w+3)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+HAND+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function palm(x,y,w,h){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="16" fill="'+HAND+'" stroke="'+INK+'" stroke-width="1.5"/>'}
function runs(a,k,w,dash){return a.map(function(r){return '<polyline points="'+r.map(function(p){return n(p[0])+','+n(p[1])}).join(' ')+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="4 3"':'')+'/>' }).join('')}
/* コイル(らせん)：手前側(front)と奥側(back)に分ける。軸は横。巻き始めは、下のはし */
function helix(xs,cy,R,pitch,turns,ph0){var P0=(ph0==null?-Math.PI/2:ph0);
 var N=turns*60,back=[],front=[],cur=[],side=null,i,ph,z,sx,sy,f;
 for(i=0;i<=N;i++){ph=P0+2*Math.PI*turns*i/N;z=Math.cos(ph);
  sx=xs+pitch*(ph-P0)/(2*Math.PI)+DX*R*z;sy=cy-R*Math.sin(ph)+DY*R*z;f=z>=0;
  if(side===null)side=f;
  if(f!==side){cur.push([sx,sy]);(side?front:back).push(cur);cur=[[sx,sy]];side=f}else cur.push([sx,sy])}
 (side?front:back).push(cur);return {back:back,front:front}}

/* ---------- 図1：直線の導線の立体図。同心円状の磁界(楕円の矢印)と、方位磁針 ---------- */
function P3(x,y,z){return [170+x+DX*z,112-y+DY*z]}
function ell(r,t0,t1){var s='',t,k=0,K=.32;for(t=t0;t<=t1+.001;t+=Math.PI/18){s+=(k++?'L':'M')+n(170+r*Math.cos(t))+','+n(112-K*r*Math.sin(t))}return '<path d="'+s+'" fill="none" stroke="'+FLD+'" stroke-width="1.5"/>'}
var HANDIMG="data/magnetism-hand.png";
function figStraight(){
 var s='',R2=[66],K=.32,cx=104,cy=112;
 /* 左側(導線と磁界)：全体を左へ34ずらして、右に手の場所をあける */
 s+='<g transform="translate(-60,0)">';
 /* 方位磁針の円盤：いちばん先に描く。磁界の輪(奥側)が円盤の上を通り、針の中心が輪に接して見えるようにする */
 s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="28" ry="16" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>';
 /* 奥側の半円(導線の後ろ) */
 R2.forEach(function(r){s+=ell(r,0,Math.PI)});
 s+=arr(170,182,170,24,CUR,3.5);
 /* 手前側の半円と、磁界の向きの矢じるし：右斜め奥(右上45°)と、左斜め手前(左下45°)。向きは、円の接線 */
 R2.forEach(function(r){
  s+=ell(r,Math.PI,2*Math.PI);
  [Math.PI/4,5*Math.PI/4].forEach(function(t){
   s+=chev(170+r*Math.cos(t),112-K*r*Math.sin(t),Math.atan2(-K*Math.cos(t),-Math.sin(t)),FLD)})});
 /* 方位磁針：外側の輪の左斜め奥(135°)の点に、円盤の中心が接する。針は、その点での接線の向きで、中心から両側へ同じ長さ(N極は左・少し下寄り) */
 s+='<polygon points="'+cx+','+(cy-14)+' '+(cx+5)+','+cy+' '+(cx-5)+','+cy+'" fill="'+SOFT+'"/><polygon points="'+cx+','+(cy+14)+' '+(cx+5)+','+cy+' '+(cx-5)+','+cy+'" fill="'+CUR+'"/>'+
  T(cx,cy+38,13,"N","m b","middle")+T(cx-6,cy-30,11.5,"方位磁針","g","middle")+
  T(184,40,13,"電流","m b")+T(232,80,13,"磁界","v b");
 s+='</g>';
 /* 右側：手のひら側から見た手の画像(ChatGPTソロ作)。親指＝電流の向き(上)、4本の指＝導線をにぎる向き */
 var hcx=262,hcy=112,hr=66,Kh=.32,pa='',pb='',tt;
 for(tt=0;tt<=Math.PI+.001;tt+=Math.PI/36)pb+=(pb?'L':'M')+n(hcx+hr*Math.cos(tt))+','+n(hcy-Kh*hr*Math.sin(tt));
 for(tt=Math.PI;tt<=2*Math.PI+.001;tt+=Math.PI/36)pa+=(pa?'L':'M')+n(hcx+hr*Math.cos(tt))+','+n(hcy-Kh*hr*Math.sin(tt));
 s+='<path d="'+pb+'" fill="none" stroke="'+FLD+'" stroke-width="2.5" stroke-linecap="round"/>';
 s+='<image href="'+HANDIMG+'" x="215" y="44" width="100" height="102"/>';
   s+=arr(262,182,262,24,CUR,3.5)+'<path d="'+pa+'" fill="none" stroke="'+FLD+'" stroke-width="2.5" stroke-linecap="round"/>';
 [250*Math.PI/180,290*Math.PI/180].forEach(function(t){s+=chev(hcx+hr*Math.cos(t),hcy-Kh*hr*Math.sin(t),Math.atan2(-Kh*Math.cos(t),-Math.sin(t)),FLD)});
 return svgY(196,"直線の導線と右手の図。左側は、導線の立体図。導線を上向きに電流が流れる(赤い矢印)。導線のまわりに、水平な円状の磁界(青い横長の楕円)があり、上から見て反時計まわり。輪に、右斜め奥と左斜め手前に、磁界の向きの矢じるしがある。輪の左はしに方位磁針があり、針の中心が輪の上にある。針は、S極(灰色)が奥、N極(赤)が手前を向き、上下は同じ大きさ。右側は、手のひら側から見た手で、親指を上向きに立て、ほかの4本の指で導線をにぎる。親指に重ねた赤い矢印が電流の向き。そのまわりを回る青い矢印が磁界の向きで、手に隠れた奥側は見えず、手の外に出たところから、再び見える",s)}


/* ---------- 図2：右手(親指＝電流の向き、ほかの指＝磁界の向き) ---------- */
function figHandR(){
  /* 導線と電流(青)。手は、この上に重ねる */
  var s = arr(178, 172, 178, 10, CUR, 3.5);
  /* そで口(アイコンの左下の四角) */
  s += '<rect x="84" y="98" width="20" height="64" rx="4" fill="' + INK + '"/>';
  /* 手：親指を上に立て、4本の指を右側にそろえてにぎる(親指立てのアイコンが土台) */
  s += '<path d="M102,106 L124,86 C132,72 134,50 138,34 C141,22 158,20 160,34 C161,50 158,66 156,84 H186 Q200,84 200,96 Q206,98 206,104 Q206,112 198,113 Q208,115 208,123 Q208,131 198,132 Q208,134 207,142 Q206,150 196,151 Q198,164 186,164 H128 Q102,164 102,140 Z" fill="' + HAND + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + '<path d="M172,113 H196 M172,132 H197 M172,151 H195" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>';
  /* 4本の指の向き＝磁界(赤)。導線の手前を、左から右へ */
  s += arr(140, 184, 230, 184, FLD, 2) + T(185, 200, 12, "磁界", "v b", "middle") + T(190, 26, 13, "電流", "m b") + T(128, 44, 11.5, "親指", "g b", "end") + T(218, 136, 11.5, "4本の指", "g b");
  return svgY(206, "右手の図。導線を上向きの電流が流れる(青い矢印)。右手の親指を立てて、電流と同じ上向きにし、ほかの4本の指で導線をにぎる。4本の指は、導線の手前を左から右へ向かう。この指の向きが磁界(赤い矢印)の向き", s);
}

/* ---------- 図3：コイル。o.cur＝手前側の電流(up/down)、o.ends＝{l,r}のN・S、o.ask＝手前側に「?」 ---------- */
function figCoil(o){
 var R=34,pitch=30,turns=4,xs=102.5,cy=85,P0=Math.atan(DY),h=helix(xs,cy,R,pitch,turns+.5,P0),s='',i,a,sx,sy,sx0=xs+DX*R*Math.cos(P0),sx1=xs+pitch*(turns+.5)-DX*R*Math.cos(P0),ld=leads(xs,cy,R,pitch,P0,turns+.5,36,24);
 s+=ld.p+runs(h.back,SOFT,1.8,true)+runs(h.front,INK,2.4);
 for(i=0;i<turns;i++){sx=xs+pitch*(i+1-P0/(2*Math.PI))+DX*R;sy=cy+DY*R;
  if(o.cur){a=Math.atan2(-R,pitch/(2*Math.PI));if(o.cur==="down")a+=Math.PI;s+=chev(sx+5*Math.cos(a),sy+5*Math.sin(a),a,CUR)}
  if(o.ask)s+=T(sx+12,sy+6,18,"?","m b","middle")}
 if(o.ends)s+=T(sx0-26,cy+8,22,o.ends.l,"b","middle")+T(sx1+26,cy+8,22,o.ends.r,"b","middle");
 if(o.hand){var hx=126,hy=156,hw=88,hh=90,hcx=hx+hw/2,hcy=hy+hh/2;
  s+='<image href="'+HANDIMG+'" x="'+hx+'" y="'+hy+'" width="'+hw+'" height="'+hh+'" transform="rotate('+(o.hand==="r"?90:-90)+' '+hcx+' '+hcy+')"/>';
  }
 var lab="コイルの立体図。導線が何回も巻かれている。"+(o.ends?"左端が"+o.ends.l+"極、右端が"+o.ends.r+"極。":"")+
  (o.cur?"手前側の導線の電流は、"+(o.cur==="up"?"上":"下")+"向き。":"")+(o.ask?"手前側の電流の向きが「?」。":"")+
  (o.hand?"下に、手のひら側から見た手の図がある。4本の指は電流の向き、親指はN極の向き。":"");
 return svgY(o.hand?258:160,lab,s)}

/* ---------- 図4：直線の導線と方位磁針。orient＝down(下向き電流・右に磁針) / right(右向き電流・真下に磁針)。ans＝答えを書く ---------- */
function disc(cx,cy,ask,dir,lab){
 var s='<ellipse cx="'+cx+'" cy="'+cy+'" rx="26" ry="15" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>';
 if(ask)return s+T(cx,cy+6,18,"?","b","middle");
 var k=dir==="toward"?1:-1;
 return s+needle(cx,cy,k*DX,k*DY,19,5)}
function figWire(orient,ans){
 var s,h,lab;
 if(orient==="down"){h=ans?170:150;
  s=arr(100,20,100,150,CUR,3.5)+T(114,56,13,"電流","m b")+disc(230,92,!ans,"toward")+
   (ans?T(203,126,13,"N","m b","end"):"")+T(236,136,12,"方位磁針","g","middle")+(ans?T(236,160,13,"N極は手前向き","m b","middle"):"");
  lab="下向きの電流が流れる導線の立体図。導線の右側に、方位磁針がある"+(ans?"。N極は、手前(左下の斜め)向きを指す":"")}
 else{h=ans?176:152;
  s=arr(40,40,300,40,CUR,3.5)+T(60,26,13,"電流","m b")+disc(170,110,!ans,"away")+
   (ans?T(200,92,13,"N","m b"):"")+T(170,140,12,"方位磁針","g","middle")+(ans?T(170,164,13,"N極は奥向き","m b","middle"):"");
  lab="右向きの電流が流れる導線の立体図。導線の真下に、方位磁針がある"+(ans?"。N極は、奥(右上の斜め)向きを指す":"")}
 return svgY(h,lab,s)}

/* ---------- 図5：磁石の間の導線。cur＝toward/away、fld＝right/left、force＝up/down(なければ「力は?」) ---------- */
function figFl(o){
 var s='',L=o.fld==="right"?"N":"S",R=o.fld==="right"?"S":"N";
 function mg(x,t){return '<rect x="'+x+'" y="20" width="50" height="150" fill="'+(t==="N"?"#fff":SIDE)+'" stroke="'+INK+'" stroke-width="1.5"/>'+TN(x+25,103,22,t,"b","middle")}
 s+=mg(10,L)+mg(280,R);
 [34,156].forEach(function(y){s+=o.fld==="right"?arr(80,y,260,y,FLD,2):arr(260,y,80,y,FLD,2)});
 s+=T(170,26,12,"磁界","v b","middle")+
  (o.cur==="toward"?arr(200,73,140,117,CUR,3.5):arr(140,117,200,73,CUR,3.5))+
  T(128,92,12,"電流","m b","end")+T(128,106,10.5,o.cur==="toward"?"(手前向き)":"(奥向き)","g","end");
 if(o.force==="up")s+=arr(170,92,170,46,INK,3)+T(184,62,14,"力","b");
 else if(o.force==="down")s+=arr(170,98,170,146,INK,3)+T(184,136,14,"力","b");
 else s+=T(212,104,14,"力は?","b");
 var lab="磁石のN極とS極の間に、導線がある立体図。左が"+L+"極、右が"+R+"極で、磁界は"+(o.fld==="right"?"右":"左")+"向き(赤い矢印)。電流は"+(o.cur==="toward"?"手前(左下の斜め)":"奥(右上の斜め)")+"向き(青い矢印)。"+(o.force?"力は"+(o.force==="up"?"上":"下")+"向き":"力の向きが「?」");
 return svgY(190,lab,s)}

var FLEMIMG="data/magnetism-flem.png";
/* ---------- 図6：左手(中指＝電流、人差し指＝磁界、親指＝力) ---------- */
function figHandL(){
 /* 左手の写真(チャッピーソロ作)：人差し指は上、中指は右、親指は手前(指先がこちら向き) */
 var s='<image href="'+FLEMIMG+'" x="96" y="24" width="162" height="162"/>';
 /* 矢印は、指の付け根の1点(原点)からxyzの3方向に出す：磁界＝赤(人差し指・上)、電流＝青(中指・右)、力＝黒(親指・手前) */
 s+='<circle cx="174" cy="89" r="3.2" fill="'+INK+'"/>'+
  arr(174,89,262,89,CUR,3.5)+T(250,75,13,"電流","m b","middle")+
  arr(174,89,174,6,FLD,3.5)+T(189,20,13,"磁界","v b")+
  arr(174,89,134,129,INK,3.5)+T(128,146,13,"力","b","end");
 return svgY(210,"左手の図。人差し指を上向き、中指を右向き、親指を手前向き(指先がこちらを向いている)に、たがいに直角に開いた左手。薬指と小指は曲げている。手首には袖口がある。指の付け根の1点から、磁界の赤い矢印が人差し指に沿って上へ、電流の青い矢印が中指に沿って右へ、力の黒い矢印が親指の向きに左下へ出ていて、3つの向きはたがいに直角になっている",s)}


/* ---------- 図7：向きの関係を、2×2で大きく並べる。list＝[{t,cur,fld,force}] ---------- */
function figMini(list){
 var cw=164,ch=132,gy=10,rows=Math.ceil(list.length/2),s='',lab=[],H=rows*ch+(rows-1)*gy+24;
 list.forEach(function(p,i){var r=Math.floor(i/2),c=i%2,ox=(i===list.length-1&&list.length%2===1)?(340-cw)/2:c*(cw+12),oy=r*(ch+gy),cx=ox+cw/2,cy=oy+84;
  s+='<rect x="'+n(ox)+'" y="'+oy+'" width="'+cw+'" height="'+ch+'" rx="6" fill="none" stroke="'+RULE+'" stroke-width="1.2"/>'+T(cx,oy+17,12,p.t,"b","middle")+
   (p.fld==="right"?arr(cx-54,cy,cx+54,cy,FLD,2):arr(cx+54,cy,cx-54,cy,FLD,2))+
   (p.cur==="toward"?arr(cx+28,cy-21,cx-28,cy+21,CUR,3):arr(cx-28,cy+21,cx+28,cy-21,CUR,3))+
   (p.force==="up"?arr(cx,cy,cx,cy-42,INK,3):arr(cx,cy,cx,cy+42,INK,3));
  lab.push(p.t+"は、電流が"+(p.cur==="toward"?"手前":"奥")+"向き、磁界が"+(p.fld==="right"?"右":"左")+"向き、力は"+(p.force==="up"?"上":"下")+"向き")});
 s+=T(170,H-6,11.5,'<tspan class="m b">電流(斜め)</tspan>　<tspan class="v b">磁界(横)</tspan>　<tspan class="b">力(縦)</tspan>',null,"middle");
 return svgY(H,"電流・磁界・力の向きの立体図が、2列で並ぶ。電流は青い斜めの矢印、磁界は赤い横の矢印、力は黒い縦の矢印。"+lab.join("。"),s)}

/* ---------- 図8：電磁誘導。list＝[{t,mv(in/out/stop),pole(N/S),deg(針の角度。nullで「?」),cap}]。磁石は、pole の極を、コイルに向ける ---------- */
function figInd(list,o){
 o=o||{};var s='',lab=[],k=o.big?1.7:1;
 list.forEach(function(p,i){var x0=o.big?0:2+113*i,mx=p.mv==="stop"?x0+10:x0+2,R=14,pt=9,cy=52,P0=Math.atan(DY),xs=x0+55.7,h=helix(xs,cy,R,pt,4.5,P0),
  sx0=xs+DX*R*Math.cos(P0),sx1=xs+pt*4.5-DX*R*Math.cos(P0),mc=(sx0+sx1)/2,a=p.pole==="N"?["S","N"]:["N","S"],d=6,ox=-DX*d,oy=-DY*d,g='',r,i2;
  function pg(q,f){return '<polygon points="'+q.map(function(v){return n(v[0])+','+n(v[1])}).join(' ')+'" fill="'+f+'" stroke="'+INK+'" stroke-width="1.2" stroke-linejoin="round"/>'}
  g+=T(x0+56,12,13,p.t,"g b","middle")+leads(xs,cy,R,pt,P0,4.5,98-cy,10,1.8).p+runs(h.back,SOFT,1.4,true);
  [0,1].forEach(function(j){var X=mx+16*j;g+=pg([[X,45],[X+16,45],[X+16+ox,45+oy],[X+ox,45+oy]],a[j]==="N"?"#dc7a54":"#e2e6ea")});
  g+=pg([[mx+32,45],[mx+32+ox,45+oy],[mx+32+ox,59+oy],[mx+32,59]],a[1]==="N"?"#a3350a":"#aab2bb");
  [0,1].forEach(function(j){g+='<rect x="'+(mx+16*j)+'" y="45" width="16" height="14" fill="'+(a[j]==="N"?"#c2410c":SIDE)+'" stroke="'+INK+'" stroke-width="1.2"/>'+(a[j]==="N"?'<text x="'+(mx+16*j+8)+'" y="56" font-size="10" text-anchor="middle" class="b" style="stroke:none;fill:#fff">N</text>':TN(mx+16*j+8,56,10,"S","b","middle"))});
  g+=runs(h.front,INK,1.8,false);
  if(p.mv==="in")g+=arr(x0+8,26,x0+34,26,INK,2);
  if(p.mv==="out")g+=arr(x0+34,26,x0+8,26,INK,2);
  /* 検流計：角の丸い四角。0が中心の電流計(針は、中心から左右に振れる) */
  g+='<rect x="'+n(sx0-6)+'" y="98" width="'+n(sx1-sx0+12)+'" height="38" rx="9" fill="#fff" stroke="'+INK+'" stroke-width="1.5"/>'+
   '<path d="M'+n(mc+20*Math.sin(-.87))+','+n(130-20*Math.cos(.87))+' A20,20 0 0 1 '+n(mc+20*Math.sin(.87))+','+n(130-20*Math.cos(.87))+'" fill="none" stroke="'+GRAY+'" stroke-width="1.2"/>'+
   TN(mc,107,9,"0","g b","middle");
  if(p.deg==null)g+=TN(mc,126,18,"?","b","middle");
  else{r=p.deg*Math.PI/180;g+=line(mc,130,mc+17*Math.sin(r),130-17*Math.cos(r),INK,2)+'<circle cx="'+n(mc)+'" cy="130" r="2.4" fill="'+INK+'"/>'}
  s+=o.big?'<g transform="translate('+n(170-k*56)+',0) scale('+k+')">'+g+'</g>':g;
  lab.push(p.t+"：磁石は"+p.pole+"極をコイルに向けている。"+(p.cap||""))});
 return svgY(o.big?240:142,"磁石と、何回も巻いたコイルと、検流計の図"+(o.big?"":"が並ぶ")+"。検流計は、0が中心の電流計で、針が左右に振れる。"+lab.join("。"),s)}

/* ---------- 文章 ---------- */
var M=function(t){return '<span class="m">'+t+'</span>'},V=function(t){return '<span class="v">'+t+'</span>'};
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HD='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hd(x,first){return '<h3 style="'+HD+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';
/* 2-18だけ文字色を入れ替える：.m(電流・電気)＝青、.v(磁界)＝赤。style.cssの既定は逆 */
var SWAP='';
var DIR4=["上","下","手前","奥"];

var SMT='<p style="font-size:.9rem;margin:.3rem 0 .8rem">';
var POINT=SWAP+hd('右ねじの法則',true)+
 '<p>導線に'+M('電流')+'が流れると、まわりに'+V('磁界')+'ができます。磁界は同心円状で、方位磁針のN極は、磁界の向きを指します。</p>'+figStraight()+
 SMT+'右手の親指を'+M('電流')+'の向きに合わせると、ほかの4本の指が'+V('磁界')+'の向きです。</p>'+
 figCoil({cur:"down",ends:{l:"S",r:"N"},hand:"r"})+
 SMT+'コイルでは、4本の指を'+M('電流')+'の向きに合わせると、親指が'+V('磁界')+'の向きです。</p>'+
 hd('フレミングの左手の法則')+
 '<p>磁界の中の導線に'+M('電流')+'を流すと、導線に<b>力</b>が働きます。</p>'+figHandL()+
 SMT+'左手の中指＝'+M('電流')+'、人差し指＝'+V('磁界')+'、親指＝力の向きです。</p>'+
 SMT+'中指・人差し指・親指の順に、<b>'+M('電')+'・'+V('磁')+'・力</b>と覚えます。親指は、力強い指です。</p>'+
 hd('電磁誘導')+
 '<p>コイルの中で磁石を動かすと、コイルに<b>誘導電流</b>が流れます。流れるのは、動かしている間だけです。</p>'+
 figInd([{t:"N極を近づける",mv:"in",pole:"N",deg:-40}],{big:1})+
 '<div style="display:flex;flex-wrap:wrap;gap:.6rem .8rem;align-items:flex-start;margin:.8rem 0">'+
 '<style>.tb4 td,.tb4 th{padding:.3rem .45rem;font-size:.85rem}</style><table class="tb4" style="margin:0;flex:none"><tr><th style="text-align:center">磁極</th><th style="text-align:center">動き</th><th style="text-align:center">針</th></tr>'+
 [['N極','近づける','左'],['N極','遠ざける','右'],['S極','遠ざける','左'],['S極','近づける','右']].map(function(r){return '<tr><td style="text-align:center">'+r.join('</td><td style="text-align:center">')+'</td></tr>'}).join('')+'</table>'+
 '<div style="flex:1 1 6rem;font-size:.75rem;line-height:1.65">N極を近づけたとき、針が左に振れたとします。<br>近づける・遠ざける、N極・S極のうち、どれか1つを逆にすると、電流の向きが逆になり、針は反対に振れます。<br>磁石を止めると、振れません。</div></div>';

var QBODY=SWAP+TIGHT+'<p>(1) 下向きの電流が流れる導線の、右側に方位磁針を置いた。</p>'+figWire("down",false)+
 '<p>(2) 右向きの電流が流れる導線の、真下に方位磁針を置いた。</p>'+figWire("right",false)+
 '<p>(3) 電流を流すと、コイルの左端がN極になった。</p>'+figCoil({ends:{l:"N",r:"S"},ask:true});

var ANS=SWAP+'<p>右手の親指で、向きを決めます。</p>'+
 '<p>(1) 親指＝電流(下向き)。右側の磁界は<b>手前向き</b>。N極は磁界の向きを指す。</p>'+
 '<p>(2) 親指＝電流(右向き)。真下の磁界は<b>奥向き</b>。</p>'+figCoil({cur:"up",ends:{l:"N",r:"S"},hand:"l"})+
 '<p>(3) 親指＝N極(左)。4本の指が電流の向き。手前側は<b>上向き</b>。</p>';

var SBODY=SWAP+TIGHT+'<p>(1)〜(3) 磁石の間に導線を置いて、電流を流す。図は、電流が手前向き、磁界が右向きのようすである。</p>'+figFl({cur:"toward",fld:"right",force:null})+
 '<p>(4)(5) コイルに磁石を出し入れして、検流計の針の動きを調べた。S極を近づけると、針は右に振れた。</p>'+
 figInd([{t:"近づける",mv:"in",pole:"S",deg:40,cap:"針は右に振れた"},{t:"遠ざける",mv:"out",pole:"S",deg:null,cap:"針は?"},{t:"止める",mv:"stop",pole:"S",deg:null,cap:"針は?"}]);

var SOL2=figMini([{t:"(1)",cur:"toward",fld:"right",force:"up"},{t:"(2)",cur:"away",fld:"right",force:"down"},{t:"(3)",cur:"away",fld:"left",force:"up"}])+
 '<p>(1) 中指＝'+M('電流')+'(手前)、人差し指＝'+V('磁界')+'(右)。親指＝<b>上向き</b></p>'+
 '<p>(2) 電流だけ逆にすると、力も逆。<b>下向き</b></p>'+
 '<p>(3) 電流と磁界を両方逆にすると、力は同じ。<b>上向き</b></p>'+
 '<p>(4) 近づけるときと、向きが逆。<b>左に振れる</b></p>'+
 '<p>(5) 磁石が止まると、誘導電流は流れない。<b>振れない</b></p>';

var GRD='display:grid;grid-template-columns:max-content 1fr;column-gap:.8rem;row-gap:.9rem;align-items:baseline;margin:.8rem 0';
var SUM=SWAP+'<div style="'+GRD+'">'+
 '<b>右ねじ</b><span>'+M('電気')+' → '+V('磁界')+'をつくる</span>'+
 '<b>フレミング左手</b><span>'+M('電気')+' ＋ '+V('磁界')+' → 力が働く(モーター)</span>'+
 '<b>電磁誘導</b><span><b>動き</b> → '+M('電気')+'をつくる(発電機)</span></div>';

window.UNIT={
no:"2-18",title:"電流と磁界",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {label:"(1)",text:"方位磁針のN極が指す向き",type:"pick",choices:DIR4,accept:["手前"]},
  {label:"(2)",text:"方位磁針のN極が指す向き",type:"pick",choices:DIR4,accept:["奥"]},
  {label:"(3)",text:"手前側の導線の、電流の向き",type:"pick",choices:["上","下","右","左"],accept:["上"]}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",text:"導線が受ける力の向き",type:"pick",choices:DIR4,accept:["上"]},
  {label:"(2)",text:"電流の向きだけを逆にしたときの、力の向き",type:"pick",choices:DIR4,accept:["下"]},
  {label:"(3)",text:"電流と磁界の向きを両方逆にしたときの、力の向き",type:"pick",choices:DIR4,accept:["上"]},
  {label:"(4)",text:"S極を遠ざけたときの、針の動き",type:"pick",choices:["右に振れる","左に振れる","振れない"],accept:["左に振れる"]},
  {label:"(5)",text:"S極をコイルの中で止めたときの、針の動き",type:"pick",choices:["右に振れる","左に振れる","振れない"],accept:["振れない"]}
 ],
 solution:SOL2}
]};
})();

