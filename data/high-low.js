(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",GRAY="#8a949f",BOX="#b4bbc3",FILL="#eceff2",SEA="#e3edf8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'" style="stroke:none"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function L(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
/* 矢じり：先は(x2,y2)。頭は「く」の字 */
function head(x1,y1,x2,y2,k,w){var a=Math.atan2(y2-y1,x2-x1);w=w||1.5;
 function p(t){return n(x2-7*Math.cos(a+t))+','+n(y2-7*Math.sin(a+t))}
 return '<path d="M'+p(.5)+' L'+n(x2)+','+n(y2)+' L'+p(-.5)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function arr(x1,y1,x2,y2,k,w){return L(x1,y1,x2,y2,k,w||1.5)+head(x1,y1,x2,y2,k,w||1.5)}
/* 曲がる矢印：(x0,y0)から、角(cx,cy)を通って、(x2,y2)へ。矢じりは(x2,y2) */
function carr(x0,y0,cx,cy,x2,y2,k,w){w=w||1.5;return '<path d="M'+n(x0)+','+n(y0)+' Q'+n(cx)+','+n(cy)+' '+n(x2)+','+n(y2)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round"/>'+head(cx,cy,x2,y2,k,w)}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* うず巻き状の矢印：半径r1→r2、角度a1→a2(度。画面で、角度が増えると時計回り) */
function spi(cx,cy,r1,r2,a1,a2,k){
 var P=[],i,t,r,a,d,j;
 for(i=0;i<=8;i++){t=i/8;r=r1+(r2-r1)*t;a=(a1+(a2-a1)*t)*Math.PI/180;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}
 d='M'+n(P[0][0])+','+n(P[0][1]);
 for(j=1;j<P.length;j++)d+=' L'+n(P[j][0])+','+n(P[j][1]);
 return '<path d="'+d+'" fill="none" stroke="'+k+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'+
  head(P[P.length-2][0],P[P.length-2][1],P[P.length-1][0],P[P.length-1][1],k,1.8)}

/* ---------- 厳選ポイントの図：左＝高気圧(赤)、右＝低気圧(青)。上段＝上から見た風の向き、下段＝横から見た気流 ---------- */
function figHL(){
 var s=T(85,20,16,"高気圧","m b","middle")+T(255,20,16,"低気圧","v b","middle"),k,
  CX=[85,255],CY=82;
 for(k=0;k<4;k++){
  s+=spi(CX[0],CY,17,47,45+90*k,45+90*k+55,RED)+spi(CX[1],CY,47,17,45+90*k,45+90*k-55,BLUE)}
 s+=TN(CX[0],CY+7,20,"高","m b","middle")+TN(CX[1],CY+7,20,"低","v b","middle")+
  T(CX[0],158,13,"時計回りに吹き出す","m b","middle")+T(CX[1],158,13,"反時計回りに吹き込む","v b","middle")+
  /* 下段：横から見た図。高気圧＝3本が下へ、両はしの2本は地面で左右へ広がる。低気圧＝その逆 */
  L(14,272,156,272,BOX,1.2)+L(184,272,326,272,BOX,1.2)+
  T(85,188,14,"下降気流","m b","middle")+T(85,204,12,"(空気が重い)","g","middle")+
  arr(85,214,85,264,RED,2)+carr(65,214,65,264,28,264,RED,2)+carr(105,214,105,264,142,264,RED,2)+
  T(255,188,14,"上昇気流","v b","middle")+T(255,204,12,"(空気が軽い)","g","middle")+
  arr(255,264,255,214,BLUE,2)+carr(198,264,235,264,235,214,BLUE,2)+carr(312,264,275,264,275,214,BLUE,2);
 return svg(282,"高気圧と低気圧の図。左が高気圧。上段は上から見た図で、風は、時計回りに、中心から外へ吹き出す。下段は横から見た図で、下降気流(空気が重い)の矢印が3本あり、両側の2本は、地面にぶつかって、左右の外へ曲がって広がる。右が低気圧。上段は上から見た図で、風は、反時計回りに、外から中心へ吹き込む。下段は横から見た図で、地面を外から中心へ向かう両側の2本の矢印が、曲がって上へ向かい、上昇気流(空気が軽い)の3本の矢印になる。北半球の図",s)}

/* ---------- 問題・解答の図：海岸の断面(左＝陸、右＝海)。空欄＝陸の上の気流・気圧、境目の上の風 ---------- */
function box(id,cx,cy,w,h,fs){
 return '<g class="bl" data-b="'+id+'"><rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+n(cy+fs*.36)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx+w/2-2)+'" y="'+n(cy-h/2+10)+'" font-size="12" text-anchor="end"></text></g>'}
function nd(cx,cy,w,h,fs,txt,cls){
 return '<rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(cx,cy+fs*.36,fs,txt,cls,"middle")}
function figSea(kind,ans){
 var d=kind==="d",A=d?{f:"上昇気流",p:"低気圧",w:"海風",pc:"v b"}:{f:"下降気流",p:"高気圧",w:"陸風",pc:"m b"},
  pre=d?"d":"n",nm=d?"昼":"夜",W=72,H=26,
  s=T(4,18,16,nm,"b")+
  T(6,49,13,"気流","g")+T(6,83,13,"気圧","g")+T(116,49,13,"風","g")+
  '<rect x="10" y="104" width="160" height="30" fill="'+FILL+'" stroke="'+GRAY+'" stroke-width="1.2"/>'+
  '<rect x="170" y="104" width="160" height="30" fill="'+SEA+'" stroke="'+GRAY+'" stroke-width="1.2"/>'+
  TN(90,125,15,"陸"+(ans?'<tspan class="g" font-size="12">('+(d?"熱しやすい":"冷めやすい")+')</tspan>':""),"b","middle")+
  TN(250,125,15,"海"+(ans?'<tspan class="g" font-size="12">('+(d?"熱しにくい":"冷めにくい")+')</tspan>':""),"b","middle");
 if(ans)s+=nd(74,44,W,H,15,A.f,"b")+nd(74,78,W,H,15,A.p,A.pc)+nd(172,44,W,H,15,A.w,"b")+(d?arr(300,44,214,44,INK,2):arr(214,44,300,44,INK,2));
 else s+=box(pre+"1",74,44,W,H,15)+box(pre+"2",74,78,W,H,15)+box(pre+"3",172,44,W,H,15);
 return svg(146,nm+"の海岸の断面図。左が陸、右が海。陸の上に、気流と気圧の欄があり、陸と海の境目の上に、風の欄がある。"+
  (ans?"答えは、気流が"+A.f+"、気圧が"+A.p+"、風が"+A.w+"。陸は"+(d?"熱しやすく":"冷めやすく")+"、風は"+(d?"海から陸へ":"陸から海へ")+"向かう矢印で示している。":"3つとも空欄"),s)}

/* ---------- 補充の図：北を上にして、大陸(北西＝左上)と海洋(南東＝右下)。q＝位置だけ(問題)、a＝冬と夏(解答) ---------- */
function sbox(x,y,nm,p){var cx=x+55,r='<rect x="'+x+'" y="'+y+'" width="110" height="64" rx="6" fill="#fff" stroke="'+BOX+'" stroke-width="1.5"/>';
 if(!p)return r+T(cx,y+38,16,nm,"b","middle");
 return r+T(cx,y+18,13,nm,"g b","middle")+T(cx,y+42,18,p[0],p[1],"middle")+T(cx,y+58,12,"("+p[2]+")","g","middle")}
function spanel(y0,t,l,r,w,dir){
 var s=(t?T(6,y0+14,16,t,"b"):"")+sbox(6,y0+22,"大陸",l)+sbox(224,y0+66,"海洋",r)+
  T(300,y0+20,13,"北","b","middle")+arr(300,y0+54,300,y0+28,INK,1.5);
 if(w)s+=T(170,y0+34,13,w,"b","middle")+(dir>0?arr(122,y0+54,218,y0+98,INK,2):arr(218,y0+98,122,y0+54,INK,2));
 return s}
function figSeason(q){
 var H=["高気圧","m","下降気流"],Lw=["低気圧","v","上昇気流"];
 if(q)return svg(138,"大陸と海洋の位置の図。北が上。大陸は左上の北西、海洋は右下の南東にある",spanel(0,"",null,null,null,0));
 return svg(280,"冬と夏の、大陸と海洋の図。北が上で、大陸は左上の北西、海洋は右下の南東。冬は、大陸が高気圧、海洋が低気圧で、大陸から海洋へ向かう矢印があり、北西の季節風。夏は、大陸が低気圧、海洋が高気圧で、海洋から大陸へ向かう矢印があり、南東の季節風",
  spanel(0,"冬",["高気圧","m b","下降気流"],["低気圧","v b","上昇気流"],"北西の季節風",1)+
  spanel(142,"夏",["低気圧","v b","上昇気流"],["高気圧","m b","下降気流"],"南東の季節風",-1))}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var M=function(t){return '<b class="m">'+t+'</b>'},V=function(t){return '<b class="v">'+t+'</b>'};

var POINT=hdg('高気圧と低気圧',true)+
 '<p>'+nw('まわりより')+nw('気圧が高い所を、')+nw(M('高気圧')+'、')+nw('低い所を、')+nw(V('低気圧'))+nw('といいます。')+'</p>'+figHL()+
 '<p>'+nw('高気圧の中心付近は、')+nw('晴れやすいです。')+'<br>'+nw('低気圧の中心付近は、')+nw('くもりや雨に')+nw('なりやすいです。')+'</p>'+
 SM+'※ '+nw('風は、')+nw('気圧の高い方から')+nw('低い方へ')+nw('吹きます。')+'</p>'+
 SM+'※ '+nw('風の名前は、')+nw('吹いてくる方向で')+nw('つけます。')+nw('例：東風は、')+nw('東から吹く風です。')+'</p>'+
 hdg('陸と海')+
 '<p>'+nw('<b>陸</b>は、')+nw('熱しやすく、')+nw('冷めやすいです。')+'<br>'+nw('<b>海</b>は、')+nw('熱しにくく、')+nw('冷めにくいです。')+'</p>';

var QBODY='<p>'+nw('海岸の、')+nw('昼と夜の')+nw('ようすです。')+nw('空欄に入る名前を、')+nw('語群から')+nw('選びなさい。')+'</p>'+
 '<p class="note" style="font-size:.8rem;margin:.2rem 0">語群は、何度でも選べます。</p>';
var ANSQ={d1:"上昇気流",d2:"低気圧",d3:"海風",n1:"下降気流",n2:"高気圧",n3:"陸風"};
/* 語群：並びをバラバラにする */
var CH=["陸風","低気圧","下降気流","海風","高気圧","上昇気流"];

var ANSH=figSea("d",true)+figSea("n",true)+'<p>図のとおりです。</p>';

var SBODY='<style>.pick button.choice{white-space:nowrap}</style>'+
 '<p>'+nw('季節によって、')+nw('決まった向きに吹く風を、')+nw('<b>季節風</b>といいます。')+'</p>'+
 '<p>'+nw('図は、')+nw('日本付近の')+nw('大陸と海洋の')+nw('位置です。')+nw('(1)〜(3)に')+nw('答えなさい。')+'</p>'+figSeason(true);
var SOL=figSeason(false)+
 '<p>(1) '+nw('冬の大陸は、')+nw('冷えやすい')+' '+nw('→ <b>高気圧</b>')+'<br>'+
 '(2) <b>北西</b><br>'+
 '(3) <b>南東</b></p>';

window.UNIT={
no:"2-21",title:"高気圧と低気圧",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[{type:"tree",svg:figSea("d",false)+figSea("n",false),answers:ANSQ,choices:CH,reuse:true}]},
{type:"answer",html:ANSH},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",text:"冬、大陸の上の気圧",type:"pick",choices:["低気圧","高気圧"],accept:["高気圧"]},
  {label:"(2)",text:"冬の季節風が吹いてくる向き",type:"pick",choices:["南西","北西","北東","南東"],accept:["北西"]},
  {label:"(3)",text:"夏の季節風が吹いてくる向き",type:"pick",choices:["南西","北東","南東","北西"],accept:["南東"]}
 ],
 solution:SOL}
]};
})();
