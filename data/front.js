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

/* ---------- 断面図：左右は同じ。kind＝c(寒冷前線)かw(温暖前線)。前線は、どちらも右へ進む。
   mode＝bl(問題：空欄・色なし)、an(解答：答え入り)。num＝図の番号(問題・解答) ---------- */
function fig(kind,mode,num){
 var c=kind==="c",bl=mode==="bl",
  kc=c?BLUE:RED,kcl=c?"v":"m",id=num===1?"a":"b",s='',x,i,
  NM=c?"寒冷前線":"温暖前線",CL=c?"積乱雲":"乱層雲",RN=c?"激しい雨":"おだやかな雨",
  CC=c?[240,88]:[190,84],RC=c?[294,152,66]:[60,118,96],WC=c?[80,58]:[54,58],KC=c?[80,110]:[278,140];
 function lab(sfx,p,w,txt,cls){return bl?box(id+sfx,p[0],p[1],w,24,p.fs||14):TN(p[0],p[1]+5,p.fs||14,txt,cls,"middle")}
 var W15=[WC[0],WC[1]];W15.fs=15;var K15=[KC[0],KC[1]];K15.fs=15;
 /* 空気：暖気(うえ)、寒気(くさび) */
 s+='<rect x="10" y="34" width="320" height="138" fill="'+(bl?"#fff":TINT)+'" stroke="none"/>'+
  '<polygon points="'+(c?"10,172 236,172 150,84 10,84":"70,172 330,172 330,96")+'" fill="'+(bl?FILL:SEA)+'" stroke="none"/>'+
  '<rect x="10" y="34" width="320" height="138" fill="none" stroke="'+BOX+'" stroke-width="1.2"/>'+
  (c?L(150,84,10,84,GRAY,1.2)+L(236,172,150,84,bl?INK:kc,3):L(70,172,330,96,bl?INK:kc,3))+
  L(10,172,330,172,INK,3);
 /* 題 */
 s+=T(10,18,16,"図"+num,"g b");
 s+=bl?box(id+"1",82,13,76,24,15):T(44,18,16,NM,kcl+" b");
 /* 雲と雨 */
 if(c)s+='<rect x="208" y="46" width="64" height="84" rx="18" fill="#fff" stroke="'+GRAY+'" stroke-width="1.5"/>';
 else s+='<rect x="100" y="70" width="180" height="28" rx="14" fill="#fff" stroke="'+GRAY+'" stroke-width="1.5"/>'+
  '<rect x="228" y="40" width="98" height="12" rx="6" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(222,51,12,"空高くの雲","g","end");
 if(c)for(i=0;i<4;i++){x=222+12*i;s+=L(x,138,x-5,168,GRAY,1.5)}
 else for(i=0;i<7;i++){x=118+20*i;s+=L(x,102,x-6,168,GRAY,1.5)}
 s+=lab("4",CC,c?58:64,CL,"b")+lab("5",RC,RC[2],RN,"b");
 /* 暖気・寒気 */
 s+=lab("2",W15,48,"暖気","m b")+lab("3",K15,48,"寒気","v b");
 /* 進む向き */
 s+=TN(14,150,12,"進む向き","g")+arr(14,160,64,160,MUTED,1.5);
 var al=bl?"図"+num+"の断面図。地面の上に、くさび形の部分と、その上の部分があり、2つの境目が前線。右向きの矢印がある。雲と雨の絵がある。前線の名前、暖気、寒気、雲の名前、雨のようすが空欄。":
  NM+"の断面図。"+
  (c?"左に寒気のかたまりがあり、先のとがった前の面が、暖気の下にもぐりこむ。暖気は、上に押し上げられる。":"左から暖気が、右の寒気の上へ、ゆるやかにはい上がる。")+
  "前線は右へ進む。"+(c?"前線の先に、背の高い雲があり、せまい範囲に雨が降る。":"寒気の上に、横に広い雲があり、広い範囲に雨が降る。右上の高い空にも、雲が広がる。")+
  "前線は"+NM+"、雲は"+CL+"、雨は"+RN+"。";
 return svg(178,al,s)}

/* ---------- 厳選ポイントの主図：寒冷前線(左)と温暖前線(右)を1枚に。前線は右へ進む ---------- */
function umb(cx,t){return '<path d="M'+(cx-13)+','+(t+13)+' A13,13 0 0 1 '+(cx+13)+','+(t+13)+' Z" fill="'+MUTED+'"/>'+
 '<path d="M'+cx+','+(t+13)+' V'+(t+23)+' A3,3 0 0 1 '+(cx-6)+','+(t+23)+'" fill="none" stroke="'+MUTED+'" stroke-width="2" stroke-linecap="round"/>'}
function man(cx,t){return '<circle cx="'+cx+'" cy="'+(t+4)+'" r="4" fill="'+MUTED+'"/>'+
 '<path d="M'+(cx-8)+','+(t+4)+' L'+cx+','+(t+12)+' L'+(cx+8)+','+(t+4)+' M'+cx+','+(t+9)+' V'+(t+22)+' M'+(cx-5)+','+(t+31)+' L'+cx+','+(t+22)+' L'+(cx+5)+','+(t+31)+'" fill="none" stroke="'+MUTED+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'}
function figMain(){
 var s='',i,x;
 /* 題：前線の名前と記号(縦の線の右側に付く)と、進む向きの矢印 */
 s+=T(10,20,16,"寒冷前線","v b")+L(84,3,84,31,BLUE,2);
 [9,25].forEach(function(y){s+='<polygon points="84,'+(y-5)+' 84,'+(y+5)+' 93,'+y+'" fill="'+BLUE+'"/>'});
 s+=arr(106,17,136,17,MUTED,1.5);
 s+=T(176,20,16,"温暖前線","m b")+L(250,3,250,31,RED,2);
 [9,25].forEach(function(y){s+='<path d="M250,'+(y-5)+' A5,5 0 0 1 250,'+(y+5)+' Z" fill="'+RED+'"/>'});
 s+=arr(272,17,302,17,MUTED,1.5);
 /* 空気：暖気(うえ)、寒気(左のくさびと、右のくさび) */
 s+='<rect x="10" y="34" width="320" height="136" fill="'+TINT+'" stroke="none"/>'+
  '<polygon points="10,170 114,170 70,92 10,92" fill="'+SEA+'" stroke="none"/>'+
  '<polygon points="200,170 330,170 330,116" fill="'+SEA+'" stroke="none"/>'+
  '<rect x="10" y="34" width="320" height="136" fill="none" stroke="'+BOX+'" stroke-width="1.2"/>'+
  L(10,92,70,92,GRAY,1.2)+L(70,92,114,170,BLUE,3)+L(200,170,330,116,RED,3)+L(10,170,330,170,INK,3)+
  '<circle cx="114" cy="170" r="4.5" fill="'+BLUE+'"/><circle cx="200" cy="170" r="4.5" fill="'+RED+'"/>';
 /* 雲と雨 */
 s+='<rect x="82" y="44" width="52" height="78" rx="18" fill="#fff" stroke="'+GRAY+'" stroke-width="1.5"/>'+L(70,92,114,170,BLUE,3)+
  '<rect x="212" y="70" width="80" height="26" rx="13" fill="#fff" stroke="'+GRAY+'" stroke-width="1.5"/>'+
  '<rect x="262" y="38" width="64" height="12" rx="6" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(256,49,12,"空高くの雲","g","end");
 /* 寒冷前線の雨：前線より寒気側(通過直後)の、せまい範囲 */
 for(i=0;i<4;i++){x=78+8*i;s+=L(x,n(92+(x-70)/.5641+4),x,166,GRAY,1.5)}
 for(i=0;i<6;i++)s+=L(224+12*i,100,218+12*i,166,GRAY,1.5);
 s+=TN(108,88,13,"積乱雲","b","middle")+TN(252,88,13,"乱層雲","b","middle")+
  TN(40,62,15,"暖気","m b","middle")+TN(40,80,12,"(軽い)","g","middle")+
  TN(40,112,15,"寒気","v b","middle")+TN(40,128,12,"(重い)","g","middle")+
  TN(300,150,15,"寒気","v b","middle")+TN(300,165,12,"(重い)","g","middle")+
  TN(14,150,12,"進む向き","g")+arr(14,162,64,162,MUTED,1.5);
 /* 地面の下：傘＝雨、人＝その場所の気温と風 */
 s+=umb(74,178)+man(184,176)+umb(244,178)+man(312,176)+
  TN(74,226,13,"激しい雨","b","middle")+TN(74,243,12,"(せまい範囲・短時間)","g","middle")+TN(74,259,12,"気温が急に下がる",null,"middle")+TN(74,275,12,"北寄りの風",null,"middle")+
  TN(184,226,12,"南寄りの風",null,"middle")+TN(184,242,12,"気温が上がる",null,"middle")+
  TN(336,226,12,"雲が空高くにある",null,"end")+
  TN(244,266,13,"おだやかな雨","b","middle")+TN(244,283,12,"(広い範囲・長時間)","g","middle");
 return svg(290,"寒冷前線と温暖前線を1枚にした断面図。前線は、どちらも右へ進む。上の題は、寒冷前線(青)と温暖前線(赤)の名前、前線の記号(縦の線の右側に付き、進む向き側)、右向きの矢印。左に寒気(重い)のくさびがあり、先のとがった前の面が暖気(軽い)の下にもぐりこむ。前線の先に積乱雲があり、その下で、せまい範囲に短時間、激しい雨が降る。前線のあとは、気温が急に下がり、北寄りの風。2つの前線の間は、暖気におおわれ、南寄りの風で、気温が上がる。右に、暖気が寒気の上へはい上がる温暖前線があり、乱層雲の下で、広い範囲に長時間、おだやかな雨が降る。さらに右の寒気の上には、空高くに雲がある",s)}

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
