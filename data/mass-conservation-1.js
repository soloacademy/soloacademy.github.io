(function(){
var MN="\u2212";
var INK="#26303b",RED="#c2410c",GRAY="#b4bbc3",LIQ="#e3edf8";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function right(x1,x2,y){return line(x1,y,x2,y,INK,1.5)+'<path d="M'+n(x2-6)+','+n(y-5)+' L'+n(x2)+','+n(y)+' L'+n(x2-6)+','+n(y+5)+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
function up(x,y1,y2){return line(x,y1,x,y2,RED,1.5)+'<path d="M'+n(x-5)+','+n(y2+7)+' L'+n(x)+','+n(y2)+' L'+n(x+5)+','+n(y2+7)+'" fill="none" stroke="'+RED+'" stroke-width="1.5"/>'}
/* 容器：中心cx、上はしy0。o.lid＝ふた(閉)、o.open＝ふた(開けて、容器の右上に置く)、o.stone＝石灰石の粒、o.gas＝"in"(中にとどまる)か"out"(外へ逃げる) */
function flask(cx,y0,o){
 var W=60,H=64,x=cx-W/2,s='',i;
 s+='<rect x="'+n(x)+'" y="'+(y0+34)+'" width="'+W+'" height="'+(H-34)+'" fill="'+LIQ+'"/>'+
  '<path d="M'+n(x)+','+y0+' V'+(y0+H)+' H'+n(x+W)+' V'+y0+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"/>'+
  (o.nolabel?'':TN(cx,y0+45,12,"塩酸",null,"middle"));
 if(o.stone)[[-15,-4],[0,-4],[14,-4],[-7,-9]].forEach(function(p){
  s+='<ellipse cx="'+n(cx+p[0])+'" cy="'+(y0+H+p[1])+'" rx="6" ry="3.5" fill="'+GRAY+'" stroke="'+INK+'" stroke-width="1"/>'});
 if(o.lid)s+='<rect x="'+n(x-3)+'" y="'+(y0-6)+'" width="'+(W+6)+'" height="6" fill="'+GRAY+'" stroke="'+INK+'" stroke-width="1.2"/>';
 if(o.open)s+='<rect x="'+n(cx-9.6)+'" y="'+(y0-6)+'" width="'+(W+6)+'" height="6" fill="'+GRAY+'" stroke="'+INK+'" stroke-width="1.2"/>';
 if(o.gas==="in")s+=T(cx,y0+22,12,"CO₂","m b","middle");
 if(o.gas==="out")s+=up(cx-24,y0-4,y0-24)+up(cx-15,y0-4,y0-24)+T(cx-30,y0-10,12,"CO₂","m b","end");
 return s}

/* 厳選ポイントの図：反応前(密閉)→反応後(密閉)→ふたを開けた(数字なし)。石灰石は反応前だけ(完全に反応して残らない) */
function figPoint(){
 var y0=68,X=[52,152,258],s=T(X[0],20,13,"反応前(密閉)","b","middle")+T(X[1],20,13,"反応後(密閉)","b","middle")+T(X[2]+14,20,13,"ふたを開けた","b","middle")+
  flask(X[0],y0,{lid:true,stone:true})+flask(X[1],y0,{lid:true,gas:"in",nolabel:true})+flask(X[2],y0,{open:true,gas:"out",nolabel:true})+
  right(X[0]+36,X[1]-36,y0+30)+right(X[1]+36,X[2]-36,y0+30)+
  line(X[0]+14,y0+60,X[0]+36,y0+78,INK,1)+'<circle cx="'+(X[0]+14)+'" cy="'+(y0+60)+'" r="2.5" fill="'+INK+'"/>'+T(X[0]+38,y0+83,12,"石灰石","g")+
  T(102,170,14,"質量は変わらない","b","middle")+T(X[2],170,14,'質量が<tspan class="m">減る</tspan>',"b","middle");
 return svg(182,"容器に、うすい塩酸と石灰石を入れて反応させる図。左から、反応前の密閉した容器で、中は塩酸と石灰石。反応後の密閉した容器で、石灰石は反応してなくなり、二酸化炭素が中にとどまる。ふたを開けた容器で、二酸化炭素が外へ逃げる。左の2つは、質量は変わらない。右は、質量が減る",s)}

/* 問題・解答の図：反応前(500g)→反応後(密閉)→ふたを開けた(495g)。show＝答えを入れる */
function figQ(show){
 var y0=68,X=[52,152,258],s=T(X[0],20,13,"反応前(密閉)","b","middle")+T(X[1],20,13,"反応後(密閉)","b","middle")+T(X[2]+14,20,13,"ふたを開けた","b","middle")+
  flask(X[0],y0,{lid:true,stone:true})+flask(X[1],y0,{lid:true,gas:"in",nolabel:true})+flask(X[2],y0,{open:true,gas:"out",nolabel:true})+
  right(X[0]+36,X[1]-36,y0+30)+right(X[1]+36,X[2]-36,y0+30)+
  T(X[0],154,17,"500g","b","middle")+T(X[1],154,17,show?"500g":"(1)","b","middle")+T(X[2],154,17,"495g","b","middle");
 if(show)s+=T(X[2],178,14,"5g逃げた","b","middle");
 return svg(show?188:166,"左から、反応前の密閉した容器が500g。容器の中は、塩酸と石灰石。反応後の密閉した容器の質量が"+(show?"500g":"(1)")+"。ふたを開けると、二酸化炭素が逃げて、質量は495gになる"+(show?"。逃げた気体は5g":""),s)}

/* 表 */
function tbl(rows){
 return '<style>.tb7 th,.tb7 td{padding:.3rem .35rem;font-size:.85rem;line-height:1.5}</style><div style="overflow-x:auto"><table class="tb7" style="margin:.6rem 0">'+rows.map(function(r){
  return '<tr>'+r.map(function(c,j){return (j?'<td>':'<th>')+c+(j?'</td>':'</th>')}).join('')+'</tr>'}).join('')+'</table></div>'}
var R1=["石灰石<br>の質量(g)","1.0","2.0","3.0","4.0"],R2=["反応後の容器<br>全体の質量(g)","100.6","101.2","101.8","102.8"];
function M(t){return '<span class="m">'+t+'</span>'}
var R3=[M("二酸化炭素<br>の質量(g)"),"<b>0.4</b>","<b>0.8</b>","<b>1.2</b>","<b>1.2</b>"];
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}

var POINT=hdg('質量保存の法則',true)+
 '<p>'+nw('化学変化の前後で、')+nw('物質全体の質量が')+nw('変わらないことを、')+nw('<b>質量保存の法則</b>といいます。')+'</p>'+
 hdg('気体が発生する反応')+
 '<p>'+nw('うすい塩酸に、')+nw('石灰石(主成分は炭酸カルシウム)を')+nw('入れると、')+nw(M('二酸化炭素')+'が発生します。')+'</p>'+figPoint()+
 '<p>'+nw('ふたを開けると、')+nw('気体が逃げて、')+nw('質量が減ります。')+'</p>'+
 '<div class="formula">減った質量 ＝ '+M('発生した気体の質量')+'</div>'+
 '<p><b>'+nw('気体が発生する問題では、')+nw('逃げた気体の質量を、')+nw('表に書き込みましょう。')+'</b></p>';

var QBODY='<p>'+nw('密閉した容器に、')+nw('うすい塩酸と石灰石を入れて、')+nw('反応させた。')+nw('反応前の容器全体の質量は、')+nw('500gだった。')+'</p>'+figQ(false)+
 '<p>'+nw('反応後、')+nw('容器のふたを一度開け、')+nw('再び閉めて、')+nw('全体の質量をはかると、')+nw('495gだった。')+'</p>'+
 SM+'※ '+nw('図の灰色の粒は、')+nw('石灰石です。')+'</p>';

var ANS=figQ(true)+
 '<p>'+nw('(1) 密閉していると、')+nw('質量は変わらず、<b>500g</b>')+'</p>'+
 '<p>'+nw('(2) 500g '+MN+' 495g ＝ <b>5g</b>')+'</p>'+
 SM+'※ '+nw('減った質量が、')+nw('逃げた気体の質量です。')+'</p>';

var SBODY='<p>'+nw('うすい塩酸を入れた')+nw('容器全体の質量は、')+nw('100.0gだった。')+nw('この容器に、')+nw('質量を変えた石灰石を')+nw('それぞれ加えて、')+nw('完全に反応させた。')+nw('次の表は、')+nw('反応後の容器全体の質量を')+nw('はかった結果である。')+'</p>'+tbl([R1,R2])+
 SM+'※ '+nw('過不足なく反応するとは、')+nw('どちらも残らずに')+nw('反応することです。')+'</p>';

var SOL2='<p>'+nw('発生した二酸化炭素の質量は、')+nw('(100.0g ＋ 石灰石) '+MN+' 反応後の質量で')+nw('求めて、')+nw('表に書き込みます。')+'</p>'+tbl([R1,R2,R3])+
 '<p>'+nw('(1) 100.0 ＋ 1.0 '+MN+' 100.6 ＝ <b>0.4g</b>')+'</p>'+
 '<p>(2) '+nw('二酸化炭素が')+nw('1.2gで増えなくなる')+nw('石灰石の質量は、')+nw('<b>3.0g</b>です。')+'</p>'+
 '<p>'+nw('(3) 4.0g '+MN+' 3.0g ＝ <b>1.0g</b>')+'</p>'+
 SM+'※ '+nw('3.0gより多い分は、')+nw('反応せずに残ります。')+'</p>';

window.UNIT={
no:"2-7",title:"質量保存の法則(気体が発生する反応)",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {label:"(1) 反応後の、密閉した容器全体の質量",unit:"g",type:"number",accept:[500],tol:0.5},
  {label:"(2) 発生した気体の質量",unit:"g",type:"number",accept:[5],tol:0.05}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1) 石灰石1.0gのときの、二酸化炭素の質量",unit:"g",type:"number",accept:[0.4],tol:0.005},
  {label:"(2) 塩酸と過不足なく反応する石灰石の質量",unit:"g",type:"number",accept:[3],tol:0.05},
  {label:"(3) 石灰石4.0gのとき、反応せずに残った石灰石の質量",unit:"g",type:"number",accept:[1],tol:0.05}
 ],
 solution:SOL2}
]};
})();
