(function(){
var BLUE="#1f5fa8",RED="#c2410c",MUTED="#5d6874",TINT="#f7d8c8",MN="\u2212";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,fs,t,c,a){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'" style="stroke:none"'+(a?' text-anchor="'+a+'"':'')+(c?' class="'+c+'"':'')+'>'+t+'</text>'}
function L(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function R(x,y,w,h,f,k,sw,dash){return '<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+f+'" stroke="'+k+'" stroke-width="'+(sw||1)+'"'+(dash?' stroke-dasharray="4 3"':'')+'/>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function ar(x1,x2,y,k){return L(x1,y,x2,y,k,1.5)+'<path d="M'+(x2-5)+','+(y-4)+' L'+x2+','+y+' L'+(x2-5)+','+(y+4)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}

/* ---------- 図：空気1m³を冷やす(箱＝飽和水蒸気量、色つきの棒＝水蒸気量。縮尺 1g＝3.2px) ----------
   p＝{t:気温, sat:飽和水蒸気量, vap:水蒸気量, hum:湿度の文字, note:下の注, nc:注の色}
   答えの図(A＝true)では、問われた数値(p.at・p.av・p.ah・p.an)だけを黒の太字にし、ほかは灰色にする */
var S=3.2,YB=150;
function panel(p,cx,A){
 var h=p.sat*S,full=p.vap>=p.sat,vh=Math.min(p.vap,p.sat)*S,s='';
 s+=R(cx-25,YB-vh,50,vh,TINT,"none",0)+R(cx-25,YB-h,50,h,"none",BLUE,2);
 if(!full)s+=TN(cx,YB-vh/2+5,14,p.vap,A?(p.av?"b":"g"):"m b","middle");
 if(p.vap>p.sat)s+=R(cx-25,YB-h-(p.vap-p.sat)*S,50,(p.vap-p.sat)*S,"none",RED,1.5,true);
 s+=T(cx+29,YB-h+13,14,p.sat,A?"g":"v b")+
  T(cx,26,15,p.t+"℃",A?(p.at?"b":"g"):"b","middle")+
  T(cx,172,14,"湿度 "+p.hum,A?(p.ah?"b":"g"):"b","middle");
 if(p.note)s+=T(cx,192,14,p.note,A?(p.an?"b":"g"):(p.nc||"b"),"middle");
 return s}
function fig(P,A,label){
 var CX=P.length===3?[48,160,272]:[100,240],s='',i;
 P.forEach(function(p,k){s+=panel(p,CX[k],A)});
 for(i=0;i<P.length-1;i++)s+=T((CX[i]+CX[i+1])/2,14,12,"冷やす","g","middle")+ar(CX[i]+34,CX[i+1]-34,21,MUTED);
 if(!A)s+=R(14,206,16,12,TINT,"none",0)+T(36,217,13,"水蒸気量","m b")+R(132,206,16,12,"#fff",BLUE,2)+T(154,217,13,"飽和水蒸気量","v b");
 return svg(A?204:226,label,s)}

/* ---------- 厳選ポイントの図：水蒸気13.6g/m³の空気を冷やす ---------- */
function figPoint(){
 return fig([
  {t:28,sat:27.2,vap:13.6,hum:"50%"},
  {t:16,sat:13.6,vap:13.6,hum:"100%",note:"露点"},
  {t:10,sat:9.4,vap:13.6,hum:"100%",note:"水滴 4.2g",nc:"m b"}],false,
  "水蒸気量13.6g/m³の空気を冷やしていく3コマの図。箱の大きさが飽和水蒸気量、色つきの棒が水蒸気量。28℃は、飽和水蒸気量が27.2で、箱の半分だけ水蒸気が入っていて、湿度は50%。16℃は、飽和水蒸気量が13.6で、箱がいっぱいになり、湿度は100%で、ここが露点。10℃は、飽和水蒸気量が9.4で、箱に入りきらず、あふれた4.2gが水滴になる。湿度は100%")}

/* ---------- 問題の解答の図：水蒸気19.4gの空気を冷やす ---------- */
function figAns(){
 return fig([
  {t:28,sat:27.2,vap:19.4,hum:"約71.3%",ah:true},
  {t:22,sat:19.4,vap:19.4,hum:"100%",note:"露点",at:true},
  {t:16,sat:13.6,vap:19.4,hum:"100%",note:"水滴 5.8g",an:true}],true,
  "水蒸気量19.4g/m³の空気を冷やしていく3コマの図。28℃は、飽和水蒸気量が27.2で、湿度は約71.3%。22℃は、飽和水蒸気量が19.4で、箱がいっぱいになり、湿度は100%で、ここが露点。16℃は、飽和水蒸気量が13.6で、箱に入りきらず、あふれた5.8gが水滴になる")}

/* ---------- 補充の解答の図：露点10℃、気温22℃の空気 ---------- */
function figSol(){
 return fig([
  {t:22,sat:19.4,vap:9.4,av:true,hum:"約48.5%",ah:true},
  {t:10,sat:9.4,vap:9.4,hum:"100%",note:"露点"}],true,
  "露点が10℃の空気の図。22℃は、飽和水蒸気量が19.4で、水蒸気量は9.4。湿度は約48.5%。10℃は、飽和水蒸気量が9.4で、箱がいっぱいになり、湿度は100%で、ここが露点")}

/* ---------- 表(厳選ポイント・問題で共通) ---------- */
var ROWS=[[28,"27.2"],[22,"19.4"],[16,"13.6"],[10,"9.4"]];
function tbl(){
 var CS='text-align:center;padding:.25rem .9rem;',CD=CS+'background:#fff;',
  s='<table style="margin:.6rem 0;line-height:1.5"><tr><th style="'+CS+'">気温</th><th style="'+CS+'"><span class="v">飽和水蒸気量</span><br><span style="font-size:.75rem;font-weight:400;color:var(--muted)">(g/m³)</span></th></tr>';
 ROWS.forEach(function(r){s+='<tr><td style="'+CD+'">'+r[0]+'℃</td><td style="'+CD+'">'+r[1]+'</td></tr>'});
 return s+'</table>'}

/* ---------- 厳選ポイントの図：飽和水蒸気量の曲線(表の4点を通る。10℃〜28℃だけ描く) ---------- */
function figCurve(){
 var X0=44,Y0=160,SX=9.2,SY=4.67,P=ROWS.map(function(r){return [X0+r[0]*SX,Y0-parseFloat(r[1])*SY]}).reverse(),
  s=L(X0,Y0,X0+30*SX+6,Y0,MUTED,1.2)+L(X0,Y0,X0,Y0-30*SY-8,MUTED,1.2),d='M'+n(P[0][0])+','+n(P[0][1]),i,a,b,c,e;
 for(i=0;i<P.length-1;i++){
  a=P[i-1]||P[i];b=P[i];c=P[i+1];e=P[i+2]||c;
  d+=' C'+n(b[0]+(c[0]-a[0])/6)+','+n(b[1]+(c[1]-a[1])/6)+' '+n(c[0]-(e[0]-b[0])/6)+','+n(c[1]-(e[1]-b[1])/6)+' '+n(c[0])+','+n(c[1])}
 s+='<path d="'+d+'" fill="none" stroke="'+BLUE+'" stroke-width="2.4" stroke-linecap="round"/>';
 P.forEach(function(q){s+='<circle cx="'+n(q[0])+'" cy="'+n(q[1])+'" r="4" fill="'+BLUE+'"/>'});
 ROWS.forEach(function(r){s+=T(X0+r[0]*SX,Y0+16,12,r[0],"g","middle")});
 [10,20].forEach(function(v){s+=L(X0-4,Y0-v*SY,X0,Y0-v*SY,MUTED,1.2)+T(X0-8,Y0-v*SY+4,12,v,"g","end")});
 s+=T(4,14,12,"飽和水蒸気量(g/m³)","v b")+T(336,Y0+30,12,"気温(℃)","g","end");
 return svg(194,"飽和水蒸気量の曲線グラフ。横軸は気温(℃)、縦軸は飽和水蒸気量(g/m³)。10℃の9.4、16℃の13.6、22℃の19.4、28℃の27.2の4つの点を、右上がりのなめらかな曲線でつないでいる。気温が高いほど、飽和水蒸気量は大きい",s)}

/* ---------- 文章 ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
/* 解答の番号つき計算：番号の列と中身の列 */
function ql(k,rows){return '<div style="display:grid;grid-template-columns:2.4rem 1fr;margin:.7rem 0"><span>'+k+'</span><span>'+rows.join('<br>')+'</span></div>'}

var POINT=hdg('飽和水蒸気量',true)+
 '<p>'+nw('空気1m³がふくむことのできる、')+nw('水蒸気の最大の量を、')+nw('<b>飽和水蒸気量</b>といいます。')+'</p>'+tbl()+
 SM+'※ '+nw('g/m³は、')+nw('空気1m³にふくまれる')+nw('水蒸気の質量です。')+'</p>'+figCurve()+
 SM+'※ '+nw('曲線の点は、')+nw('表の値です。')+nw('気温が高いほど、')+nw('飽和水蒸気量は')+nw('大きくなります。')+'</p>'+
 hdg('湿度')+
 '<p>'+nw('ふくまれている水蒸気の量が、')+nw('飽和水蒸気量の')+nw('何%にあたるかを、')+nw('<b>湿度</b>といいます。')+'</p>'+
 '<div class="formula" style="white-space:normal;padding:.8rem .7rem"><span style="font-size:.9rem;white-space:nowrap">湿度(%) ＝ <span class="frac"><span class="m">水蒸気量</span><span class="v">飽和水蒸気量</span></span> × 100</span></div>'+
 hdg('露点')+
 '<p>'+nw('空気を冷やしたとき、')+nw('水蒸気が水滴に')+nw('なり始める温度を、')+nw('<b>露点</b>といいます。')+'<br>'+nw('露点では、')+nw('湿度が100%になります。')+'</p>'+
 '<p>'+nw('露点より低くなると、')+nw('ふくみきれない分が、')+nw('水滴になります。')+'</p>'+figPoint();

var QBODY='<p>'+nw('気温28℃の空気1m³に、')+nw('水蒸気が19.4g')+nw('ふくまれている。')+nw('この空気を冷やしていく。')+nw('表を使って、')+nw('(1)〜(3)を求めなさい。')+'</p>'+tbl()+
 SM+'※ '+nw('(1)は、')+nw('小数第2位を四捨五入して、')+nw('小数第1位まで求めます。')+'</p>';

var ANS=figAns()+
 ql('(1)',[nw('湿度 ＝ 水蒸気量 ÷')+nw('飽和水蒸気量 × 100'),nw('＝ 19.4 ÷ 27.2 × 100'),nw('＝ 約<b>71.3%</b>')])+
 ql('(2)',[nw('飽和水蒸気量が19.4になる')+nw('気温を、表から読みます。'),nw('露点 ＝ <b>22℃</b>')])+
 ql('(3)',[nw('水滴 ＝ 水蒸気量 '+MN)+nw(' 飽和水蒸気量'),nw('＝ 19.4 '+MN+' 13.6'),nw('＝ <b>5.8g</b>')]);

var SBODY='<p>'+nw('ある空気1m³の、')+nw('露点は10℃で、')+nw('気温は22℃だった。')+nw('表を使って、')+nw('(1)(2)を求めなさい。')+'</p>'+tbl()+
 SM+'※ '+nw('(2)は、')+nw('小数第2位を四捨五入して、')+nw('小数第1位まで求めます。')+'</p>';

var SOL=figSol()+
 ql('(1)',[nw('露点では、')+nw('水蒸気量と')+nw('飽和水蒸気量が')+nw('等しい。'),nw('水蒸気量 ＝')+nw(' 10℃の')+nw('飽和水蒸気量'),nw('＝ <b>9.4g</b>')])+
 ql('(2)',[nw('湿度 ＝ 水蒸気量 ÷')+nw('飽和水蒸気量 × 100'),nw('＝ 9.4 ÷ 19.4 × 100'),nw('＝ 約<b>48.5%</b>')]);

window.UNIT={
no:"2-20",title:"湿度と露点",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {label:"(1) 湿度",unit:"%",type:"number",accept:[71.3],tol:0.06},
  {label:"(2) 露点",unit:"℃",type:"number",accept:[22],tol:0.5},
  {label:"(3) 16℃での水滴の量",unit:"g",type:"number",accept:[5.8],tol:0.05}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1) 水蒸気の量",unit:"g",type:"number",accept:[9.4],tol:0.05},
  {label:"(2) 湿度",unit:"%",type:"number",accept:[48.5],tol:0.06}
 ],
 solution:SOL}
]};
})();
