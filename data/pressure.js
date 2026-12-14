(function(){
var INK="#26303b",BLUE="#1f5fa8",GRAY="#8a949f",BOX="#b4bbc3",FILL="#eceff2";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function L(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function P(a,f){return '<polygon points="'+a.map(function(q){return n(q[0])+","+n(q[1])}).join(" ")+'" fill="'+f+'" stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"/>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function dn(x,y1,y2,k){return L(x,y1,x,y2,k,1.5)+'<path d="M'+n(x-4)+','+n(y2-6)+' L'+n(x)+','+n(y2)+' L'+n(x+4)+','+n(y2-6)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
/* 直方体：前の面の左上が(x0, yb-h)。奥行きは左上(左下の斜め)にのびる(DX=0.6、DY=0.45) */
function bx(x0,yb,w,h,d){var ox=.6*d,oy=.45*d,yt=yb-h;
 return P([[x0,yt],[x0-ox,yt-oy],[x0-ox,yb-oy],[x0,yb]],FILL)+P([[x0,yt],[x0+w,yt],[x0+w-ox,yt-oy],[x0-ox,yt-oy]],FILL)+P([[x0,yt],[x0+w,yt],[x0+w,yb],[x0,yb]],"#fff")}
var RD="#c2410c";

/* ---------- 厳選ポイントの図1：同じ力で、面積がちがう ---------- */
function figMean(){
 var yb=150,s=L(10,yb,330,yb,GRAY,1.2),i,
  B=[{x0:70,w:40,h:80,d:40,a:"面積 小",p:"圧力 大"},{x0:200,w:80,h:40,d:40,a:"面積 大",p:"圧力 小"}];
 B.forEach(function(b){
  var ox=.6*b.d,oy=.45*b.d,cx=b.x0+b.w/2-ox/2,ty=yb-b.h-oy/2;
  s+=bx(b.x0,yb,b.w,b.h,b.d)+L(b.x0,yb,b.x0+b.w,yb,BLUE,4)+dn(cx,ty-35,ty-4,RD)+T(cx-8,ty-17,14,"同じ力","m b","end")+
   T(b.x0+b.w/2,172,14,b.a,"v b","middle")+T(b.x0+b.w/2,192,14,b.p,"b","middle")});
 return svg(204,"同じ重さの直方体を、2通りに置いた図。左は、細い面を下にして立てた置き方で、青い太線が床に接する面。右は、広い面を下にして寝かせた置き方。どちらにも、同じ大きさの下向きの矢印があり、同じ力がはたらく。左は面積が小さく、圧力が大きい。右は面積が大きく、圧力が小さい",s)}

/* ---------- 厳選ポイントの図2：cmをmにして、面積を求める ---------- */
function figUnit(){
 var s='<rect x="110" y="40" width="120" height="90" fill="#fff" stroke="'+BOX+'" stroke-width="1.5"/>'+
  T(170,28,14,'40cm <tspan class="g" font-size="12">(0.4m)</tspan>',"b","middle")+
  T(102,80,14,"30cm","b","end")+T(102,98,12,"(0.3m)","g","end")+
  T(170,80,14,"0.3m × 0.4m","v b","middle")+T(170,108,16,"＝ 0.12m²","v b","middle");
 return svg(144,"縦30cm、横40cmの長方形の図。縦は30cm、つまり0.3m。横は40cm、つまり0.4m。面積は、0.3m×0.4mで、0.12m²",s)}

/* ---------- 問題の図：床に置いた直方体(縮尺 1cm＝4px) ---------- */
function fig1(a){
 var x0=118,yb=110,w=200,h=60,d=80,s=L(60,yb,332,yb,GRAY,1.2)+bx(x0,yb,w,h,d)+
  T(x0+w/2,yb-h/2+6,18,a?"8N":"800g",a?"m b":"b","middle")+
  T(x0+w/2,132,14,a?"横 0.5m":"横 50cm",a?"v b":"b","middle")+
  T(64,92,14,a?"縦 0.2m":"縦 20cm",a?"v b":"b","end");
 if(a)s+=T(170,158,15,"面積 0.1m²","v b","middle")+T(170,180,15,"圧力 80Pa","b","middle");
 return svg(a?190:146,a?"直方体の図に、答えを書き込んだ図。質量800gは、力8N。横は0.5m、縦は0.2mで、面積は0.1m²。圧力は80Pa":"床に置いた直方体の図。直方体の中に、質量800gと書いてある。床に接する面は、横50cm、縦20cm",s)}

/* ---------- 補充の図：直方体(4cm×5cm×10cm)の置き方3つ(縮尺 1cm＝6px) ---------- */
function figSupp(a){
 var yb=100,CX=[60,170,280],LT=["ア","イ","ウ"],
  B=[[60,24,30,"5cm×10cm","0.005m²","1200Pa"],[30,60,24,"4cm×5cm","0.002m²","3000Pa"],[60,30,24,"4cm×10cm","0.004m²","1500Pa"]],
  s=L(6,yb,334,yb,GRAY,1.2),i,b,ox,x0;
 for(i=0;i<3;i++){b=B[i];ox=.6*b[2];x0=CX[i]-b[0]/2+ox/2;
  s+=bx(x0,yb,b[0],b[1],b[2])+T(CX[i],16,16,LT[i],"b","middle");
  if(a){s+=T(CX[i],122,13,"面積 "+b[4],"v b","middle")+T(CX[i],142,13,"圧力 "+b[5],"b","middle");
   if(i===1)s+='<rect x="'+(CX[i]-52)+'" y="128" width="104" height="19" rx="6" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
  else s+=T(CX[i],122,13,"底面 "+b[3],null,"middle")}
 if(a)s+=T(4,16,14,"力 6N","m b");
 return svg(a?156:134,a?"同じ直方体の置き方3つ。力は6N。アは、面積0.005m²で、圧力1200Pa。イは、面積0.002m²で、圧力3000Pa。イの圧力を四角で囲んである。ウは、面積0.004m²で、圧力1500Pa":"同じ直方体の置き方3つ。アは、底面が5cm×10cm。イは、底面が4cm×5cm。ウは、底面が4cm×10cm",s)}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var M=function(t){return '<b class="m">'+t+'</b>'},V=function(t){return '<b class="v">'+t+'</b>'};

var POINT=hdg('圧力',true)+
 '<p>'+nw('面を押す力の大きさを、')+nw('面積あたりで表したものを、')+nw('<b>圧力</b>といいます。')+'</p>'+
 '<div class="formula" style="white-space:normal;padding:.8rem 1rem"><span style="font-size:.95rem">圧力(Pa) ＝ <span class="frac"><span class="m">力(N)</span><span class="v">面積(m²)</span></span></span></div>'+
 SM+'※ '+nw('Pa(パスカル)は、')+nw('N/m² のことです。')+'</p>'+
 '<p>'+nw('力が同じなら、')+nw('面積が小さいほど、')+nw('圧力は大きくなります。')+'<br>'+nw('面積が同じなら、')+nw('力が大きいほど、')+nw('圧力は大きくなります。')+'</p>'+figMean()+
 hdg('単位変換')+
 '<p>'+M('力')+'：'+nw('100gを1Nとして、')+nw('Nにします。')+'<br>例：300g ＝ 3N</p>'+
 SM+'※ '+nw('地球上で、')+nw('100gの物体にはたらく重力が、')+nw('約1Nです。')+'</p>'+
 '<p>'+V('面積')+'：'+nw('縦と横を、mにしてから、')+nw('かけます。')+'</p>'+figUnit()+
 SM+'※ '+nw('別の方法として、')+nw('cm²のまま面積を求めて、')+nw('10000でわっても、')+nw('同じ0.12m²です。')+'</p>';

var QBODY='<p>'+nw('図のように、')+nw('質量800gの直方体を、')+nw('水平な床に置いた。')+nw('100g＝1Nとして、')+nw('(1)〜(3)を求めなさい。')+'</p>'+fig1(false);
var ANS='<p>'+nw('単位を、Nとmにそろえてから、')+nw('圧力を求めます。')+'</p>'+fig1(true)+
 '<p>(1) '+M('力')+'：800 ÷ 100 ＝ '+M('8N')+'<br>(2) '+V('面積')+'：0.2m × 0.5m ＝ '+V('0.1m²')+'<br>(3) 圧力：<span class="m">8N</span> ÷ <span class="v">0.1m²</span> ＝ <b>80Pa</b></p>';
var SBODY='<p>'+nw('質量600gの直方体を、')+nw('水平な床に、')+nw('ア〜ウのように置いた。')+nw('100g＝1Nとして、')+nw('(1)(2)に答えなさい。')+'</p>'+figSupp(false);
var SOL='<p>'+nw('力は、600g ＝ ')+M('6N')+nw('です。')+nw('面積を、m²にして、')+nw('圧力を比べます。')+'</p>'+figSupp(true)+
 '<p>(1) '+nw('面積が小さいほど、')+nw('圧力は大きいので、')+'<b>イ</b><br>(2) <span class="m">6N</span> ÷ <span class="v">0.002m²</span> ＝ <b>3000Pa</b></p>';

window.UNIT={
no:"2-19",title:"圧力",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {label:"(1) 力",unit:"N",type:"number",accept:[8],tol:0.01},
  {label:"(2) 面積",unit:"m²",type:"number",accept:[0.1],tol:0.0005},
  {label:"(3) 圧力",unit:"Pa",type:"number",accept:[80],tol:0.5}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",text:"圧力がいちばん大きい置き方",type:"pick",choices:["ア","イ","ウ"],accept:["イ"]},
  {label:"(2) (1)の圧力",unit:"Pa",type:"number",accept:[3000],tol:1}
 ],
 solution:SOL}
]};
})();
