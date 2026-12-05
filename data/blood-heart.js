(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",GRAY="#8a949f",MUTED="#5d6874",FILL="#eceff2",HL="#cfd5db";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function svgY(y0,h,label,body){return '<div class="fig"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 先は(x2,y2)。頭は「く」の字 */
function arr(x1,y1,x2,y2,k,w){var a=Math.atan2(y2-y1,x2-x1);k=k||INK;w=w||1.5;
 function p(t){return n(x2-7*Math.cos(a+t))+','+n(y2-7*Math.sin(a+t))}
 return line(x1,y1,x2,y2,k,w)+'<path d="M'+p(.5)+' L'+n(x2)+','+n(y2)+' L'+p(-.5)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
/* 名前の線：先に点 */
function ld(x1,y1,x2,y2){return line(x1,y1,x2,y2,INK,1)+'<circle cx="'+n(x2)+'" cy="'+n(y2)+'" r="2.5" fill="'+INK+'"/>'}
/* 空欄(点線の枠) */
function box(id,cx,cy,w,h,fs){
 return '<g class="bl" data-b="'+id+'"><rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+n(cy+fs*.36)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx+w/2-2)+'" y="'+n(cy-h/2+10)+'" font-size="12" text-anchor="end"></text></g>'}

/* ---------- 心臓の図：塾長のPowerPoint原稿の心臓の線を使用(左側＝右心房・右心室。人の体から見た左右)
   名前は、左右の外側に置き、線で指す。血管の名前は、「動脈」を赤、「静脈」を青にする(血管の種類)。中の矢印は、血液の種類(静脈血＝青、動脈血＝赤)
   mode＝"point"(名前と壁の厚さ)、"blank"(問題：空欄8個)、"ans"(解答：名前だけ) ---------- */
var HP=[
 ["M 383.1 474.3 C 392.5 474.3 400.1 470.8 400.1 466.4 L 400.1 331.4 C 400.1 330.9 400 330.3 399.8 329.8 L 399.7 329.8 L 400.3 328.9 C 403.6 323.4 406.6 317.4 409.4 311.1 C 412.1 317.4 415.1 323.4 418.4 328.9 L 420.7 332.5 L 420.7 466.4 C 420.7 470.8 428.4 474.3 437.8 474.3 C 447.1 474.3 454.8 470.8 454.8 466.4 L 454.8 370.4 L 465.8 377.9 C 501.7 399.1 543.6 398.2 575.2 380.9 L 578.1 378.9 L 637.1 468.3 C 638.3 470.2 641 470.8 644.4 470.2 C 647.7 469.7 651.8 468.1 655.7 465.6 C 659.6 463 662.6 459.9 664.4 457 C 665.3 455.6 665.9 454.2 666.1 452.9 C 666.3 451.6 666.1 450.5 665.5 449.6 L 604 356.4 L 605.5 354.6 C 648.7 296.5 626.6 180.4 409.4 49.7 C 192.1 180.4 170 296.5 213.2 354.6 L 215.6 357.4 L 155.9 449.1 C 153.6 452.8 158.1 459.9 165.9 465 C 169.9 467.6 173.9 469.1 177.3 469.6 C 178.9 469.9 180.4 469.8 181.7 469.5 C 182.9 469.2 183.9 468.6 184.5 467.7 L 241.6 379.6 L 243.5 380.9 C 279.1 400.4 327.6 399 366.1 368.9 L 366.1 368.9 L 366.1 466.4 C 366.1 470.8 373.7 474.3 383.1 474.3 Z M 383.1 474.3","#bfbfbf",6,1,0],
 ["M 365.2 468.9 C 365.2 472.4 373.3 475.3 383.2 475.3 C 393.1 475.3 401.2 472.4 401.2 468.9 C 401.2 465.3 393.1 462.4 383.2 462.4 C 373.3 462.4 365.2 465.3 365.2 468.9 Z M 365.2 468.9","#a5a5a5",6,1,0],
 ["M 419.8 468.9 C 419.8 472.4 427.8 475.3 437.8 475.3 C 447.7 475.3 455.8 472.4 455.8 468.9 C 455.8 465.3 447.7 462.4 437.8 462.4 C 427.8 462.4 419.8 465.3 419.8 468.9 Z M 419.8 468.9","#a5a5a5",6,1,0],
 ["M 637.3 468.7 C 639.2 471.7 647.5 469.7 655.9 464.3 C 664.2 458.9 669.4 452.1 667.5 449.1 C 665.5 446.1 657.2 448.1 648.9 453.5 C 640.5 459 635.3 465.8 637.3 468.7 Z M 637.3 468.7","#a5a5a5",6,1,0],
 ["M 153.5 449.1 C 151.6 452.1 156.8 458.9 165.1 464.3 C 173.4 469.7 181.8 471.7 183.7 468.7 C 185.6 465.8 180.4 459 172.1 453.5 C 163.8 448.1 155.4 446.1 153.5 449.1 Z M 153.5 449.1","#a5a5a5",6,1,0],
 ["M 371.5 372.6 C 371.5 338.1 354.6 303.6 337.8 303.6 C 321 303.6 304.1 269 304.1 234.5","#bfbfbf",6,0,0],
 ["M 448.5 372.6 C 448.5 338.4 465.3 304.2 482.1 304.2 C 498.9 304.2 515.8 269.9 515.8 235.7","#bfbfbf",6,0,0],
 ["M 413.5 318.7 C 425.9 329.2 432.8 349.1 431.2 370.2","#bfbfbf",6,0,0],
 ["M 409.1 313.9 C 395.5 326.4 389.6 348.7 394.1 371.2","#bfbfbf",6,0,0],
 ["M 623.3 299.1 C 623.3 271.6 605.3 243.9 587.2 243.9 C 569.2 243.9 551.2 231.2 551.2 218.4","#bfbfbf",6,0,0],
 ["M 195 303.5 C 195 283.3 213 263.1 231 263.1 C 249 263.1 267 242.9 267 222.7","#bfbfbf",6,0,0],
 ["M 409.4 311.1 L 409.4 49.7","#bfbfbf",6,0,0],
 ["M 418.4 57.1 L 437.7 69.5 C 444.6 73.9 452.9 78.8 459.6 83.3 C 466.2 87.8 477.8 96.5 477.8 96.5 C 483.3 100.5 487.4 103.2 492.5 107 C 497.5 110.9 508.2 119.7 508.2 119.7 C 514.9 125.1 525.7 133.4 532.5 139.4 C 539.4 145.4 543.9 150.2 549.4 155.6 C 554.9 161.1 560.3 166 565.7 172.1 C 571.1 178.1 576.8 185.4 581.7 191.8 C 586.6 198.1 590.8 202.6 595.3 210.1 C 599.7 217.6 605.5 230.1 608.5 236.6 C 611.6 243 613.5 249 613.5 249 C 614.3 250.9 613.9 249.4 613.5 247.9","#7f7f7f",12,0,1],
 ["M 418.6 316 L 418.6 58","#7f7f7f",12,0,1],
 ["M 404.4 316.5 L 404.4 58.5","#7f7f7f",6,0,1],
 ["M 403.8 55.8 L 391.6 64.4 C 387.9 67 384.9 69.1 381.7 71.1 C 378.6 73.1 376.9 73.9 372.8 76.5 C 368.7 79.1 363.1 82.5 357.1 86.7 C 351.2 91 337 102 337 102 C 329 108.2 318.4 115.8 308.9 123.7 C 299.4 131.6 287.4 142.7 280.1 149.5 C 272.9 156.4 270.6 159.2 265.4 164.8 C 260.2 170.4 254.4 175.9 248.8 183 C 243.2 190.1 236.6 200.5 231.9 207.5 C 227.1 214.5 223.9 218.8 220.4 225 C 216.9 231.2 213.6 238 210.8 244.8 C 208 251.6 204.8 260.9 203.5 265.8 C 202.1 270.7 202.5 272.4 202.8 274.1","#7f7f7f",6,0,1]];
var HS=.42,HX=-2.2,HY=6.7;
function heartLines(g){
 var kb=g?GRAY:BLUE,kr=g?GRAY:RED;
 var s='<g transform="translate('+HX+','+HY+') scale('+HS+')">';
 HP.forEach(function(p){s+='<path d="'+p[0]+'" transform="matrix(1,0,0,-1,0,540)" fill="'+(p[3]?"#fff":"none")+'" stroke="'+p[1]+'" stroke-width="'+p[2]+'" stroke-linecap="'+(p[4]?"round":"butt")+'" stroke-linejoin="round"/>'});
 /* 血液の流れの矢印：右心(青)と左心(赤) */
 s+='<g fill="none" stroke-width="10" stroke-linecap="round"><path d="M280,284 C280,336 346,346 356,276" stroke="'+kb+'"/><path d="M540,284 C540,336 474,346 464,276" stroke="'+kr+'"/></g>'+
  '<polygon points="356,252 337,280 375,280" fill="'+kb+'"/><polygon points="464,252 445,280 483,280" fill="'+kr+'"/></g>';
 return s}
function heart(mode){
 var b=mode==="blank",s=heartLines(b),lab;
 function nm(id,cx,cy,txt){return b?box(id,cx,cy,58,24,15):TN(cx,cy+5,15,txt,"b","middle")}
 function vn(id,cx,cy,pre,suf,c){return b?box(id,cx,cy,58,24,15):T(cx,cy+5,14,pre+'<tspan class="'+c+'">'+suf+'</tspan>',"b","middle")}
 s+=ld(58,35,69,42)+ld(284,35,272,42)+ld(141,14,156,37)+ld(199,14,183,38);
 s+=vn("h5",34,24,"大","静脈","v")+vn("h7",306,24,"肺","静脈","v")+vn("h6",112,14,"肺","動脈","m")+vn("h8",228,14,"大","動脈","m");
 s+=ld(63,105,96,105)+ld(63,178,112,176)+ld(277,105,237,105)+ld(277,178,216,179);
 s+=nm("h1",34,105,"右心房")+nm("h3",34,178,"右心室")+nm("h2",306,105,"左心房")+nm("h4",306,178,"左心室");
 if(!b)s+=T(130,160,12,"静脈血","v b","middle")+T(200,160,12,"動脈血","m b","middle");
 lab=b?"心臓の図。人の体から見た左右なので、図の左側が右、右側が左。心臓の中に、4つの部屋と、血液の流れを表す灰色の矢印がある。心臓の上に、4本の血管が出入りしている。4つの部屋と4本の血管の名前は、8つとも空欄。":
  "心臓の図。人の体から見た左右なので、図の左側が右、右側が左。心臓の上に、4本の血管が出入りしている。左上の血管が大静脈、中央の2本は、左が肺動脈、右が大動脈、右上の血管が肺静脈。"+
  "左側の右心房と右心室の中には、静脈血を表す青い矢印、右側の左心房と左心室の中には、動脈血を表す赤い矢印がある。名前の中の動脈は赤、静脈は青で書いてある。";
 return svgY(0,224,lab,s)}

/* ---------- 補充問題の模式図：血液が全身をめぐるようす。ア〜カ＝血管。hl＝答えの記号(解答の図で目立たせる) ---------- */
function lc(x,y,ch,hl){var on=hl&&hl.indexOf(ch)>=0;
 return '<rect x="'+(x-10)+'" y="'+(y-10)+'" width="20" height="20" rx="4" fill="'+(on?HL:"#fff")+'" stroke="none"/>'+TN(x,y+5,15,ch,"b","middle")}
function ob(x,y,w,h,txt){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+FILL+'" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(x+w/2,y+h/2+5,14,txt,"b","middle")}
function body(hl){
 var s=ob(110,8,120,26,"肺")+ob(70,86,200,38,"心臓")+ob(140,150,60,20,"肝臓")+ob(140,198,60,20,"小腸")+ob(140,236,60,22,"腎臓")+ob(120,274,100,22,"ほかの部分");
 s+=arr(130,86,130,38)+arr(210,38,210,82)+
  line(250,124,250,285,INK,1.5)+arr(250,285,222,285)+arr(250,160,202,160)+arr(250,208,202,208)+arr(250,247,202,247)+
  arr(170,198,170,172)+arr(140,160,92,160)+arr(140,247,92,247)+
  line(90,285,90,200,INK,1.5)+arr(120,285,92,285)+arr(90,200,90,126);
 s+=lc(116,62,"ア",hl)+lc(224,62,"イ",hl)+lc(266,140,"ウ",hl)+lc(74,143,"エ",hl)+lc(190,185,"オ",hl)+lc(116,233,"カ",hl);
 return svgY(0,304,"血液が全身をめぐるようすの模式図。上に肺、その下に心臓、その下に肝臓、さらに下に小腸、腎臓、ほかの部分がある。心臓から肺へ向かう血管がア、肺から心臓へ向かう血管がイ。心臓から出る太い血管がウで、肝臓、小腸、腎臓、ほかの部分へ枝分かれする。ほかの部分から心臓にもどる血管がエで、肝臓と腎臓から出る血管もつながる。小腸から肝臓へ上向きに向かう血管がオ。腎臓から出て、エにつながる血管がカ"+(hl?"。答えの記号は、灰色の面で示している":""),s)}

/* ---------- 血液の流れの図(厳選ポイント)：補充問題の模式図と同じ形(記号なし)。矢印は、赤＝動脈血、青＝静脈血 ---------- */
function brace(bx,y1,y2){var m=(y1+y2)/2;
 return '<path d="M'+bx+','+y1+' Q'+(bx+8)+','+y1+' '+(bx+8)+','+(y1+8)+' V'+(m-9)+' Q'+(bx+8)+','+m+' '+(bx+16)+','+m+' Q'+(bx+8)+','+m+' '+(bx+8)+','+(m+9)+' V'+(y2-8)+' Q'+(bx+8)+','+y2+' '+bx+','+y2+'" fill="none" stroke="'+MUTED+'" stroke-width="1.5"/>'}
function vl(x,y,pre,suf,c,an){return T(x,y,14,pre+'<tspan class="'+c+'">'+suf+'</tspan>',"b",an)}
function flow(){
 var s=ob(80,8,120,26,"肺")+ob(40,86,200,38,"心臓")+ob(110,150,60,20,"肝臓")+ob(110,198,60,20,"小腸")+ob(110,236,60,22,"腎臓")+ob(90,274,100,22,"ほかの部分");
 s+=arr(100,86,100,38,BLUE,2)+arr(180,38,180,82,RED,2)+
  line(220,124,220,285,RED,2)+arr(220,285,192,285,RED,2)+arr(220,160,172,160,RED,2)+arr(220,208,172,208,RED,2)+arr(220,247,172,247,RED,2)+
  arr(140,198,140,172,BLUE,2)+arr(110,160,62,160,BLUE,2)+arr(110,247,62,247,BLUE,2)+
  line(60,285,60,200,BLUE,2)+arr(90,285,62,285,BLUE,2)+arr(60,200,60,126,BLUE,2);
 s+=vl(92,67,"肺","動脈","m","end")+vl(188,67,"肺","静脈","v")+vl(228,142,"大","動脈","m")+vl(52,148,"大","静脈","v","end")+
  brace(278,36,88)+T(296,67,13,"肺循環","b")+brace(278,126,288)+T(296,212,13,"体循環","b");
 return svgY(0,304,"血液の流れの図。上に肺、その下に心臓、その下に肝臓、さらに下に小腸、腎臓、ほかの部分がある。心臓から肺へ向かう肺動脈は青、肺から心臓へ向かう肺静脈は赤。心臓から出る大動脈は赤で、肝臓、小腸、腎臓、ほかの部分へ枝分かれする。小腸から肝臓へ上向きに向かう血管、肝臓、腎臓、ほかの部分から出て、大静脈を通って心臓へもどる血管は青。肺を通る流れが肺循環、全身を通る流れが体循環。名前の中の動脈は赤、静脈は青で書いてある",s)}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HD='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hd(x,first){return '<h3 style="'+HD+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var M=function(t){return '<span class="m">'+t+'</span>'},V=function(t){return '<span class="v">'+t+'</span>'};
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function j(){return Array.prototype.slice.call(arguments).map(nw).join('')}
var IC1="data/blood-heart-redcell.png",IC2="data/blood-heart-platelet.png";
var IC3="data/blood-heart-liver.png",IC4="data/blood-heart-lung.png";
var GG="#5d6874";
function SV(b){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+b+'</svg>')}
var IC5=SV('<circle cx="32" cy="32" r="29" fill="'+GG+'"/><g fill="#fff"><circle cx="23" cy="26" r="7.5"/><circle cx="38" cy="25" r="7.5"/><circle cx="34" cy="41" r="7.5"/><circle cx="22" cy="40" r="5"/><circle cx="31" cy="33" r="5.5"/></g>'),
 IC6=SV('<path d="M14,9 H48 A6,6 0 0 1 48,21 H16 A6,6 0 0 0 16,33 H48 A6,6 0 0 1 48,45 H16 A6,6 0 0 0 16,57 H44" fill="none" stroke="'+GG+'" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>'),
 IC7=SV('<path d="M44,5 C56,5 61,17 61,29 C61,45 53,57 41,57 C32,57 28,50 31,44 C33,40 34,38 32,35 C29,31 27,26 29,19 C31,11 36,5 44,5 Z" fill="'+GG+'"/><path d="M5,20 C14,20 22,24 33,26" fill="none" stroke="#c2410c" stroke-width="4.5" stroke-linecap="round"/><path d="M5,38 C14,38 22,34 33,32" fill="none" stroke="#1f5fa8" stroke-width="4.5" stroke-linecap="round"/><path d="M38,53 C36,58 36,60 40,61" fill="none" stroke="'+GG+'" stroke-width="4.5" stroke-linecap="round"/>');
var GRD='display:grid;grid-template-columns:max-content 2rem 1fr;column-gap:.6rem;row-gap:.9rem;align-items:center;margin:.8rem 0';
function gr(a,c,u,w){
 return '<b style="white-space:nowrap">'+a+'</b>'+
  '<span style="display:flex;justify-content:center">'+(u?'<img src="'+u+'" alt="" aria-hidden="true" style="width:'+(w||'1.5rem')+';height:auto">':'')+'</span>'+
  '<span style="font-size:.88rem;line-height:1.6">'+c+'</span>'}
var TB='<div style="'+GRD+'">'+
 gr('赤血球','酸素を運ぶ<br><span style="white-space:nowrap">(ヘモグロビン</span><wbr><span style="white-space:nowrap">＝赤い色素)</span>',IC1)+gr('白血球','<span style="white-space:nowrap">菌やウイルスを</span><wbr><span style="white-space:nowrap">分解する</span>',IC5)+gr('血小板','<span style="white-space:nowrap">出血時に</span><wbr><span style="white-space:nowrap">血を固める</span>',IC2)+
 gr('血しょう','いろいろな物質を運ぶ<br><span style="white-space:nowrap">(栄養、</span><wbr><span style="white-space:nowrap">二酸化炭素、</span><wbr><span style="white-space:nowrap">不要物など)</span>',null)+'</div>';

var ORG='<div style="'+GRD+'">'+
 gr('肺','<span style="white-space:nowrap">酸素をとり入れ、</span><wbr><span style="white-space:nowrap">二酸化炭素を出す</span>',IC4,'1.9rem')+gr('小腸','<span style="white-space:nowrap">消化した</span><wbr><span style="white-space:nowrap">栄養分を吸収する</span>',IC6)+
 gr('肝臓','栄養分をたくわえる<br><span style="white-space:nowrap">アンモニアを、</span><wbr><span style="white-space:nowrap">害の少ない尿素に変える</span><br>胆汁をつくる',IC3,'1.9rem')+
 gr('腎臓','<span style="white-space:nowrap">血液から、</span><wbr><span style="white-space:nowrap">尿素などの不要物を</span><wbr><span style="white-space:nowrap">こし出して、</span><wbr><span style="white-space:nowrap">尿をつくる</span>',IC7)+'</div>';

var POINT=hd('血液',true)+
 TB+
 SM+'※ '+j('血しょうは、','液体の成分です。','その一部が血管から','しみ出ると、','<b>組織液</b>になります。')+'</p>'+
 hd('心臓')+
 '<p>'+j('心臓から出る血管を<b>動脈</b>、','心臓に入る血管を<b>静脈</b>といいます。',M('動脈血')+'は酸素が多い血液、',V('静脈血')+'は酸素が少ない血液です。')+'</p>'+heart("point")+
 SM+'※ '+j('図は、体の正面から見た心臓です。','そのため、','右心房と右心室は、','図の左側にあります。')+'<br>※ '+j('壁は、','右心室が厚く、','左心室が最も厚いです。')+'<br>※ '+j('肺動脈には静脈血、','肺静脈には動脈血が流れます。','動脈なのに静脈血、','静脈なのに動脈血です。')+'</p>'+
 hd('臓器のはたらき')+
 '<p>'+j('血液は、','全身をめぐる間に、','いろいろな臓器を通ります。')+'</p>'+ORG+
 hd('血液の流れ')+
 '<p>'+j('心臓から肺を通って','心臓にもどる流れを','<b>肺循環</b>、','心臓から全身を通って','心臓にもどる流れを','<b>体循環</b>といいます。')+'</p>'+flow()+
 SM+'※ '+j('矢印の赤は動脈血、','青は静脈血です。','名前の赤は動脈、','青は静脈です。')+'</p>';

var TIGHT='<style>.mx{font-size:.9rem}.mx th,.mx td{padding-left:.15rem;padding-right:.15rem}.mx th{font-size:.75rem}.mx button.dot{width:1.9rem}.mx td:first-child{padding-right:.4rem}</style>';
var QBODY=TIGHT+'<p>血液と心臓について、答えなさい。</p>';
var BL=["赤血球","白血球","血小板","血しょう"];
var ANS8={h1:"右心房",h2:"左心房",h3:"右心室",h4:"左心室",h5:"大静脈",h6:"肺動脈",h7:"肺静脈",h8:"大動脈"};
var CH=["肺動脈","右心室","大静脈","左心房","腎静脈","大動脈","右心房","肝静脈","肺静脈","左心室"];

var ANS='<div style="display:grid;grid-template-columns:2.4rem 1fr;margin:.7rem 0"><span>(1)</span><span>酸素を運ぶ：<b>赤血球</b><br>血を固める：<b>血小板</b><br>菌を分解：<b>白血球</b><br>栄養を運ぶ：<b>血しょう</b><br>液体成分：<b>血しょう</b></span></div>'+
 '<p>(2)</p>'+heart("ans");

var SBODY=TIGHT+'<p>'+j('図は、','血液が全身をめぐるようすを、','簡単に表した模式図です。','矢印は、','血液の流れる向きです。','ア〜カは、血管です。')+'</p>'+body(null);
var SHEAD=j('丸をタップして、','ア〜カから選びなさい。')+'<br>(1) '+j('食後、栄養分が最も多い','血液が流れる血管')+'<br>(2) '+j('尿素が最も少ない','血液が流れる血管')+'<br>(3) 静脈血が流れる動脈<br>(4) 動脈血が流れる静脈';
var AB=["ア","イ","ウ","エ","オ","カ"];
var SOL2=body("アイオカ")+
 '<p>(1) <b>オ</b>：'+j('小腸で吸収された、','ブドウ糖やアミノ酸が、','肝臓へ向かう血管に入る。')+'</p>'+
 SM+'※ '+j('肝臓には、','大動脈からも','血管が来ています。','栄養分が多いのは、','小腸から来る血管(オ)です。')+'</p>'+
 '<p>(2) <b>カ</b>：'+j('不要な尿素は、','腎臓でこし出されて、','尿になる。','腎臓から出る血管で、最も少ない。')+'</p>'+
 '<p>(3) <b>ア</b>：'+j('肺動脈。','動脈で、','静脈血が流れるのは、肺動脈だけ。')+'</p>'+
 '<p>(4) <b>イ</b>：'+j('肺静脈。','静脈で、','動脈血が流れるのは、肺静脈だけ。')+'</p>';

window.UNIT={
no:"2-14",title:"血液と心臓",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {head:'(1) '+j('あてはまる成分を、','丸をタップして選びなさい。'),label:"酸素を運ぶ",type:"choice",choices:BL,accept:["赤血球"]},
  {label:"血を固める",type:"choice",choices:BL,accept:["血小板"]},
  {label:"菌を分解",type:"choice",choices:BL,accept:["白血球"]},
  {label:"栄養を運ぶ",type:"choice",choices:BL,accept:["血しょう"]},
  {label:"液体成分",type:"choice",choices:BL,accept:["血しょう"]},
  {head:'(2) '+j('心臓の図の空欄に','入る名前を、','下の語群から選びなさい。'),type:"tree",svg:heart("blank"),answers:ANS8,choices:CH}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {head:SHEAD,label:"(1)",type:"choice",choices:AB,accept:["オ"]},
  {label:"(2)",type:"choice",choices:AB,accept:["カ"]},
  {label:"(3)",type:"choice",choices:AB,accept:["ア"]},
  {label:"(4)",type:"choice",choices:AB,accept:["イ"]}
 ],
 solution:SOL2}
]};
})();
