(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",GRAY="#8a949f",BOX="#b4bbc3",MUTED="#5d6874",FILL="#eceff2",SEA="#e3edf8",TINT="#f7d8c8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'" style="stroke:none"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function L(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'" stroke-linecap="round"/>'}
function head(x1,y1,x2,y2,k,w){var a=Math.atan2(y2-y1,x2-x1);w=w||1.5;
 function p(t){return n(x2-7*Math.cos(a+t))+','+n(y2-7*Math.sin(a+t))}
 return '<path d="M'+p(.5)+' L'+n(x2)+','+n(y2)+' L'+p(-.5)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function arr(x1,y1,x2,y2,k,w){return L(x1,y1,x2,y2,k,w||1.5)+head(x1,y1,x2,y2,k,w||1.5)}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 空欄(点線の枠) */
function box(id,cx,cy,w,h,fs){
 return '<g class="bl" data-b="'+id+'"><rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+n(cy+fs*.36)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx+w/2-2)+'" y="'+n(cy-h/2+10)+'" font-size="12" text-anchor="end"></text></g>'}

/* ---------- 雲(アイコン)・矢印・曲線の部品 ---------- */
var IC_CLOUD="data:image/png;base64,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";
function cl(cx,cy,w){var h=w*.715;
 return '<image href="'+IC_CLOUD+'" x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+n(h)+'"/>'}
/* 太い矢印(中があいた形)。tube＝線、hh＝矢じり(先はE＋18u、uは進む向きの単位ベクトル) */
function tube(d,col,fl){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="8"/><path d="'+d+'" fill="none" stroke="'+fl+'" stroke-width="4.5"/>'}
function hh(ex,ey,ux,uy,col,fl){var nx=-uy,ny=ux;
 return '<path d="M'+n(ex+10*nx)+','+n(ey+10*ny)+' L'+n(ex+18*ux)+','+n(ey+18*uy)+' L'+n(ex-10*nx)+','+n(ey-10*ny)+'" fill="'+fl+'" stroke="'+col+'" stroke-width="2" stroke-linejoin="round"/>'}
/* 暖気が跳ね上げられる矢印(寒冷前線)：(sx,sy)から、曲がって真上へ。x＝上る位置、yt＝矢じりのつけ根 */
function upArrow(sx,sy,x,yt,col,fl){return tube('M'+sx+','+sy+' C'+(sx-8)+','+sy+' '+x+','+(sy-12)+' '+x+','+(sy-32)+' L'+x+','+yt,col,fl)+hh(x,yt,0,-1,col,fl)}
/* 暖気が寒気の上を這い上がる矢印(温暖前線)：(sx,sy)から(ex,ey)へまっすぐ */
function slopeArrow(sx,sy,ex,ey,col,fl){var dx=ex-sx,dy=ey-sy,l=Math.sqrt(dx*dx+dy*dy);
 return tube('M'+sx+','+sy+' L'+ex+','+ey,col,fl)+hh(ex,ey,dx/l,dy/l,col,fl)}
/* 名前の線：先に点 */
function ld(x1,y1,x2,y2){return L(x1,y1,x2,y2,INK,1)+'<circle cx="'+n(x2)+'" cy="'+n(y2)+'" r="2.5" fill="'+INK+'"/>'}
/* 寒冷前線の前線面(曲線)：左は水平、足もとへ近づくほど急。P＝3次ベジェの4点 */
function bzP(P,t){var u=1-t;return [u*u*u*P[0][0]+3*u*u*t*P[1][0]+3*u*t*t*P[2][0]+t*t*t*P[3][0],u*u*u*P[0][1]+3*u*u*t*P[1][1]+3*u*t*t*P[2][1]+t*t*t*P[3][1]]}
function bzD(P){return 'M'+P[0][0]+','+P[0][1]+' C'+P[1][0]+','+P[1][1]+' '+P[2][0]+','+P[2][1]+' '+P[3][0]+','+P[3][1]}
/* 乱層雲の下の雨：x(7本)ごとに、その上の雲のうち、下端がいちばん低い雲の下端から、地面まで(雲は手前に描くので、上端は隠れる) */
function rainWarm(xs,NIM,gy){var o='';xs.forEach(function(x){var top=0;
 NIM.forEach(function(q){if(Math.abs(x-q[0])<=q[2]*.36)top=Math.max(top,q[1]+q[2]*.715/2)});
 if(top)o+=L(x,n(top-12),x,gy,GRAY,1.5)});return o}

/* ---------- 断面図：左右は同じ。kind＝c(寒冷前線)かw(温暖前線)。前線は、どちらも右へ進む。
   mode＝bl(問題：空欄・色なし)、an(解答：答え入り)。num＝図の番号 ---------- */
var YB=136,PC=[[10,84],[150,84],[236,112],[236,172]];
function fig(kind,mode,num){
 var c=kind==="c",bl=mode==="bl",kc=c?BLUE:RED,kcl=c?"v":"m",id=num===1?"a":"b",s='',i,x,
  NM=c?"寒冷前線":"温暖前線",CL=c?"積乱雲":"乱層雲",RN=c?"激しい雨":"おだやかな雨",
  FL=bl?"#fff":TINT,AC=bl?MUTED:RED,
  CUM=[[215,YB-20,56],[218,YB-39,52],[213,YB-56,46],[217,YB-70,42]],
  NIM=[[140,YB-20,56],[166,YB-28,56],[192,YB-36,56],[218,YB-44,56]];
 function lab(sfx,cx,cy,w,txt,cls,fs){fs=fs||14;return bl?box(id+sfx,cx,cy,w,24,fs):TN(cx,cy+5,fs,txt,cls,"middle")}
 /* 空気：暖気(うえ)、寒気(くさび)。前線＝寒冷は曲線、温暖は直線 */
 s+='<rect x="10" y="34" width="320" height="138" fill="'+(bl?"#fff":TINT)+'" stroke="none"/>'+
  (c?'<path d="M10,172 H236 C236,112 150,84 10,84 Z" fill="'+(bl?FILL:SEA)+'" stroke="none"/>':
   '<polygon points="90,172 330,172 330,102" fill="'+(bl?FILL:SEA)+'" stroke="none"/>')+
  '<rect x="10" y="34" width="320" height="138" fill="none" stroke="'+BOX+'" stroke-width="1.2"/>';
 if(!c)s+=L(90,172,330,102,bl?INK:kc,3);
 s+=L(10,172,330,172,INK,3);
 /* 雨：雲の下端から地面まで。寒冷前線は、前線より寒気側のせまい範囲に6本。温暖前線は、広い範囲に7本 */
 if(c)for(i=0;i<6;i++){x=190+5.5*i;s+=L(x,YB-12,x,168,GRAY,1.5)}
 else{var xs=[];for(i=0;i<7;i++)xs.push(128+18*i);s+=rainWarm(xs,NIM,168)}
 /* 雲：上の雲(奥)から、下の雲(手前)の順に描く */
 if(c){CUM.slice().reverse().forEach(function(q){s+=cl(q[0],q[1],q[2])});
  s+='<path d="'+bzD(PC)+'" fill="none" stroke="'+(bl?INK:kc)+'" stroke-width="3" stroke-linecap="round"/>'}
 else for(i=NIM.length-1;i>=0;i--)s+=cl(NIM[i][0],NIM[i][1],NIM[i][2]);
 /* 暖気の矢印 */
 s+=c?upArrow(258,168,240,76,AC,FL):slopeArrow(98,160.3,186.4,135.6,AC,FL);
 /* 題 */
 s+=T(10,18,16,"図"+num,"g b");
 s+=bl?box(id+"1",82,13,76,24,15):T(44,18,16,NM,kcl+" b");
 /* 名前 */
 if(c)s+=lab("2",66,58,48,"暖気","m b",15)+lab("3",66,126,48,"寒気","v b",15)+lab("4",146,70,58,CL,"b")+ld(175,72,195,76)+lab("5",130,152,66,RN,"b");
 else s+=lab("2",60,58,48,"暖気","m b",15)+lab("3",296,150,48,"寒気","v b",15)+lab("4",186,56,64,CL,"b")+ld(200,68,208,80)+lab("5",58,118,92,RN,"b");
 /* 進む向き */
 s+=TN(14,150,12,"進む向き","g")+arr(14,162,64,162,MUTED,1.5);
 var al=bl?"図"+num+"の断面図。地面の上に、空気の境目(前線)があり、雲のイラストと、雨の線、太い矢印がある。右へ進む矢印がある。前線の名前、暖気、寒気、雲の名前、雨のようすが空欄。":
  NM+"の断面図。前線は右へ進む。"+
  (c?"寒冷前線の前線面は曲線で、左は水平、足もとに近づくほど急に下がる。曲線の左下が寒気、その上が暖気。暖気は、前線にそって上に跳ね上げられる(赤い矢印)。前線の上に、積乱雲が縦に積み上がる。雲の下端から、前線より寒気側のせまい範囲に雨が降る。":
   "左から暖気が、右の寒気の上へ這い上がる(赤い矢印)。前線面にそって、乱層雲が右上に重なる。雲の下端から、広い範囲に雨が降る。")+
  "前線は"+NM+"、雲は"+CL+"、雨は"+RN+"。";
 return svg(178,al,s)}

/* ---------- 厳選ポイントの主図：寒冷前線(左)と温暖前線(右)を1枚に。前線は右へ進む ---------- */
function figMain(){
 var s='',i,x,YM=140,
  /* 積乱雲：上へ重ねる。乱層雲：前線面に沿って右上へ重ねる。下端(YM)はそろえる */
  CUM=[[100,63,34],[103,76,38],[98,90,42],[104,105,46],[100,YM-17.9,50]],
  NIM=[[236,YM-20,56],[260,YM-32,56],[284,YM-44,56]],
  PM=[[10,92],[72,92],[114,118],[114,170]];
 /* 題：前線の名前と記号(縦の線の右側に付く)と、進む向きの矢印 */
 s+=T(10,20,16,"寒冷前線","v b")+L(84,3,84,31,BLUE,2);
 [9,25].forEach(function(y){s+='<polygon points="84,'+(y-5)+' 84,'+(y+5)+' 93,'+y+'" fill="'+BLUE+'"/>'});
 s+=arr(106,17,136,17,MUTED,1.5);
 s+=T(176,20,16,"温暖前線","m b")+L(250,3,250,31,RED,2);
 [9,25].forEach(function(y){s+='<path d="M250,'+(y-5)+' A5,5 0 0 1 250,'+(y+5)+' Z" fill="'+RED+'"/>'});
 s+=arr(272,17,302,17,MUTED,1.5);
 /* 空気：暖気(うえ)、寒気(左のくさびと、右のくさび) */
 s+='<rect x="10" y="34" width="320" height="136" fill="'+TINT+'" stroke="none"/>'+
  '<path d="M10,170 H114 C114,118 72,92 10,92 Z" fill="'+SEA+'" stroke="none"/>'+
  '<polygon points="200,170 330,170 330,116" fill="'+SEA+'" stroke="none"/>'+
  '<rect x="10" y="34" width="320" height="136" fill="none" stroke="'+BOX+'" stroke-width="1.2"/>'+
  L(200,170,330,116,RED,3)+L(10,170,330,170,INK,3);
 /* 雨：雲の下端から地面まで。寒冷前線は、前線より寒気側のせまい範囲に6本。温暖前線は、広い範囲に7本 */
 for(i=0;i<6;i++){x=76+5.5*i;s+=L(x,YM-12,x,166,GRAY,1.5)}
 var xs=[];for(i=0;i<7;i++)xs.push(224+11*i);s+=rainWarm(xs,NIM,166);
 /* 雲は、上の雲(奥)から先に描き、下の雲を手前にする */
 CUM.forEach(function(q){s+=cl(q[0],q[1],q[2])});
 s+='<path d="'+bzD(PM)+'" fill="none" stroke="'+BLUE+'" stroke-width="3" stroke-linecap="round"/>';
 for(i=NIM.length-1;i>=0;i--)s+=cl(NIM[i][0],NIM[i][1],NIM[i][2]);
 /* 暖気の矢印：寒冷前線では跳ね上げられ、温暖前線では寒気の上を這い上がる */
 s+=upArrow(138,164,118,74,RED,TINT)+slopeArrow(190,161,258,133,RED,TINT)+
  '<circle cx="114" cy="170" r="4.5" fill="'+BLUE+'"/><circle cx="200" cy="170" r="4.5" fill="'+RED+'"/>';
 s+=TN(140,103,13,"積乱雲","b","start")+ld(138,99,124,99)+TN(222,86,13,"乱層雲","b","middle")+ld(226,91,232,105)+
  TN(168,147,15,"暖気","m b","middle")+TN(168,163,12,"(軽い)","g","middle")+
  TN(40,112,15,"寒気","v b","middle")+TN(40,128,12,"(重い)","g","middle")+
  TN(312,150,15,"寒気","v b","middle")+TN(312,165,12,"(重い)","g","middle")+
  TN(14,150,12,"進む向き","g")+arr(14,162,64,162,MUTED,1.5);
 /* 地面の下：その場所の天気(左から、寒冷前線のあと、2つの前線の間、温暖前線の前) */
 s+=TN(62,192,13,"激しい雨","b","middle")+TN(62,209,12,"(せまい範囲・短時間)","g","middle")+TN(62,225,12,"気温が急に下がる",null,"middle")+TN(62,241,12,"北寄りの風",null,"middle")+
  TN(176,192,12,"南寄りの風",null,"middle")+TN(176,208,12,"気温が上がる",null,"middle")+
  TN(276,192,13,"おだやかな雨","b","middle")+TN(276,209,12,"(広い範囲・長時間)","g","middle");
 return svg(250,"寒冷前線と温暖前線を1枚にした断面図。前線は、どちらも右へ進む。上の題は、寒冷前線(青)と温暖前線(赤)の名前、前線の記号(縦の線の右側に付き、進む向き側)、右向きの矢印。寒冷前線の前線面は曲線で、左は水平、足もとに近づくほど急に下がる。曲線の左下が寒気(重い)、その上が暖気。暖気は、前線にそって上に跳ね上げられる(赤い太い矢印)。前線の上に、積乱雲が縦に積み上がり、雲の下端から、前線より寒気側のせまい範囲に、激しい雨が降る。2つの前線の間は、地面の近くに暖気(軽い)があり、赤い矢印は、温暖前線で暖気が寒気の上を這い上がる向き。温暖前線では、乱層雲が前線面にそって右上に重なり、雲の下端から、広い範囲に、おだやかな雨が降る。図の下に、左から、寒冷前線のあとは、激しい雨(せまい範囲・短時間)、気温が急に下がる、北寄りの風。2つの前線の間は、南寄りの風で、気温が上がる。温暖前線の前は、おだやかな雨(広い範囲・長時間)",s)}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function j(){return Array.prototype.slice.call(arguments).map(nw).join('')}
var M=function(t){return '<b class="m">'+t+'</b>'},V=function(t){return '<b class="v">'+t+'</b>'};

var POINT=hdg('前線',true)+
 '<p>'+j(V('寒気')+'(重い)と、',M('暖気')+'(軽い)の','境目を、','<b>前線</b>といいます。')+'</p>'+
 hdg('寒冷前線と温暖前線')+
 figMain()+
 '<p>'+j(V('寒冷前線')+'：','寒気が暖気を','押し上げて進みます。')+'<br>'+j(M('温暖前線')+'：','暖気が寒気の上に','はい上がって進みます。')+'</p>'+
 SM+'※ '+j('風の名前は、','吹いてくる方向で','つけます。')+'</p>';

var QBODY='<p>'+j('図は、','2つの前線の','断面図です。','空欄に入る名前を、','語群から選びなさい。')+'</p>'+
 '<p class="note" style="font-size:.8rem;margin:.2rem 0">語群は、何度でも選べます。</p>';
var ANSQ={a1:"温暖前線",a2:"暖気",a3:"寒気",a4:"乱層雲",a5:"おだやかな雨",b1:"寒冷前線",b2:"暖気",b3:"寒気",b4:"積乱雲",b5:"激しい雨"};
/* 語群：並びをバラバラにする */
var CH=["積乱雲","寒気","おだやかな雨","温暖前線","暖気","激しい雨","寒冷前線","乱層雲"];

var ANS=fig("w","an",1)+
 '<p>'+j('図1：',M('暖気')+'がはい上がる→'+M('温暖前線'))+'</p>'+
 fig("c","an",2)+
 '<p>'+j('図2：',V('寒気')+'が押し上げる→'+V('寒冷前線'))+'</p>';

var SBODY='<style>.pick button.choice{white-space:nowrap}</style>'+
 '<p>'+j('ある前線の','まわりで起きた、','天気の変化です。','その前線を、選びなさい。')+'</p>';
var SOL='<p>(1) '+j('気温が急に下がる→'+V('寒冷前線'))+'<br>'+
 '(2) '+j('風が南寄りになる→'+M('温暖前線'))+'<br>'+
 '(3) '+j('広い範囲に、','長時間の','おだやかな雨→'+M('温暖前線'))+'<br>'+
 '(4) '+j('せまい範囲に、','短時間の','激しい雨→'+V('寒冷前線'))+'</p>';

window.UNIT={
no:"2-22",title:"前線",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[{type:"tree",svg:fig("w","bl",1)+fig("c","bl",2),answers:ANSQ,choices:CH,reuse:true}]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",text:"通過後、気温が急に下がった。",type:"pick",choices:["寒冷前線","温暖前線"],accept:["寒冷前線"]},
  {label:"(2)",text:"通過後、風が南寄りに変わった。",type:"pick",choices:["寒冷前線","温暖前線"],accept:["温暖前線"]},
  {label:"(3)",text:j("広い範囲に、","長時間の","おだやかな雨が","降った。"),type:"pick",choices:["寒冷前線","温暖前線"],accept:["温暖前線"]},
  {label:"(4)",text:j("せまい範囲に、","短時間の","激しい雨が","降った。"),type:"pick",choices:["寒冷前線","温暖前線"],accept:["寒冷前線"]}
 ],
 solution:SOL}
]};
})();
