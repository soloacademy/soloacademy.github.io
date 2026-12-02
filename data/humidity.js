(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",GRAY="#8a949f",MUTED="#5d6874",TINT="#f7d8c8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'" style="stroke:none"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function L(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function R(x,y,w,h,f,k,sw,dash){return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+f+'" stroke="'+k+'" stroke-width="'+(sw||1)+'"'+(dash?' stroke-dasharray="4 3"':'')+'/>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function ar(x1,x2,y,k){return L(x1,y,x2,y,k,1.5)+'<path d="M'+(x2-5)+','+(y-4)+' L'+x2+','+y+' L'+(x2-5)+','+(y+4)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}

/* ---------- 厳選ポイントの図：水蒸気13.6g/m³の空気を冷やす(箱＝飽和水蒸気量、色つきの棒＝水蒸気量。縮尺 1g＝3.2px) ---------- */
function figBox(){
 var S=3.2,yb=150,CX=[48,160,272],TP=[28,16,10],SAT=[27.2,13.6,9.4],VAP=13.6,HUM=["50%","100%","100%"],s='',i,cx,h,vh;
 for(i=0;i<3;i++){cx=CX[i];h=SAT[i]*S;vh=Math.min(VAP,SAT[i])*S;
  s+=R(cx-25,yb-vh,50,vh,TINT,"none",0)+R(cx-25,yb-h,50,h,"none",BLUE,2)+
   TN(cx,yb-vh/2+5,14,"13.6","m b","middle")+
   T(cx+29,yb-h+13,14,SAT[i],"v b")+
   T(cx,26,15,TP[i]+"℃","b","middle")+
   T(cx,172,14,"湿度 "+HUM[i],"b","middle")}
 s+=R(CX[2]-25,yb-SAT[2]*S-(VAP-SAT[2])*S,50,(VAP-SAT[2])*S,"none",RED,1.5,true)+
  T(CX[1],192,14,"露点","b","middle")+T(CX[2],192,14,"水滴 4.2g","m b","middle")+
  T(104,14,12,"冷やす","g","middle")+ar(82,126,21,MUTED)+T(216,14,12,"冷やす","g","middle")+ar(194,238,21,MUTED)+
  R(14,206,16,12,TINT,RED,1.2)+T(36,217,13,"水蒸気量","m b")+R(132,206,16,12,"#fff",BLUE,2)+T(154,217,13,"飽和水蒸気量","v b");
 return svg(226,"水蒸気量13.6g/m³の空気を冷やしていく3コマの図。箱の大きさが飽和水蒸気量、色つきの棒が水蒸気量。28℃は、飽和水蒸気量が27.2で、箱の半分だけ水蒸気が入っていて、湿度は50%。16℃は、飽和水蒸気量が13.6で、箱がいっぱいになり、湿度は100%で、ここが露点。10℃は、飽和水蒸気量が9.4で、箱に入りきらず、あふれた4.2gが水滴になる。湿度は100%",s)}

/* ---------- 表(厳選ポイント・問題・解答で共通)。hl＝{気温:[色のclass,右に書く小さい番号]} ---------- */
var ROWS=[[28,"27.2"],[22,"19.4"],[16,"13.6"],[10,"9.4"]];
function tbl(hl){
 var CS='text-align:center;padding:.25rem .9rem;',CD=CS+'background:#fff;',
  TG='border:0;background:none;text-align:left;padding:.25rem .2rem .25rem .5rem;font-size:.8rem;color:var(--muted)',
  s='<table style="margin:.6rem 0;line-height:1.5"><tr><th style="'+CS+'">気温</th><th style="'+CS+'"><span class="v">飽和水蒸気量</span><br><span style="font-size:.75rem;font-weight:400;color:var(--muted)">(g/m³)</span></th>'+(hl?'<th style="border:0;background:none"></th>':'')+'</tr>';
 ROWS.forEach(function(r){var h=hl&&hl[r[0]];
  s+='<tr><td style="'+CD+'">'+r[0]+'℃</td><td style="'+CD+'">'+(h?'<b class="'+h[0]+'">'+r[1]+'</b>':r[1])+'</td>'+(hl?'<td style="'+TG+'">'+(h?h[1]:'')+'</td>':'')+'</tr>'});
 return s+'</table>'}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
var M=function(t){return '<span class="m">'+t+'</span>'},V=function(t){return '<span class="v">'+t+'</span>'};
var MK=function(t){return '<span style="color:var(--muted);font-size:.8rem;margin-right:.3rem">'+t+'</span>'};

var POINT=hdg('飽和水蒸気量',true)+
 '<p>'+nw('空気1m³がふくむことのできる、')+nw('水蒸気の最大の量を、')+nw('<b>飽和水蒸気量</b>といいます。')+'</p>'+tbl(null)+
 SM+'※ '+nw('g/m³は、')+nw('空気1m³にふくまれる')+nw('水蒸気の質量です。')+'</p>'+
 hdg('湿度')+
 '<p>'+nw('ふくまれている水蒸気の量が、')+nw('飽和水蒸気量の')+nw('何%にあたるかを、')+nw('<b>湿度</b>といいます。')+'</p>'+
 '<div class="formula" style="white-space:normal;padding:.8rem 1rem"><span style="font-size:.95rem">湿度(%) ＝ <span class="frac"><span class="m">水蒸気量</span><span class="v">飽和水蒸気量</span></span> × 100</span></div>'+
 hdg('露点')+
 '<p>'+nw('空気を冷やしたとき、')+nw('水蒸気が水滴に')+nw('なり始める温度を、')+nw('<b>露点</b>といいます。')+'<br>'+nw('露点では、')+nw('湿度が100%になります。')+'</p>'+
 '<p>'+nw('露点より低くなると、')+nw('ふくみきれない分が、')+nw('水滴になります。')+'</p>'+figBox();

var QBODY='<p>'+nw('気温28℃の空気1m³に、')+nw('水蒸気が19.4g')+nw('ふくまれている。')+nw('表を使って、')+nw('(1)〜(3)を求めなさい。')+'</p>'+tbl(null)+
 SM+'※ '+nw('(1)は、')+nw('小数第2位を四捨五入して、')+nw('小数第1位まで')+nw('求めます。')+'</p>';

var ANS='<p>'+nw('表から、')+nw('必要な値を')+nw('読み取ります。')+'</p>'+tbl({28:["v","(1)"],22:["m","(2)"],16:["v","(3)"]})+
 '<p>(1) 湿度<br>'+MK('①')+nw('28℃の飽和水蒸気量：')+'<b class="v">27.2</b><br>'+
  MK('②')+M('19.4')+' ÷ '+V('27.2')+' × 100 ＝ 約<b>71.3%</b></p>'+
 '<p>(2) 露点：'+nw('飽和水蒸気量が')+M('<b>19.4</b>')+nw('になる気温は、')+'<b>22℃</b></p>'+
 '<p>(3) 水滴<br>'+MK('①')+nw('16℃の飽和水蒸気量：')+'<b class="v">13.6</b><br>'+
  MK('②')+M('19.4')+' − '+V('13.6')+' ＝ <b>5.8g</b></p>';

var SBODY='<p>'+nw('ある空気の、')+nw('露点は10℃で、')+nw('気温は22℃だった。')+nw('表を使って、')+nw('(1)(2)を求めなさい。')+'</p>'+tbl(null)+
 SM+'※ '+nw('(2)は、')+nw('小数第2位を四捨五入して、')+nw('小数第1位まで')+nw('求めます。')+'</p>';
var SOL='<p>'+nw('表から、')+nw('必要な値を')+nw('読み取ります。')+'</p>'+tbl({10:["m","(1)"],22:["v","(2)"]})+
 '<p>(1) '+nw('露点では、')+nw('水蒸気量と')+nw('飽和水蒸気量が')+nw('等しいので、')+'<b class="m">9.4g</b></p>'+
 '<p>(2) 湿度<br>'+MK('①')+nw('22℃の飽和水蒸気量：')+'<b class="v">19.4</b><br>'+
  MK('②')+M('9.4')+' ÷ '+V('19.4')+' × 100 ＝ 約<b>48.5%</b></p>';

window.UNIT={
no:"2-20",title:"湿度と露点",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {label:"(1) 湿度",unit:"%",type:"number",accept:[71.3],tol:0.06},
  {label:"(2) 露点(表の気温)",unit:"℃",type:"number",accept:[22],tol:0.5},
  {label:"(3) 16℃まで冷やしたとき、水滴になる量",unit:"g",type:"number",accept:[5.8],tol:0.05}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1) 空気1m³にふくまれる水蒸気の量",unit:"g",type:"number",accept:[9.4],tol:0.05},
  {label:"(2) 湿度",unit:"%",type:"number",accept:[48.5],tol:0.06}
 ],
 solution:SOL}
]};
})();
