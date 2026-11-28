(function(){
var BOX="#b4bbc3",MUTED="#5d6874";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor,st){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+(st?' style="'+st+'"':'')+'>'+txt+'</text>'}
function wrap(svg){return '<div class="fig">'+svg+'</div>'}

/* ---------- 図1：原子 → イオン(陽子・電子の数)。陽子と+＝赤、電子と−＝青 ----------
   mode: "full"＝全部の数と矢印の文字、"blank"＝イオンの数を空欄、"ans"＝全部の数(答えは太字) */
var W=340,RH=100;
function blk(bx,oy,title,p,e,bold){
 var o=T(bx,oy+16,13,title),b=bold?' b':'';
 o+=T(bx,oy+41.5,13,'陽子','m')+T(bx+68,oy+41.5,13,'+','m')+(p!==""?T(bx+44,oy+41.5,13,p,'m'+b,'middle'):'');
 o+=T(bx,oy+73.5,13,'電子','v')+T(bx+68,oy+73.5,13,'−','v')+(e!==""?T(bx+44,oy+73.5,13,e,'v'+b,'middle'):'');
 return o}
function ionSvg(R,mode){
 var s='',al=[];
 R.forEach(function(r,i){
  var oy=i*RH,bl=mode==="blank";
  s+=blk(4,oy,'<tspan font-weight="700">'+r.a+'</tspan>原子',r.p,r.e,false)+
   blk(200,oy,'<tspan font-weight="700">'+r.a+'</tspan>イオン',bl?"":r.p2,bl?"":r.e2,mode==="ans")+
   '<line x1="112" y1="'+(oy+53)+'" x2="188" y2="'+(oy+53)+'" stroke="'+MUTED+'" stroke-width="1.5"/>'+
   '<path d="M183,'+(oy+48)+' L188,'+(oy+53)+' L183,'+(oy+58)+'" fill="none" stroke="'+MUTED+'" stroke-width="1.5"/>'+
   (mode==="full"?T(150,oy+46,11,r.lab,'v','middle'):'')+
   T(308,oy+60,18,r.ion,r.k+' b','middle');
  al.push(r.a+'原子は、陽子'+r.p+'個、電子'+r.e+'個。矢印で、'+r.a+'イオン'+r.ion+'になる。'+(bl?'イオンの陽子と電子の数は空欄':'陽子'+r.p2+'個、電子'+r.e2+'個'+(mode==="full"?'。'+r.lab:'')))});
 return '<svg viewBox="0 0 '+W+' '+(RH*R.length-14)+'" role="img" aria-label="原子がイオンになる図。'+al.join('。')+'">'+s+'</svg>'}
function fields(R){var f=[];R.forEach(function(r,i){
 f.push({x:230,y:i*RH+26,w:28,h:22,accept:[r.p2],aria:r.a+'イオンの陽子の数'});
 f.push({x:230,y:i*RH+58,w:28,h:22,accept:[r.e2],aria:r.a+'イオンの電子の数'})});return f}
function r1(a,p,e2,ion,k,lab){return {a:a,p:p,e:p,p2:p,e2:e2,ion:ion,k:k,lab:lab}}
var RP=[r1("Mg",12,10,"Mg²⁺","m","電子2個が出る"),r1("Cl",17,18,"Cl⁻","v","電子1個が入る")];
var R1=[r1("Na",11,10,"Na⁺","m"),r1("O",8,10,"O²⁻","v")];
var R2=[r1("Al",13,10,"Al³⁺","m"),r1("S",16,18,"S²⁻","v")];

/* ---------- 図2：周期表のマスを、イオン式にする。+＝赤、−＝青、イオンにならない元素＝灰 ---------- */
var E=["H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"];
var ION={1:["H⁺","m"],3:["Li⁺","m"],4:["Be²⁺","m"],5:["B³⁺","m"],7:["N³⁻","v"],8:["O²⁻","v"],9:["F⁻","v"],11:["Na⁺","m"],12:["Mg²⁺","m"],13:["Al³⁺","m"],15:["P³⁻","v"],16:["S²⁻","v"],17:["Cl⁻","v"],19:["K⁺","m"],20:["Ca²⁺","m"]};
function pos(z){if(z===1)return[0,0];if(z===2)return[0,7];if(z<=10)return[1,z-3];if(z<=18)return[2,z-11];return[3,z-19]}
var CW=38,PX=41.5,PY=42,X0=5,Y0=4;
function fig2(mode){
 var s='',z,p,x,y,cx,q,num;
 for(z=1;z<=20;z++){
  p=pos(z);x=X0+p[1]*PX;y=Y0+p[0]*PY;cx=x+CW/2;q=ION[z];
  num='<text x="'+n(x+4)+'" y="'+(y+34)+'" font-size="10" class="g" style="stroke:none">'+z+'</text>';
  if(mode==="blank"&&q){
   s+='<g class="bl" data-b="e'+z+'"><rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4"/>'+num+
    '<text class="bt" x="'+n(cx)+'" y="'+(y+23.5)+'" font-size="13" text-anchor="middle"></text>'+
    '<text class="bm" x="'+n(x+CW-3)+'" y="'+(y+13)+'" font-size="13" text-anchor="end"></text></g>';
  }else{
   s+='<rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4" fill="#fff" stroke="'+BOX+'" stroke-width="1.2"/>'+num+
    (q?T(cx,y+23.5,13,q[0],q[1]+' b','middle','stroke:none'):T(cx,y+23.5,16,E[z-1],'g b','middle','stroke:none'));
  }
 }
 if(mode==="full"){
  var yb=Y0+3*PY,RF=[["Ag⁺",96],["Cu²⁺",142],["Zn²⁺",188],["Ba²⁺",234],["Fe²⁺",280]];
  s+='<text x="96" y="'+(yb+12)+'" font-size="9" class="g" style="stroke:none"><tspan font-weight="700">参考</tspan> 周期表にない金属</text>';
  RF.forEach(function(a){s+=T(a[1],yb+32,13,a[0],'m b','start','stroke:none')});
 }
 var rows=[[1,2],[3,4,5,6,7,8,9,10],[11,12,13,14,15,16,17,18],[19,20]],lab;
 if(mode==="blank")lab="周期表の図。1行目は、左のはしと右のはしの2マス。2行目と3行目は、8マスずつ。4行目は、左の2マス。各マスの左下に、原子番号1から20が書いてある。He、C、Ne、Si、Arのマスは元素記号が書いてあり、ほかのマスは、イオンを入れる空欄";
 else lab="周期表の図。イオンになる元素のマスには、元素記号のかわりにイオンが書いてある。"+rows.map(function(r,i){return (i+1)+"行目は、左から"+r.map(function(z){return ION[z]?ION[z][0]:E[z-1]}).join("、")}).join("。")+"。各マスの左下に、原子番号が書いてある。灰色の元素記号は、ふつうイオンにならない元素"+(mode==="full"?"。右下の空きに、参考として、周期表にない金属のイオン、Ag⁺、Cu²⁺、Zn²⁺、Ba²⁺、Fe²⁺が書いてある":"");
 return '<div class="fig"><svg viewBox="0 0 340 172" role="img" aria-label="'+lab+'">'+s+'</svg></div>'}

var ANS={};Object.keys(ION).forEach(function(z){ANS["e"+z]=ION[z][0]});
var CH=["Mg²⁺","O²⁻","H⁺","Cl⁻","Na⁺","Al³⁺","N³⁻","K⁺","S²⁻","Li⁺","F⁻","Ca²⁺","B³⁺","P³⁻","Be²⁺"];

var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HD='<p style="margin:.9rem 0 .15rem">';
var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';

var POINT='<p>原子が電子を失ったり受けとったりして、電気を帯びたものを<b>イオン</b>といいます。</p>'+
 wrap(ionSvg(RP,"full"))+
 SM+'※ 原子番号＝陽子の数＝電子の数。電子が減ると+、増えると−のイオンになります。</p>'+
 '<p>周期表の位置で、できるイオンが決まります。</p>'+fig2("full")+
 SM+'※ 灰色の元素は、ふつうイオンになりません。</p>';

var H1='(1) 次の原子がイオンになったとき、陽子と電子の数を書きなさい。';
var SOL1=HD+'(1)</p>'+wrap(ionSvg(R1,"ans"))+SM+'Naは電子を1個失って1+、Oは電子を2個受けとって2−のイオンになります。</p>'+
 HD+'(2)</p>'+fig2("ans");
function ir(k,a,f,c){return '<p style="margin:.3rem 0">'+k+' '+a+'　<b class="'+c+'">'+f+'</b></p>'}
var SOL2=HD+'(1)</p>'+wrap(ionSvg(R2,"ans"))+SM+'Alは電子を3個失って3+、Sは電子を2個受けとって2−のイオンになります。</p>'+
 HD+'(2)</p>'+ir("(1)","銀イオン","Ag⁺","m")+ir("(2)","銅イオン","Cu²⁺","m")+ir("(3)","亜鉛イオン","Zn²⁺","m")+ir("(4)","バリウムイオン","Ba²⁺","m")+
 SM+'※ 周期表にない金属は、銀が1+、ほかは2+と覚えます。</p>';

window.UNIT={
no:"3-1",title:"イオン(単原子イオン)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>イオンについて、次の問いに答えなさい。</p>',
 parts:[
  {head:H1,type:"slots",svg:ionSvg(R1,"blank"),W:340,H:RH*2-14,fields:fields(R1)},
  {head:'(2) 周期表の空欄に、できるイオンを選んで入れなさい。',type:"tree",svg:fig2("blank"),answers:ANS,choices:CH}
 ]},
{type:"answer",html:SOL1},
{type:"problem",title:"補充問題",body:TIGHT+'<p>イオンについて、次の問いに答えなさい。</p>',
 parts:[
  {head:H1,type:"slots",svg:ionSvg(R2,"blank"),W:340,H:RH*2-14,fields:fields(R2)},
  {head:'(2) 次のイオンを表す式を選びなさい。',label:"(1)",text:"銀イオン",type:"pick",choices:["Ag²⁺","Ag⁺","Ag⁻","Ag²⁻"],accept:["Ag⁺"]},
  {label:"(2)",text:"銅イオン",type:"pick",choices:["Cu⁺","Cu²⁻","Cu²⁺","Cu⁻"],accept:["Cu²⁺"]},
  {label:"(3)",text:"亜鉛イオン",type:"pick",choices:["Zn²⁻","Zn³⁺","Zn⁺","Zn²⁺"],accept:["Zn²⁺"]},
  {label:"(4)",text:"バリウムイオン",type:"pick",choices:["Ba⁺","Ba²⁺","Ba²⁻","Ba³⁺"],accept:["Ba²⁺"]}
 ],
 solution:SOL2}
]};
})();
