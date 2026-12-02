(function(){
var INK="#26303b",RULE="#c9d0d7";
function line(x1,y1,x2,y2,k,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
var LB=[["水素","酸素","窒素","塩素","炭素","硫黄"],["ナトリウム","カリウム","マグネシウム","カルシウム","アルミニウム","バリウム"],["銀","銅","亜鉛","鉄","金","水銀"]];
var FM=[["H₂","O₂","N₂","Cl₂","C","S"],["Na","K","Mg","Ca","Al","Ba"],["Ag","Cu","Zn","Fe","Au","Hg"]];
var GX=[{nx:8,bx:40,bw:42},{nx:110,bx:192,bw:38},{nx:258,bx:286,bw:34}];
/* 表の図：厳選ポイント(blank=false)と問題(blank=true)で、同じ形 */
function fig(blank){
 var s=line(104,6,104,238,RULE)+line(4,42,336,42,INK)+line(4,238,336,238,RULE)+
  '<text x="54" y="18" font-size="13" class="b" text-anchor="middle">非金属</text>'+
  '<text x="54" y="34" font-size="12" class="g" text-anchor="middle">(分子をつくる)</text>'+
  '<text x="215" y="18" font-size="13" class="b" text-anchor="middle">金属</text>'+
  '<text x="215" y="34" font-size="12" class="g" text-anchor="middle">(分子をつくらない)</text>';
 GX.forEach(function(c,g){LB[g].forEach(function(nm,i){
  var yc=62+32*i,ty=(yc+4.7).toFixed(1),id="k"+(g*6+i),cx=c.bx+c.bw/2;
  s+='<text x="'+c.nx+'" y="'+ty+'" font-size="13">'+nm+'</text>';
  if(blank)s+='<g class="bl" data-b="'+id+'"><rect x="'+c.bx+'" y="'+(yc-12)+'" width="'+c.bw+'" height="24" rx="4"/>'+
   '<text class="bt" x="'+cx+'" y="'+ty+'" font-size="13" text-anchor="middle"></text>'+
   '<text class="bm" x="'+(c.bx+c.bw+3)+'" y="'+ty+'" font-size="13"></text></g>';
  else{s+='<text x="'+cx+'" y="'+ty+'" font-size="13" class="b" text-anchor="middle">'+FM[g][i].replace("₂",'<tspan class="m">₂</tspan>')+'</text>';
   if(g===0&&i>=4)s+='<text x="'+(cx+11)+'" y="'+(yc-3)+'" font-size="10" class="g">※</text>'}
 })});
 return '<div class="fig"><svg viewBox="0 0 340 244" role="img" aria-label="'+(blank?"単体の表。非金属は、水素、酸素、窒素、塩素、炭素、硫黄。金属は、ナトリウム、カリウム、マグネシウム、カルシウム、アルミニウム、バリウム、銀、銅、亜鉛、鉄、金、水銀。それぞれの化学式が空欄":"単体の表。非金属は、水素H2、酸素O2、窒素N2、塩素Cl2、炭素C、硫黄S。金属は、ナトリウムNa、カリウムK、マグネシウムMg、カルシウムCa、アルミニウムAl、バリウムBa、銀Ag、銅Cu、亜鉛Zn、鉄Fe、金Au、水銀Hg")+'">'+s+'</svg></div>'}
/* 名前・元素記号・化学式:罫線なしの行(2-2の解答と同じ形) */
var HC='font-size:.8rem;color:var(--muted)';
function r3(a,b,c){return '<span>'+a+'</span><span>'+b+'</span><span>'+c+'</span>'}
var T1='<div style="display:grid;grid-template-columns:max-content max-content max-content;column-gap:1.6rem;row-gap:.1rem;align-items:baseline;margin:.6rem 0 1rem">'+
 '<span style="'+HC+'">名前</span><span style="'+HC+'">元素記号</span><span style="'+HC+'">化学式</span>'+
 r3('水素','<b>H</b>','<b>H<span class="m">₂</span></b>')+
 r3('亜鉛','<b>Zn</b>','<b>Zn</b>')+'</div>';
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var POINT=hdg('単体の化学式',true)+
 '<p>'+nw('単体は、')+nw('1種類の元素で')+nw('できている物質です。')+'</p>'+T1+
 '<p>'+nw('単体の化学式では、')+nw('非金属は分子をつくるので、')+nw('<span class="m">2</span>がつきます。')+nw('金属は、')+nw('元素記号のままです。')+'</p>'+
 fig(false)+SM+'※ '+nw('炭素(C)と硫黄(S)は')+nw('非金属ですが、')+nw('中学理科では、')+nw('単体で分子をつくらないと')+nw('考えてかまいません。')+'</p>'+
 hdg('金属の性質')+
 '<p>'+nw('金属には、')+nw('金属光沢、')+nw('電気伝導性、')+nw('熱伝導性、')+nw('展性、')+nw('延性があります。')+'</p>';
var ANS={};FM.forEach(function(a,g){a.forEach(function(f,i){ANS["k"+(g*6+i)]=f})});
var CH=["Cu","H₂","Na","Cl₂","Zn","C","Mg","O₂","Ag","Al","N₂","K","Fe","S","Ca","Au","Ba","Hg"];
window.UNIT={
no:"2-1",title:"元素記号と化学式(単体)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>'+nw('次の単体の化学式を、')+nw('下の語群から選んで、')+nw('表の空欄に')+nw('入れなさい。')+'</p>',
 parts:[{type:"tree",svg:fig(true),answers:ANS,choices:CH}]}
]};
})();
