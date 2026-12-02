(function(){
var RULE="#c9d0d7";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function svgY(y0,h,label,body){return '<div class="fig" style="margin:.4rem 0"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 色：まえの元素＝青(v)、うしろの元素＝赤(m)。2-4以降の電荷の色(金属・H＝赤、酸素・塩素・硫黄＝青)とそろえる */
function PRE(t){return '<span class="v">'+t+'</span>'}
function POST(t){return '<span class="m">'+t+'</span>'}
function spre(t){return '<tspan class="v">'+t+'</tspan>'}
function spost(t){return '<tspan class="m">'+t+'</tspan>'}

/* ---------- 厳選ポイントの図：酸化銅を、うしろから書く ---------- */
function figOrder(){
 var s=T(8,28,20,spre("酸化")+spost("銅"),"b")+line(4,44,336,44,RULE)+
  T(8,76,15,"① "+spost("銅")+"を書く")+T(290,82,24,"Cu","m b","middle")+
  line(4,96,336,96,RULE)+
  T(8,126,15,"② "+spre("酸素")+"を書いて完成")+T(290,132,24,spost("Cu")+spre("O"),"b","middle")+
  line(4,146,336,146,RULE);
 return svgY(8,144,"酸化銅の化学式の書き方。名前は、まえが酸化、うしろが銅。1番目に、うしろの銅を書いて、Cu。2番目に、まえの酸素を書いて完成、CuO",s)}

/* ---------- 解答：完成した化学式と、小さい文 ----------
   行：{k:(1)など, a:まえ(酸化など), b:うしろ(銅など), f1:うしろの記号, f2:まえの記号} */
var EL={"酸化":"酸素","塩化":"塩素","硫化":"硫黄"};
function ansRows(rows){
 var sm='font-size:.8rem;color:var(--muted)';
 return '<div class="ans" style="display:grid;grid-template-columns:2rem max-content 1fr;column-gap:.5rem;row-gap:.1rem;align-items:baseline;margin:.4rem 0 .8rem">'+rows.map(function(r){
  return '<p style="grid-column:1/-1;margin:.9rem 0 0">'+r.k+' '+PRE(r.a)+POST(r.b)+'</p>'+
   '<span></span><span style="font-size:1.05rem"><span style="'+sm+'">①</span>'+POST(r.f1)+'</span><span style="'+sm+'">◀ '+POST(r.b)+'を書く</span>'+
   '<span></span><span style="font-size:1.05rem"><span style="'+sm+'">②</span><b>'+POST(r.f1)+PRE(r.f2)+'</b></span><span style="'+sm+'">◀ '+PRE(EL[r.a])+'を書いて完成</span>'}).join('')+'</div>'}

var R1=[
 {k:"(1)",a:"酸化",b:"マグネシウム",f1:"Mg",f2:"O"},
 {k:"(2)",a:"酸化",b:"亜鉛",f1:"Zn",f2:"O"},
 {k:"(3)",a:"塩化",b:"ナトリウム",f1:"Na",f2:"Cl"},
 {k:"(4)",a:"硫化",b:"鉄",f1:"Fe",f2:"S"}];
var R2=[
 {k:"(1)",a:"酸化",b:"カルシウム",f1:"Ca",f2:"O"},
 {k:"(2)",a:"塩化",b:"銀",f1:"Ag",f2:"Cl"},
 {k:"(3)",a:"硫化",b:"亜鉛",f1:"Zn",f2:"S"},
 {k:"(4)",a:"塩化",b:"水素",f1:"H",f2:"Cl"}];

/* ---------- 厳選ポイント：名前の読み方(罫線なしの3行) ---------- */
function rd(a,el,b){return '<div><b style="font-size:.95rem">'+PRE(a)+POST(b)+'</b><br><span style="font-size:.8rem;color:var(--muted)">'+PRE(el)+'が化合('+PRE(a)+')した'+POST(b)+'</span></div>'}
var RD='<div class="rd" style="display:grid;grid-template-columns:1fr;row-gap:.6rem;margin:0 0 1rem;line-height:1.6">'+rd('酸化','酸素','銅')+rd('塩化','塩素','ナトリウム')+rd('硫化','硫黄','鉄')+'</div>';
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var POINT=hdg('化合物の名前',true)+'<p>'+nw('化合物は、')+nw('2種類以上の元素が')+nw('結びついてできた')+nw('物質です。')+'</p>'+RD+
 hdg('化学式の書き方')+'<p>化学式は、<b>うしろ</b>から書きます。</p>'+figOrder()+
 SM+'※ '+nw('化学式に「2」がつく')+nw('化合物は、')+nw('あとの単元で学びます。')+'</p>';

var QBODY='<p>'+nw('次の化合物の化学式を、')+nw('選択肢から選びなさい。')+'</p>';
var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';
var ANS=ansRows(R1);
var SOL2=ansRows(R2);

window.UNIT={
no:"2-2",title:"化学式(化合物①)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:TIGHT+QBODY,
 parts:[
  {label:"(1)",text:"酸化マグネシウム",type:"pick",choices:["MgS","MgO","BaO","OMg"],accept:["MgO"]},
  {label:"(2)",text:"酸化亜鉛",type:"pick",choices:["OZn","BaO","ZnS","ZnO"],accept:["ZnO"]},
  {label:"(3)",text:"塩化ナトリウム",type:"pick",choices:["NaCl","ClK","KCl","ClNa"],accept:["NaCl"]},
  {label:"(4)",text:"硫化鉄",type:"pick",choices:["SFe","CuS","FeS","MgS"],accept:["FeS"]}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:QBODY,
 parts:[
  {label:"(1)",text:"酸化カルシウム",type:"pick",choices:["OCa","CaO","ZnO","CaS"],accept:["CaO"]},
  {label:"(2)",text:"塩化銀",type:"pick",choices:["AgCl","ClAg","ClK","KCl"],accept:["AgCl"]},
  {label:"(3)",text:"硫化亜鉛",type:"pick",choices:["SZn","ZnO","ZnS","CaS"],accept:["ZnS"]},
  {label:"(4)",text:"塩化水素",type:"pick",choices:["ClNa","HCl","NaCl","ClH"],accept:["HCl"]}
 ],
 solution:SOL2}
]};
})();
