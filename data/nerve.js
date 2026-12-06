(function(){
var INK="#26303b",BLUE="#1f5fa8",RED="#c2410c",GRAY="#8a949f",FILL="#eceff2";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function svgY(y0,h,label,body){return '<div class="fig"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 先は(x2,y2)。頭は「く」の字 */
function arr(x1,y1,x2,y2,k,w){var a=Math.atan2(y2-y1,x2-x1);k=k||INK;w=w||1.5;
 function p(t){return n(x2-7*Math.cos(a+t))+','+n(y2-7*Math.sin(a+t))}
 return line(x1,y1,x2,y2,k,w)+'<path d="M'+p(.5)+' L'+n(x2)+','+n(y2)+' L'+p(-.5)+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
/* 空欄(点線の枠) */
function box(id,cx,cy,w,h,fs){
 return '<g class="bl" data-b="'+id+'"><rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4"/>'+
  '<text class="bt" x="'+n(cx)+'" y="'+n(cy+fs*.36)+'" font-size="'+fs+'" text-anchor="middle"></text>'+
  '<text class="bm" x="'+n(cx+w/2-2)+'" y="'+n(cy-h/2+10)+'" font-size="12" text-anchor="end"></text></g>'}
function node(mode,id,cx,cy,w,h,fs,txt,cls){
 if(mode==="blank")return box(id,cx,cy,w,h,fs);
 return '<rect x="'+n(cx-w/2)+'" y="'+n(cy-h/2)+'" width="'+w+'" height="'+h+'" rx="4" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(cx,cy+fs*.36,fs,txt,cls,"middle")}
/* 大脳の枠：名前が見える版では、参考の図と同じ大脳のアイコンを上に置く。空欄版には入れない（答えが分かってしまうため） */
function nodeBrain(mode){
 if(mode==="blank")return box("a4",298,92,60,100,13);
 return '<rect x="268" y="42" width="60" height="100" rx="4" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+
  im(ICB,276,56,44,34)+TN(298,122,13,"大脳","b","middle")}
function lab(mode,id,cx,cy,w,txt){return mode==="blank"?box(id,cx,cy,w,22,13):T(cx,cy+5,13,txt,"b","middle")}

/* ---------- 神経の図：左＝感覚器官・運動器官、まん中＝末梢神経(点線の枠)、右＝中枢神経(灰色の面)
   青＝意識した反応(大脳を通る)、赤＝反射(脊髄で折り返す)。2本の線は、共通の区間を、並べて通る(赤が内側)
   mode＝"point"(名前を書く)、"blank"(問題：空欄8個) ---------- */
function nerve(mode){
 var s='',lb;
 /* 横の流れ：感覚器官 → 感覚神経 → 脊髄 → 大脳。右の灰色の面＝中枢神経、まん中の点線の枠＝末梢神経 */
 s+='<rect x="168" y="32" width="168" height="120" rx="8" fill="'+FILL+'"/>'+
  '<rect x="80" y="32" width="80" height="120" rx="8" fill="none" stroke="'+GRAY+'" stroke-width="1.2" stroke-dasharray="4 3"/>'+
  lab(mode,"a7",252,16,78,"中枢神経")+lab(mode,"a8",120,16,78,"末梢神経")+
  T(34,22,13,"刺激","b","middle")+arr(28,30,28,48,BLUE)+arr(40,30,40,48,RED)+
  node(mode,"a1",34,62,60,26,12,"感覚器官","b")+arr(66,56,86,56,BLUE)+arr(66,68,86,68,RED)+
  node(mode,"a2",120,62,64,26,13,"感覚神経","b")+arr(154,56,174,56,BLUE)+arr(154,68,174,68,RED)+
  node(mode,"a3",206,92,60,100,13,"脊髄","b")+
  nodeBrain(mode)+
  node(mode,"a5",120,122,64,26,13,"運動神経","b")+
  node(mode,"a6",34,122,60,26,12,"運動器官","b")+
  /* 反射(赤)：脊髄の中で折り返す */
  line(176,68,186,68,RED,1.5)+line(186,68,186,116,RED,1.5)+line(186,116,176,116,RED,1.5)+
  /* 意識した反応(青)：脊髄を通りぬけて大脳へ、大脳から脊髄を通りぬけて運動神経へ */
  line(176,56,236,56,BLUE,1.5)+arr(236,56,266,56,BLUE)+arr(268,128,238,128,BLUE)+line(236,128,176,128,BLUE,1.5)+
  arr(176,116,154,116,RED)+arr(176,128,154,128,BLUE)+
  arr(86,116,66,116,RED)+arr(86,128,66,128,BLUE)+
  arr(28,136,28,154,BLUE)+arr(40,136,40,154,RED)+T(34,172,13,"反応","b","middle")+
  /* 見本(右下) */
  line(168,168,186,168,BLUE,2)+T(191,172,12,"意識した反応","v b")+line(272,168,290,168,RED,2)+T(295,172,12,"反射","m b");
 lb=mode==="blank"?"神経の図。名前の欄が8つあり、すべて空欄。欄の間は、信号が伝わる向きを示す矢印や線でつながっている。線は2通りの道すじを表し、右下に見本がある。":
  "神経の図。左に感覚器官と運動器官、まん中に感覚神経と運動神経を囲む点線の枠(末梢神経)、右に脊髄と大脳を囲む灰色の面(中枢神経)。青い線は意識した反応の道すじで、刺激から、感覚器官、感覚神経、脊髄を通って、右の大脳へ進み、大脳から脊髄を通って、運動神経、運動器官、反応と進む。赤い線は反射の道すじで、感覚神経から脊髄に入り、脊髄で折り返して、運動神経に出る。大脳は通らない。";
 return svgY(0,180,lb,s)}

/* ---------- 補充の図：10人の輪。矢印は、信号が伝わる向き ---------- */
function ring(ans){
 var cx=170,cy=106,R=78,P=[],i,s='',a,u,v,dx,dy,l;
 for(i=0;i<10;i++){a=(-90+36*i)*Math.PI/180;P.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}
 for(i=0;i<10;i++){u=P[i];v=P[(i+1)%10];dx=v[0]-u[0];dy=v[1]-u[1];l=Math.hypot(dx,dy);
  s+=arr(u[0]+14*dx/l,u[1]+14*dy/l,v[0]-14*dx/l,v[1]-14*dy/l,INK,1.5)}
 for(i=0;i<10;i++)s+='<circle cx="'+n(P[i][0])+'" cy="'+n(P[i][1])+'" r="12" fill="'+(i?"#fff":FILL)+'" stroke="'+INK+'" stroke-width="1.2"/>'+TN(P[i][0],P[i][1]+5,13,i+1,"b","middle");
 if(ans)s+=T(cx,90,14,"一周 2.5秒","b","middle")+T(cx,111,13,"÷10人","g","middle")+T(cx,132,12,"1人あたり","g","middle")+T(cx,157,22,"0.25秒","b","middle");
 else s+=T(cx,100,13,"一周","g","middle")+T(cx,124,22,"2.5秒","b","middle");
 return svgY(0,208,"10人が輪になって手をつないだ図。1から10の番号の丸が輪になり、矢印が時計まわりに、次の人へ向かう。1の丸が1人目で、はじめにとなりの手をにぎる。1人目が、にぎられたと感じて、にぎり返すまでが2.5秒"+(ans?"。1人あたりは、0.25秒":""),s)}

/* ---------- アイコン：炎と手は自作のSVG。脳・耳・目は、塾長提供のPNG(灰色にそろえて、64〜96pxに縮小して、埋め込み) ---------- */
function SV(x){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+x+'</svg>')}
var GG="#5d6874";
var ICH=SV('<g fill="'+GG+'"><rect x="14" y="30" width="36" height="28" rx="10"/><rect x="14" y="12" width="7" height="30" rx="3.5"/><rect x="23" y="6" width="7" height="36" rx="3.5"/><rect x="32" y="6" width="7" height="36" rx="3.5"/><rect x="41" y="12" width="7" height="30" rx="3.5"/><path d="M14,40 C8,34 4,34 3,38 C3,44 10,52 18,54 Z"/></g>'),
 ICB="data/nerve-brain.png",ICE="data/nerve-ear.png",ICY="data/nerve-eye.png";
function im(u,x,y,w,h){return '<image href="'+u+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>'}

/* ---------- 参考の図：からだの感覚器官は、脊髄を通る。目・耳など(頭部)は、脊髄を通らず、脳神経で大脳へ ---------- */
function figRef(){
 var s=im(ICH,10,24,32,32)+T(26,72,12,"皮ふなど","g","middle")+
  arr(52,40,108,40,BLUE)+T(80,33,12,"感覚神経","v b","middle")+
  '<rect x="110" y="27" width="60" height="26" rx="4" fill="#fff" stroke="'+GRAY+'" stroke-width="1.2"/>'+TN(140,45.7,13,"脊髄","b","middle")+
  arr(172,40,258,66,BLUE)+
  im(ICY,8,107,31,26)+im(ICE,46,100,24,40)+T(44,156,12,"目・耳・鼻など","g","middle")+
  arr(80,120,258,98,BLUE)+T(160,102,12,"脳神経","v b","middle")+T(172,136,12,"脊髄を通らない","g","middle")+
  im(ICB,262,58,62,48)+T(293,126,12,"大脳","b","middle");
 return svgY(0,168,"感覚器官から大脳への道すじの図。上は、皮ふなどの感覚器官で、感覚神経、脊髄を通って、大脳へ。下は、目・耳・鼻などの特別な感覚器官で、脳神経を通って、脊髄を通らずに、大脳へ",s)}

/* ---------- 文章 ---------- */
var M=function(t){return '<span class="m">'+t+'</span>'},V=function(t){return '<span class="v">'+t+'</span>'};
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function j(){return Array.prototype.slice.call(arguments).map(nw).join('')}
/* 解答の番号つき計算：番号の列と中身の列 */
function ql(k,h){return '<div style="display:grid;grid-template-columns:2.4rem 1fr;margin:.7rem 0"><span>'+k+'</span><span>'+h+'</span></div>'}

var POINT=hdg('中枢神経と末梢神経',true)+
 '<p>'+j('脳と脊髄を<b>中枢神経</b>、','感覚神経と運動神経を','<b>末梢神経</b>といいます。')+'</p>'+
 hdg('意識した反応と反射')+nerve("point")+
 '<p>'+nw(V('<b>意識した反応</b>')+'：')+j('刺激の信号は、','脊髄を通って、','大脳に伝わります。','大脳が決めた命令は、','脊髄を通って、','運動器官に伝わります。')+'</p>'+
 '<p>'+nw(M('<b>反射</b>')+'：')+j('刺激に対して、','意識とは関係なく','起こる反応です。','命令が大脳を通らず、','脊髄から直接出るので、','反応が速くなります。')+'</p>'+
 SM+'※ '+j('反射のときも、','刺激の信号は','大脳に伝わります。','そのため、','反応したあとで、','刺激を感じます。')+'</p>';

var QBODY='<p>'+j('刺激が伝わる道すじです。','矢印は、信号が伝わる向きです。','空欄に入る名前を、','下の語群から選びなさい。')+'</p>';
var ANS8={a1:"感覚器官",a2:"感覚神経",a3:"脊髄",a4:"大脳",a5:"運動神経",a6:"運動器官",a7:"中枢神経",a8:"末梢神経"};
var CH=["脊髄","運動器官","脳神経","中枢神経","感覚神経","大脳","末梢神経","感覚器官","運動神経"];
var ANSW=nerve("point")+'<p>'+j('図のとおりです。')+'</p>';

var SBODY='<p>'+j('10人が輪になって、','手をつないだ。','1人目が、','となりの人の手を','にぎる。','にぎられた人は、','すぐに次の人の手を','にぎり返す。','これを次々と','くり返して、','1人目が、','にぎられたと感じて、','にぎり返すまでに、','2.5秒かかった。')+'</p>'+ring(false)+
 '<p>'+j('1人から次の人へ','伝わる時間は、','どこも同じとする。','神経の道すじの長さは、','1人から次の人まで','1.5mとする。','(1)(2)に答えなさい。')+'</p>'+
 SM+'※ '+j('「にぎられたと感じて、','にぎり返す」までを、','1回の伝わりと','考えます。')+'</p>';
var SOL2=ring(true)+
 ql('(1)',j('10回伝わるので、','図のとおり、','<b>0.25秒</b>です。'))+
 ql('(2)',nw('速さ ＝ 距離 ÷ 時間 より、')+'<br>'+nw('1.5m ÷ 0.25秒 ＝ <b>6m/s</b>'))+
 SM+'※ '+j('判断の時間もふくむので、','実際の神経の速さより、','ずっと遅い値になります。')+'</p>';

var REF='<p>'+j('顔(頭部)にある','特別な感覚器官','(目・耳・鼻など)が','受けた刺激は、','脊髄を通らず、','<b>脳神経</b>から直接、','大脳に伝わります。')+'</p>'+figRef()+
 SM+'※ '+j('明るい所で','瞳が小さくなる反応は、','目の刺激による反射です。','この反射も、','脊髄を通らず、','脳神経を通ります。')+'</p>';

window.UNIT={
no:"2-15",title:"神経と反射",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[{type:"tree",svg:nerve("blank"),answers:ANS8,choices:CH}]},
{type:"answer",html:ANSW},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1) 伝わる時間",unit:"秒",type:"number",accept:[0.25],tol:0.005},
  {label:"(2) 伝わる速さ",unit:"m/s",type:"number",accept:[6],tol:0.05}
 ],
 solution:SOL2},
{type:"text",title:"参考：目や耳の刺激は、脊髄を通らない",html:REF}
]};
})();
