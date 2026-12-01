(function(){
var INK="#26303b";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function svgY(y0,h,label,body){return '<div class="fig"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function svg(h,label,body){return svgY(0,h,label,body)}
function sm(t){return '<tspan class="m">'+t+'</tspan>'}
function sv(t){return '<tspan class="v">'+t+'</tspan>'}

/* ---------- 炭酸の流れの図(厳選ポイント・問題・解答で共通)。名前は、化学式(空欄)の上に小さく書く。H＝赤、Na＝青 ---------- */
var BW=76,BH=30,BT=34,BX=[4,124,244],CY=BT+BH/2;
var NAMES=["炭酸","炭酸水素ナトリウム","炭酸ナトリウム"];
var FORM=[sm("H₂")+"CO₃",sv("Na")+sm("H")+"CO₃",sv("Na₂")+"CO₃"];
var FLAT=["H₂CO₃","NaHCO₃","Na₂CO₃"];
function flow(blank){
 var s='',i,cx;
 for(i=0;i<3;i++){cx=BX[i]+BW/2;
  s+=T(cx,24,12.5,NAMES[i],"g","middle");
  if(blank)s+='<g class="bl" data-b="c'+(i+1)+'"><rect x="'+BX[i]+'" y="'+BT+'" width="'+BW+'" height="'+BH+'" rx="4"/>'+
   '<text class="bt" x="'+n(cx)+'" y="'+n(CY+5.5)+'" font-size="16" text-anchor="middle"></text>'+
   '<text class="bm" x="'+(BX[i]+BW+3)+'" y="'+(BT+4)+'" font-size="13"></text></g>';
  else s+=T(cx,CY+6,18,FORM[i],"b","middle");
  if(i<2){var a=BX[i]+BW+10,b=BX[i+1]-10;
   s+=line(a,CY,b,CY,INK,1.5)+'<path d="M'+(b-6)+','+(CY-5)+' L'+b+','+CY+' L'+(b-6)+','+(CY+5)+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}}
 return svgY(10,62,blank?"炭酸の化学式が変わっていく流れの図。左から、炭酸、炭酸水素ナトリウム、炭酸ナトリウムの3つの化学式が右向きの矢印でつながっていて、化学式の部分が空欄":"炭酸の化学式が変わっていく流れの図。左から、炭酸H2CO3、炭酸水素ナトリウムNaHCO3、炭酸ナトリウムNa2CO3が右向きの矢印でつながっている。HがNaに1個ずつ置きかわっている",s)}

/* ---------- 文章 ---------- */
var H='<span class="m">H</span>',NA='<span class="v">Na</span>';
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var NW=function(t){return '<span style="white-space:nowrap">'+t+'</span>'};
function nm(x){return '<span style="font-size:.7rem;margin-left:.15rem">('+x+')</span>'}
function it(f,name,desc){return '<div><b style="font-size:.95rem">'+f+'</b>'+nm(name)+(desc?'<br><span style="font-size:.8rem;color:var(--muted)">'+desc+'</span>':'')+'</div>'}
function ar(d){return '<div style="display:grid;grid-template-columns:auto 1fr;column-gap:.4rem;align-items:baseline;line-height:1.5;color:var(--muted)"><span>↓</span><span style="font-size:.8rem">'+d+'</span></div>'}
function rw(f,name,rule){return '<div style="display:flex;flex-wrap:wrap;align-items:baseline;column-gap:.9rem"><span style="white-space:nowrap"><b style="font-size:.95rem">'+f+'</b>'+nm(name)+'</span><span style="white-space:nowrap;font-size:.8rem;color:var(--muted)">'+rule+'</span></div>'}
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var CHAIN='<div style="line-height:1.6;margin:.2rem 0 .6rem">'+
 '<div style="font-size:.8rem;color:var(--muted)">水(H₂O)に二酸化炭素(CO₂)が'+NW('溶けたもの')+'</div>'+ar('')+
 it('<span class="m">H₂</span>CO₃','炭酸')+
 ar('1個の'+H+'(+)が、'+NA+'(+)に'+NW('置きかわると'))+
 it(NA+H+'CO₃','炭酸水素ナトリウム')+
 ar('さらに残りの'+H+'(+)が、'+NA+'(+)に'+NW('置きかわると'))+
 it('<span class="v">Na₂</span>CO₃','炭酸ナトリウム')+'</div>';
var OTHER='<div style="display:grid;grid-template-columns:1fr;row-gap:.6rem;margin:0 0 1rem;line-height:1.6">'+
 rw('H₂SO₄','硫酸','〇〇SO₄(硫酸〇〇)')+rw('HNO₃','硝酸','〇〇NO₃(硝酸〇〇)')+rw('NaOH','水酸化ナトリウム','〇〇OH(水酸化〇〇)')+'</div>';

var POINT=hdg('炭酸由来の化合物',true)+CHAIN+hdg('そのほかの化合物')+OTHER+
 SM+'※ 原子のまとまり(OH・SO₄など)が<br>2個以上のときは、( )をつけて<br>Ca(OH)₂ のように書きます。</p>';

var ANSW='<p>炭酸の'+H+'が、1個ずつ'+NA+'に置きかわります。</p>'+flow(false);

var CH3=["NaOH","H₂CO₃","CO₂","Na₂CO₃","H₂SO₄","NaHCO₃"];
/* 補充問題：名前を見て、元素ごとの原子の数を選ぶ(count型。2-4と同じ形)。els＝元素記号(化学式に出てくる順)、accept＝個数を、els の順につないだもの */
var CNT=[
 ["水",["H","O"],"21"],["二酸化炭素",["C","O"],"12"],["アンモニア",["N","H"],"13"],
 ["酸化銅",["Cu","O"],"11"],["酸化|マグネシウム",["Mg","O"],"11"],["酸化銀",["Ag","O"],"21"],
 ["塩酸|(塩化水素)",["H","Cl"],"11"],["塩化|ナトリウム",["Na","Cl"],"11"],["塩化銅",["Cu","Cl"],"12"],
 ["炭酸",["H","CO₃"],"21"],["炭酸水素|ナトリウム",["Na","HCO₃"],"11"],["炭酸|ナトリウム",["Na","CO₃"],"21"],
 ["硫酸",["H","SO₄"],"21"],["硫酸銅",["Cu","SO₄"],"11"],["硫酸|バリウム",["Ba","SO₄"],"11"],
 ["水酸化|ナトリウム",["Na","OH"],"11"],["水酸化|カルシウム",["Ca","OH"],"12"],["水酸化|バリウム",["Ba","OH"],"12"],
 ["硫化鉄",["Fe","S"],"11"],["硫化水素",["H","S"],"21"],["硝酸",["H","NO₃"],"11"]];
var CPARTS=CNT.map(function(c,i){return {label:"("+(i+1)+")",text:c[0].split("|").map(function(t){return '<span style="white-space:nowrap">'+t+"</span>"}).join(""),type:"count",els:c[1],accept:[c[2]]}});

var FMS=["H₂O","CO₂","NH₃","CuO","MgO","Ag₂O","HCl","NaCl","CuCl₂","H₂CO₃","NaHCO₃","Na₂CO₃","H₂SO₄","CuSO₄","BaSO₄","NaOH","Ca(OH)₂","Ba(OH)₂","FeS","H₂S","HNO₃"];
var SOLC='<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:.5rem;row-gap:.7rem;margin:.8rem 0;line-height:1.5">'+CNT.map(function(c,i){return '<div><div style="font-size:.8rem;color:var(--muted)">('+(i+1)+') '+c[0].split("|").map(NW).join("")+'</div><b style="font-size:1.05rem">'+FMS[i]+'</b></div>'}).join('')+'</div>';

window.UNIT={
no:"2-5",title:"化学式(よく出てくる化合物)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>炭酸の化学式が、'+NW('変わっていく流れです。')+''+NW('空欄に入る化学式を、')+''+NW('下の語群から')+''+NW('選びなさい。')+'</p>',
 parts:[{type:"tree",svg:flow(true),answers:{c1:FLAT[0],c2:FLAT[1],c3:FLAT[2]},choices:CH3}]},
{type:"answer",html:ANSW},
{type:"problem",title:"補充問題",cols:3,body:'<p>次の化合物の化学式になるように、<span style="white-space:nowrap">タップして、</span><span style="white-space:nowrap">個数を選びなさい。</span></p>',
 parts:CPARTS,solution:SOLC}
]};
})();
