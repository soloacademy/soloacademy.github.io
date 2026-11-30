(function(){
var BOX="#b4bbc3",MUTED="#5d6874",RD="#c2410c",BL="#1f5fa8";
function n(v){return Math.round(v*10)/10}
function T(x,y,fs,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+fs+'"'+(cls?' class="'+cls+'"':'')+(anchor?' text-anchor="'+anchor+'"':'')+' style="stroke:none">'+txt+'</text>'}
function arr(x1,x2,y,k){return '<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="'+k+'" stroke-width="1.5"/><path d="M'+(x2-5)+','+(y-4)+' L'+x2+','+y+' L'+(x2-5)+','+(y+4)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}

/* ---------- 式の見せ方(3-2〜3-4と同じ形) ---------- */
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}

/* ---------- 図1：イオン化傾向の並び(16マス。1段目=10個、2段目=6個) ----------
   blank=false：元素記号と、下に語呂(灰色)。H₂は点線で、灰色(基準)。blank=true：空欄(問題用)。 */
var MT=["K","Ca","Na","Mg","Al","Zn","Fe","Ni","Sn","Pb","H₂","Cu","Hg","Ag","Pt","Au"];
var GO=["貸そう","か","な","ま","あ","あ","て","に","すん","な","ひ","ど","す","ぎる","借","金"];
var CW=30,PX=33.6,X0=4,YA=30,YB=86;
function cellXY(i){return i<10?[X0+i*PX,YA]:[X0+(i-10)*PX,YB]}
function figOrder(blank){
 var s=T(4,10,10,'イオンになりやすい(溶けやすい)','g')+T(336,101,10,'イオンになりにくい','g','end')+T(336,114,10,'(溶けにくい)','g','end'),i,p,x,y,cx,lab;
 for(i=0;i<16;i++){
  p=cellXY(i);x=p[0];y=p[1];cx=x+CW/2;
  if(blank){
   s+='<g class="bl" data-b="m'+(i+1)+'"><rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4"/>'+
    '<text class="bt" x="'+n(cx)+'" y="'+(y+20)+'" font-size="14" text-anchor="middle"></text>'+
    '<text class="bm" x="'+n(cx)+'" y="'+(y-4)+'" font-size="13" text-anchor="middle"></text></g>';
  }else{
   var h2=i===10;
   s+='<rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4" fill="#fff" stroke="'+BOX+'" stroke-width="1.2"'+(h2?' stroke-dasharray="4 3"':'')+'/>'+
    T(cx,y+20,14,MT[i],(h2?'g ':'')+'b','middle')+T(cx,y+43,10,GO[i],'g','middle');
  }
 }
 lab=blank?'イオン化傾向の並びの図。1段目は左から10個、2段目は左から6個の空欄が並ぶ。左上に「イオンになりやすい(溶けやすい)」、右下に「イオンになりにくい(溶けにくい)」と書いてある。空欄に、金属の元素記号とH₂を入れる':
  '金属のイオン化傾向の並びの図。1段目は、左から、K、Ca、Na、Mg、Al、Zn、Fe、Ni、Sn、Pb。2段目は、左から、H₂(点線で、基準)、Cu、Hg、Ag、Pt、Au。左ほどイオンになりやすく(溶けやすく)、右ほどイオンになりにくい(溶けにくい)。各マスの下に、語呂合わせの文字が小さく書いてある。';
 return '<div class="fig"><svg viewBox="0 0 340 '+(blank?122:134)+'" role="img" aria-label="'+lab+'">'+s+'</svg></div>'}
var ANS={},CH=["Cu","Zn","K","Ag","Mg","Pb","H₂","Au","Na","Fe","Hg","Ca","Sn","Al","Pt","Ni"];
MT.forEach(function(f,i){ANS["m"+(i+1)]=f});

/* ---------- 図2・図3：反応前の物質の下に、イオンと電子を縦に並べる(3-4の figNeut と同じ形) ----------
   4つの列：金属 / 水溶液のイオン / 金属イオン / 生じた物質。金属の列には、イオンと、失う電子(青)。電子は、右のイオンへ矢印で渡す */
function ibox(cx,y,w,txt,k,h){
 var c=k==="m"?RD:k==="v"?BL:BOX;h=h||20;
 return '<rect x="'+n(cx-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="#fff" stroke="'+c+'" stroke-width="1.3"/>'+
  T(cx,y+h/2+4.5,11,txt,(k==="x"?"":k+" ")+"b","middle")}
var C=[40,125,212,290],R1=36,R2=60;
function head(t,i,nm){return T(C[i],16,14,t,"","middle")+T(C[i],28,8.5,"("+nm+")","g","middle")}
/* 斜めの矢印(始点→終点。矢じりは終点の向きに合わせる) */
function diag(x1,y1,x2,y2,k){var a=Math.atan2(y2-y1,x2-x1),
 p1=[x2-6*Math.cos(a-.5),y2-6*Math.sin(a-.5)],p2=[x2-6*Math.cos(a+.5),y2-6*Math.sin(a+.5)];
 return '<line x1="'+x1+'" y1="'+y1+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="1.5"/><path d="M'+n(p1[0])+','+n(p1[1])+' L'+n(x2)+','+n(y2)+' L'+n(p2[0])+','+n(p2[1])+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
function figSub(o){
 /* o: m=金属 / mn=その名前 / mi=金属イオン / ion=水溶液のイオン / ionn=その名前 / pr=生じた物質 / prn=その名前 / prOne=生じた物質が1つ(H₂) / lab
    枠は、全部同じ大きさで、上揃え。Cu(Mg)の右から、電子(青)の矢印が2本。1本は右へまっすぐ、1本は始点をそろえて、右斜め下へ */
 var s=head(o.m,0,o.mn)+head('2<tspan class="m">'+o.ion+'</tspan>',1,o.ionn)+head('<tspan class="m">'+o.mi+'</tspan>',2,o.min)+head((o.prOne?'':'2')+o.pr,3,o.prn)+
  T(82,16,14,"+","","middle")+T(168,16,14,"→","","middle")+T(250,16,14,"+","","middle");
 s+=ibox(C[0],R1,42,o.m,"x")+ibox(C[1],R1,42,o.ion,"m")+ibox(C[1],R2,42,o.ion,"m")+
  arr(65,102,R1+10,BL)+T(84,R1+6,10,"e⁻","v b","middle")+
  diag(65,R1+10,102,R2+7,BL)+T(76,R2+4,10,"e⁻","v b","middle")+
  ibox(C[2],R1,42,o.mi,"m");
 s+=ibox(C[3],R1,42,o.pr,"x");
 if(!o.prOne)s+=ibox(C[3],R2,42,o.pr,"x");
 return '<div class="fig"><svg viewBox="0 0 340 92" role="img" aria-label="'+o.lab+'">'+s+'</svg></div>'}

var FIGCU=figSub({m:"Cu",mn:"銅",mi:"Cu²⁺",min:"銅イオン",ion:"Ag⁺",ionn:"銀イオン",pr:"Ag",prn:"銀",
 lab:'銅と銀イオンの反応の図。式は、Cu + 2Ag⁺ → Cu²⁺ + 2Ag。左の銅Cuの枠の右から、電子e⁻の矢印が2本出る。1本は右へまっすぐ、1本は右斜め下へ進み、右のAg⁺2個に、1個ずつ渡される。反応後は、Cu²⁺が1個と、銀Agが2個になる'});
var FIGMG=figSub({m:"Mg",mn:"マグネシウム",mi:"Mg²⁺",min:"マグネシウムイオン",ion:"H⁺",ionn:"水素イオン",pr:"H₂",prn:"水素",prOne:true,
 lab:'マグネシウムと水素イオンの反応の図。式は、Mg + 2H⁺ → Mg²⁺ + H₂。左のマグネシウムMgの枠の右から、電子e⁻の矢印が2本出る。1本は右へまっすぐ、1本は右斜め下へ進み、右のH⁺2個に、1個ずつ渡される。反応後は、Mg²⁺が1個と、水素H₂が1個になる'});

var POINT=hdg('イオン化傾向',true)+
 '<p>金属が、水溶液の中で、<b class="m">陽イオン</b>になる、なりやすさの順を、<b>イオン化傾向</b>といいます。</p>'+figOrder(false)+
 SM+'※ 下の小さい文字は、語呂合わせです。(H₂)は金属ではありませんが、基準として並べてあります。</p>'+
 SM+'※ Ni:ニッケル　Sn:スズ　Pb:鉛　Pt:白金(プラチナ)</p>'+
 hdg('金属とイオン')+
 '<p>Cu は Ag より左(イオンになりやすい)ので、硝酸銀水溶液(<span class="m">Ag⁺</span>の水溶液)に銅を入れると、銅が溶けて、銀が出てきます。</p>'+FIGCU+
 SM+'※ Cu は、電子(<span class="v">e⁻</span>)を2個失って <span class="m">Cu²⁺</span> になります。<span class="m">Ag⁺</span> は、電子を1個ずつ受けとって、Ag になります。</p>'+
 SM+'※ イオンになりやすい金属が溶けて、イオンになりにくい金属が出てきます。</p>'+
 hdg('金属と酸')+
 '<p>酸性の水溶液(<span class="m">H⁺</span>)に、H₂より左の金属を入れると、金属が溶けて、水素が発生します。H₂より右の金属は、溶けません。</p>'+FIGMG+
 SM+'※ Cl⁻などの陰イオンは、変化せず、そのまま残ります。</p>';

/* ---------- 問題：並びの空欄うめ ---------- */
var QBODY='<p>金属のイオン化傾向の並びを、語群から選んで、空欄に入れなさい。</p>';

/* ---------- 補充問題：金属を水溶液に入れたとき、溶けるものを全部選ぶ(multi型) ----------
   列＝水溶液(イオンを含む)。「なし」＝どれも溶けない */
var COLS=["Zn²⁺","Fe²⁺","Cu²⁺","H⁺","なし"];
var ROWS=[["Al",[1,1,1,1,0]],["Zn",[0,1,1,1,0]],["Fe",[0,0,1,1,0]],["Cu",[0,0,0,0,1]]];
function acc(r){return [COLS.filter(function(c,i){return r[i]}).join("")]}
var PARTS=ROWS.map(function(r){return {label:r[0],type:"multi",choices:COLS,accept:acc(r[1])}});
var ORD='<p class="note" style="font-size:.75rem;line-height:1.6;margin:.2rem 0 .6rem">イオン化傾向<br>K　Ca　Na　Mg　Al　Zn　Fe　Ni　Sn　Pb<br>(H₂)　Cu　Hg　Ag　Pt　Au</p>';
var SOLT=ORD+'<table class="mx"><tr><th></th>'+COLS.map(function(c){return '<th scope="col">'+c+'</th>'}).join('')+'</tr>'+
 ROWS.map(function(r){return '<tr><td>'+r[0]+'</td>'+r[1].map(function(v){return '<td>'+(v?'<b>○</b>':'')+'</td>'}).join('')+'</tr>'}).join('')+'</table>'+
 SM+'※ イオンになりやすい金属が溶けて、イオンになりにくい金属が出てきます。同じ金属のイオンの水溶液では、変化しません。</p>';

window.UNIT={
no:"3-5",title:"イオン化傾向",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,parts:[{type:"tree",svg:figOrder(true),answers:ANS,choices:CH}]},
{type:"problem",title:"補充問題",body:'<p>次の金属を、水溶液に入れたとき、金属が溶けるものを、すべて選びなさい。どれも溶けないときは、「なし」を選びなさい。</p>'+SM+'列は、そのイオンを含む水溶液です。H⁺は、酸性の水溶液です。</p>',parts:PARTS,solution:SOLT}
]};
})();
