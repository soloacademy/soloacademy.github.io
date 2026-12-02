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
   mode＝pt(厳選ポイント：答え・記号つき)、bl(問題：空欄・色なし)、an(解答：答え入り)。num＝図の番号(問題・解答) ---------- */
function fig(kind,mode,num){
 var c=kind==="c",bl=mode==="bl",pt=mode==="pt",an=mode==="an",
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
 if(pt){
  s+=T(10,18,16,NM,kcl+" b")+L(92,14,190,14,kc,2);
  for(i=0;i<4;i++){x=104+24*i;
   s+=c?'<polygon points="'+(x-6)+',14 '+(x+6)+',14 '+x+',4" fill="'+kc+'"/>':
    '<path d="M'+(x-6)+',14 A6,6 0 0 1 '+(x+6)+',14 Z" fill="'+kc+'"/>'}
 }else{
  s+=T(10,18,16,"図"+num,"g b");
  s+=bl?box(id+"1",82,13,76,24,15):T(44,18,16,NM,kcl+" b")}
 /* 雲と雨 */
 if(c)s+='<rect x="208" y="46" width="64" height="84" rx="18" fill="#fff" stroke="'+GRAY+'" stroke-width="1.5"/>';
 else s+='<rect x="100" y="70" width="180" height="28" rx="14" fill="#fff" stroke="'+GRAY+'" stroke-width="1.5"/>'+
  '<rect x="228" y="40" width="98" height="12" rx="6" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(222,51,12,"空高くの雲","g","end");
 if(c)for(i=0;i<4;i++){x=222+12*i;s+=L(x,138,x-5,168,GRAY,1.5)}
 else for(i=0;i<7;i++){x=118+20*i;s+=L(x,102,x-6,168,GRAY,1.5)}
 s+=lab("4",CC,c?58:64,CL,"b")+lab("5",RC,RC[2],RN,"b");
 /* 暖気・寒気 */
 s+=lab("2",W15,48,"暖気","m b")+lab("3",K15,48,"寒気","v b");
 if(pt)s+=TN(WC[0],WC[1]+19,12,"(軽い)","g","middle")+TN(KC[0],KC[1]+19,12,"(重い)","g","middle");
 /* 進む向き */
 s+=TN(14,150,12,"進む向き","g")+arr(14,160,64,160,MUTED,1.5);
 var al=(bl?"図"+num+"の断面図。":NM+"の断面図。")+
  (c?"左に寒気のかたまりがあり、先のとがった前の面が、暖気の下にもぐりこむ。暖気は、上に押し上げられる。":"左から暖気が、右の寒気の上へ、ゆるやかにはい上がる。")+
  "前線は右へ進む。"+(c?"前線の先に、背の高い雲があり、せまい範囲に雨が降る。":"寒気の上に、横に広い雲があり、広い範囲に雨が降る。右上の高い空にも、雲が広がる。")+
  (bl?"前線の名前、暖気、寒気、雲の名前、雨のようすが空欄。":"前線は"+NM+"、雲は"+CL+"、雨は"+RN+"。"+(pt?"題の横に、天気図の記号がある。":""));
 return svg(178,al,s)}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function j(){return Array.prototype.slice.call(arguments).map(nw).join(' ')}
var M=function(t){return '<b class="m">'+t+'</b>'},V=function(t){return '<b class="v">'+t+'</b>'};

var POINT=hdg('前線',true)+
 '<p>'+j(V('寒気')+'(重い)と、',M('暖気')+'(軽い)の','境目を、','<b>前線</b>といいます。')+'</p>'+
 hdg('寒冷前線と温暖前線')+
 fig("c","pt",0)+
 '<p>'+j(V('寒冷前線')+'：','寒気が暖気を','押し上げて進みます。')+'<br>'+j('通過後は、','気温が急に下がり、','北寄りの風に','なります。')+'</p>'+
 fig("w","pt",0)+
 '<p>'+j(M('温暖前線')+'：','暖気が寒気の上に','はい上がって進みます。')+'<br>'+j('通過後は、','気温が上がり、','南寄りの風に','なります。')+'</p>'+
 SM+'※ '+j('記号の三角や半円は、','前線が進む向き側に','付きます。')+'</p>'+
 SM+'※ '+j('風の名前は、','吹いてくる方向で','つけます。','(南寄りの風は、','南から吹く風)')+'</p>';

var QBODY='<p>'+j('図は、','2つの前線の','断面図です。','空欄に入る名前を、','語群から','選びなさい。')+'</p>'+
 '<p class="note" style="font-size:.8rem;margin:.2rem 0">語群は、何度でも選べます。</p>';
var ANSQ={a1:"温暖前線",a2:"暖気",a3:"寒気",a4:"乱層雲",a5:"おだやかな雨",b1:"寒冷前線",b2:"暖気",b3:"寒気",b4:"積乱雲",b5:"激しい雨"};
/* 語群：並びをバラバラにする */
var CH=["積乱雲","寒気","おだやかな雨","温暖前線","暖気","激しい雨","寒冷前線","乱層雲"];

var ANS=fig("w","an",1)+
 '<p>'+j('図1：',M('暖気')+'が',V('寒気')+'の上にはい上がり、','広い範囲に雨を降らせるので、','<b>温暖前線</b>です。')+'</p>'+
 fig("c","an",2)+
 '<p>'+j('図2：',V('寒気')+'が',M('暖気')+'を押し上げ、','せまい範囲に雨を降らせるので、','<b>寒冷前線</b>です。')+'</p>';

var SBODY='<style>.pick button.choice{white-space:nowrap}</style>'+
 '<p>'+j('ある前線の','まわりで起きた、','天気の変化です。','その前線を、','選びなさい。')+'</p>';
var SOL='<p>(1) '+j('気温が急に下がる','→',V('寒冷前線'))+'<br>'+
 '(2) '+j('風が南寄りになる','→',M('温暖前線'))+'<br>'+
 '(3) '+j('広い範囲に、','長時間の','おだやかな雨','→',M('温暖前線'))+'<br>'+
 '(4) '+j('せまい範囲に、','短時間の','激しい雨','→',V('寒冷前線'))+'</p>';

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
