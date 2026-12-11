(function(){
var RED="#c2410c",BLUE="#1f5fa8";
var INK="#26303b",MUTED="#5d6874",RULE="#c9d0d7",BOX="#b4bbc3";
/* 液の色：BTB溶液の本物の色(この単元では、色は液だけ。ただし、補充の解答の「ちがい」だけ赤) */
var LB="#8bb8e8",LG="#9ccf86",LY="#f5dd6a";
function n(v){return Math.round(v*10)/10}
function T(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
/* 色つきの面の上の文字：まわりの白いふちを消す */
function TN(x,y,size,txt,cls,anchor){return '<text x="'+n(x)+'" y="'+n(y)+'" font-size="'+size+'" style="stroke:none"'+(anchor?' text-anchor="'+anchor+'"':'')+(cls?' class="'+cls+'"':'')+'>'+txt+'</text>'}
function line(x1,y1,x2,y2,k,w){return '<line x1="'+n(x1)+'" y1="'+n(y1)+'" x2="'+n(x2)+'" y2="'+n(y2)+'" stroke="'+k+'" stroke-width="'+(w||1)+'"/>'}
function svg(h,label,body){return '<div class="fig"><svg viewBox="0 0 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
function svgY(y0,h,label,body){return '<div class="fig" style="margin:.4rem 0"><svg viewBox="0 '+y0+' 340 '+h+'" role="img" aria-label="'+label+'">'+body+'</svg></div>'}
/* 右向き(矢じりは右)と左向き(矢じりは左)の矢印 */
function arrow(x1,x2,y,k){k=k||INK;return line(x1,y,x2,y,k,1.5)+'<path d="M'+(x2-6)+','+(y-5)+' L'+x2+','+y+' L'+(x2-6)+','+(y+5)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}
function larrow(x1,x2,y,k){k=k||INK;return line(x1,y,x2,y,k,1.5)+'<path d="M'+(x2+6)+','+(y-5)+' L'+x2+','+y+' L'+(x2+6)+','+(y+5)+'" fill="none" stroke="'+k+'" stroke-width="1.5"/>'}

/* ---------- 厳選ポイントの図0：光合成の式。葉緑体(角丸四角)の中を矢印が通り、始点と終点は四角の外。四角の上から、光が当たる(短い矢印3本) ---------- */
function ray(x){return line(x,26,x,42,INK,1.5)+'<path d="M'+(x-4)+',36 L'+x+',42 L'+(x+4)+',36" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
function figEq(){
 var s=T(186,16,15,"光","b","middle")+ray(170)+ray(186)+ray(202)+
  '<rect x="152" y="44" width="68" height="32" rx="9" fill="#fff" stroke="'+INK+'" stroke-width="1.2"/>'+
  T(16,71,15,"二酸化炭素＋水","b")+arrow(134,238,66,BLUE)+T(248,71,15,"栄養＋酸素","b")+
  TN(186,58,13,"葉緑体",null,"middle")+T(248,88,12,"(デンプンなど)","g");
 return svgY(5,92,"光合成の式。二酸化炭素と水から、栄養と酸素ができる。矢印は、葉緑体を表す、角の丸い四角の中を通り、始まりと終わりは四角の外にある。四角の上から、光が当たっている。栄養は、デンプンなど",s)}

/* ---------- 厳選ポイントの図4：光合成(→)と細胞呼吸(←)の両矢印。左の「二酸化炭素＋水」と右の「栄養＋酸素」は、2本の矢印の間の高さ。
   細胞(角丸四角)の中に、葉緑体。→は葉緑体を通り、上から光が当たる。←は細胞を通り、下へエネルギーが出る ---------- */
function ray3(x){return line(x,17,x,29,INK,1.5)+'<path d="M'+(x-4)+',24 L'+x+',29 L'+(x+4)+',24" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
function figBoth(){
 var X=181,s=T(X,12,14,"光","b","middle")+ray3(166)+ray3(181)+ray3(196)+
  '<rect x="151" y="32" width="60" height="76" rx="12" fill="#fff" stroke="'+INK+'" stroke-width="1.2"/>'+
  '<rect x="157" y="40" width="48" height="30" rx="8" fill="#fff" stroke="'+INK+'" stroke-width="1.2"/>'+
  TN(X,54,12,"葉緑体",null,"middle")+TN(X,102,13,"細胞",null,"middle")+
  arrow(100,262,62,BLUE)+larrow(262,100,80,RED)+
  T(4,76,13,"二酸化炭素＋水","b")+T(268,76,13,"栄養＋酸素","b")+T(104,55,12,"光合成","v b")+T(218,96,12,"細胞呼吸","m b")+
  line(X,108,X,126,INK,1.5)+'<path d="M176,120 L181,126 L186,120" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'+T(X,143,13,"エネルギー","b","middle");
 return svgY(0,150,"光合成と細胞呼吸の式。左の、二酸化炭素と水から、右の、栄養と酸素へ向かう、右向きの矢印が光合成。その下の、右から左へ向かう、左向きの矢印が細胞呼吸。2本の矢印は、細胞の中を通り、右向きの矢印は、細胞の中の葉緑体を通る。葉緑体には、上から光が当たっている。細胞の下へ、エネルギーが出ていく",s)}

/* ---------- 厳選ポイントの図1：光が当たるとき・当たらないときで、植物の中のはたらきを並べる。呼吸は、どちらでも行われる。灰色の面＝光が当たらない ---------- */
function dnPanel(x0,title,ps,cap){
 var s=T(x0+80,20,15,title,"b","middle")+
  '<rect x="'+x0+'" y="34" width="160" height="118" rx="8" fill="'+(ps?"#fff":BOX)+'" stroke="'+INK+'" stroke-width="1.2"/>'+
  '<rect x="'+(x0+12)+'" y="44" width="136" height="46" rx="6" fill="#fff" stroke="'+(ps?INK:MUTED)+'" stroke-width="'+(ps?1.2:1)+'"'+(ps?'':' stroke-dasharray="4 3"')+'/>'+
  TN(x0+80,61,12,"光合成",ps?"b":"g","middle")+TN(x0+80,82,ps?14:13,ps?"二酸化炭素 → 酸素":"行われない",ps?"b":"g","middle")+
  '<rect x="'+(x0+12)+'" y="98" width="136" height="46" rx="6" fill="#fff" stroke="'+INK+'" stroke-width="1.2"/>'+
  TN(x0+80,115,12,"呼吸","b","middle")+TN(x0+80,134,12,"酸素 → 二酸化炭素",null,"middle")+
  T(x0+80,176,14,cap,"b","middle");
 return s}
function figDN(){
 return svg(186,"光が当たるときと、当たらないときの、植物のはたらきの図。左の、光が当たるときは、光合成で二酸化炭素が入って酸素が出て、呼吸で酸素が入って二酸化炭素が出る。光合成と呼吸の、両方が行われる。右の、光が当たらないときは、光合成は行われず、呼吸だけが行われる。呼吸は、どちらのときも行われる。光合成の気体は大きく、呼吸の気体は小さく書いてある",
  dnPanel(4,"光が当たる",true,"光合成と呼吸")+dnPanel(176,"光が当たらない",false,"呼吸だけ"))}

/* ---------- 厳選ポイントの図3：BTB溶液の3本の試験管。真ん中の緑色(息を吹き込んだ液)から、二酸化炭素が増えると黄色、減ると青色 ---------- */
function figTubes(){
 var X=[40,170,300],col=[LB,LG,LY],nm=["青色","緑色","黄色"],s='',i;
 for(i=0;i<3;i++)s+=tube(X[i],col[i],0,false)+T(X[i],154,15,nm[i],"b","middle");
 s+=larrow(138,72,86)+T(105,72,12,"二酸化炭素が",null,"middle")+T(105,108,14,"減る","b","middle")+
  arrow(202,268,86)+T(235,72,12,"二酸化炭素が",null,"middle")+T(235,108,14,"増える","b","middle");
 return svgY(26,140,"BTB溶液の試験管が3本。左から、青色、緑色、黄色。真ん中の緑色は、息を吹き込んだ液。二酸化炭素が増えると、右の黄色になる。二酸化炭素が減ると、左の青色に戻る",s)}

/* ---------- 問題・解答の図：試験管A〜C ----------
   show=false：問題の図(3本とも緑。Bはアルミホイルで包んである)。show=true：解答の図(色が変わり、二酸化炭素の増減を書く) */
function plant(cx){
 var s=line(cx,122,cx,70,MUTED,1.5),sg,yy;
 [[-1,108],[1,98],[-1,88],[1,78]].forEach(function(p){sg=p[0];yy=p[1];
  s+='<ellipse cx="'+(cx+sg*7)+'" cy="'+yy+'" rx="6" ry="2.8" transform="rotate('+(-30*sg)+' '+(cx+sg*7)+' '+yy+')" fill="'+MUTED+'"/>'});
 return s}
function tube(cx,liq,hasPlant,foil){
 var w=44,x=cx-w/2,y=34,yb=y+100-22,s='';
 s+='<path d="M'+x+',58 H'+(x+w)+' V'+yb+' A22,22 0 0 1 '+x+','+yb+' Z" fill="'+liq+'"/>';
 if(hasPlant)s+=plant(cx);
 s+='<path d="M'+x+','+y+' V'+yb+' A22,22 0 0 0 '+(x+w)+','+yb+' V'+y+'" fill="none" stroke="'+INK+'" stroke-width="1.5" stroke-linecap="round"/>';
 if(foil){
  s+='<path d="M'+(x-1.5)+','+(y+10)+' V'+yb+' A23.5,23.5 0 0 0 '+(x+w+1.5)+','+yb+' V'+(y+10)+' Z" fill="'+BOX+'" stroke="'+INK+'" stroke-width="1.5" stroke-linejoin="round"/>'+
   line(x+8,y+30,x+16,y+22,MUTED,1)+line(x+24,y+40,x+34,y+30,MUTED,1)+line(x+10,y+62,x+20,y+52,MUTED,1)+line(x+26,y+76,x+34,y+68,MUTED,1)}
 return s}
function figQ(show){
 var X=[56,170,284],L=["A","B","C"],c1=["オオカナダモ","オオカナダモ","オオカナダモなし"],c2=["光を当てる","アルミホイルで包む","光を当てる"],
  liq=show?[LB,LY,LG]:[LG,LG,LG],pl=[1,1,0],R1=["青色","黄色","緑色"],R2=["減る","増える","変わらない"],R3=["光合成 &gt; 呼吸","呼吸だけ","植物なし"],s='',i;
 for(i=0;i<3;i++){
  s+=T(X[i],20,16,L[i],"b","middle")+tube(X[i],liq[i],pl[i],!show&&i===1)+
   T(X[i],158,12.5,c1[i],null,"middle")+T(X[i],176,12.5,c2[i],null,"middle");
  if(show)s+=T(X[i],210,16,R1[i],"b","middle")+T(X[i],232,12.5,"二酸化炭素",null,"middle")+T(X[i],250,14,R2[i],"b","middle")+T(X[i],272,12,R3[i],"g","middle")}
 if(show)s+=line(4,188,336,188,RULE,1);
 return svg(show?282:190,show?
  "試験管A〜Cの図。Aは、オオカナダモを入れて光を当てた。液は青色に戻り、二酸化炭素は減る。光合成のほうが呼吸より多い。Bは、オオカナダモを入れてアルミホイルで包んだ。液は黄色になり、二酸化炭素は増える。呼吸だけをしている。Cは、オオカナダモを入れずに光を当てた。液は緑色のままで、二酸化炭素は変わらない":
  "試験管A〜Cの図。3本とも、息を吹き込んで緑色にした液が入っている。Aは、オオカナダモを入れて、光を当てる。Bは、オオカナダモを入れて、アルミホイルで包む。Cは、オオカナダモを入れずに、光を当てる",s)}

/* ---------- 文章(意味のまとまりごとにnw()で囲み、そのままつなぐ) ---------- */
var NW=function(t){return '<span style="white-space:nowrap">'+t+'</span>'};
function S(a){return a.map(NW).join('')}
var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';

var HD='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hd(t,first){return '<h3 style="'+HD+(first?';margin-top:.9rem':'')+'">'+t+'</h3>'}
var POINT=hd('光合成',true)+
 '<p>'+S(['光合成は、','葉緑体で、','光を使って、','二酸化炭素と水から、','デンプンなどの栄養と','酸素をつくる','はたらきです。'])+'</p>'+figEq()+
 hd('呼吸')+
 '<p>'+S(['呼吸は、','酸素をとり入れて、','二酸化炭素を出す','はたらきです。','光が当たっていても、','当たっていなくても、','いつも行われています。'])+'</p>'+figDN()+
 hd('BTB溶液の色の変化')+
 '<p>'+S(['実験では、','青色のBTB溶液を','入れた水に','息を吹き込んで、','緑色にした液を','使います。','二酸化炭素が増えると黄色に、','減ると青色に','変わります。'])+'</p>'+figTubes()+
 hd('細胞呼吸')+
 '<p>'+S(['細胞呼吸は、','細胞の中で、','酸素を使って','栄養を分解し、','エネルギーを','とり出すはたらきです。','このとき、','二酸化炭素と水ができます。'])+'</p>'+figBoth();

var QBODY=TIGHT+'<p>'+S(['青色のBTB溶液を入れた水に','息を吹き込んで、','緑色にした。','この液を3本の試験管A〜Cに入れ、','同じ場所に置いた。','しばらくして、','液の色を調べた。'])+'</p>'+figQ(false);

var ANS=figQ(true)+
 '<p>(1) A：<b>青色</b>　B：<b>黄色</b>　C：<b>緑色</b></p>'+
 '<p>(2) '+S(['Bは、光がなく、','呼吸だけを','するので、','二酸化炭素が増えて','黄色になります。'])+NW('答えは<b>呼吸</b>です。')+'</p>'+
 '<p>(3) '+S(['Aは、光合成のほうが','呼吸より多いので、','二酸化炭素が減って','青色に戻ります。'])+NW('答えは<b>光合成</b>です。')+'</p>';

/* 補充の問題文：A〜Cの条件(図は出さない) */
function cond(k,a){return '<b>'+k+'</b><span>'+a+'</span>'}
var SBODY=TIGHT+'<p>'+S(['問題の実験で、','A〜Cの条件は、','次のとおりである。','これをもとに、','考えなさい。'])+'</p>'+
 '<div style="display:grid;grid-template-columns:max-content 1fr;column-gap:.8rem;row-gap:.1rem;margin:.3rem 0 .6rem;line-height:1.7">'+
 cond('A',S(['オオカナダモあり、','光あり']))+
 cond('B',S(['オオカナダモあり、','光なし(アルミホイル)']))+
 cond('C',S(['オオカナダモなし、','光あり']))+'</div>';

/* ---------- 補充の解答の図：2つの試験管を比べる表。ちがう行だけ、赤い枠で「ちがい」。同じ行は灰色で「同じ」 ----------
   c1,c2＝試験管の記号、rows＝[条件の名前, c1のようす, c2のようす]、diff＝ちがう行の番号、res＝[[色, 文字], [色, 文字]] */
function cmpFig(c1,c2,rows,diff,res,label){
 var xa=160,xb=240,y0=34,rh=34,s='',i,r,cy,d,n=rows.length;
 s+=T(xa,22,16,c1,"b","middle")+T(xb,22,16,c2,"b","middle");
 for(i=0;i<=n+1;i++)s+=line(4,y0+rh*i,332,y0+rh*i,RULE,1);
 for(i=0;i<n;i++){r=rows[i];cy=y0+rh*i+17;d=(i===diff);
  if(d)s+='<rect x="1" y="'+(y0+rh*i+1)+'" width="334" height="'+(rh-2)+'" rx="6" fill="none" stroke="'+RED+'" stroke-width="2"/>';
  s+=T(8,cy+5,14,r[0],d?"m b":null)+T(xa,cy+5,14,r[1],d?"m b":null,"middle")+T(xb,cy+5,14,r[2],d?"m b":null,"middle")+
   T(328,cy+5,12,d?"ちがい":"同じ",d?"m b":"g","end")}
 cy=y0+rh*n+17;
 s+=T(8,cy+5,14,"液の色")+
  '<rect x="'+(xa-28)+'" y="'+(cy-13)+'" width="56" height="26" rx="6" fill="'+res[0][0]+'" stroke="'+MUTED+'" stroke-width="1"/>'+TN(xa,cy+5,14,res[0][1],"b","middle")+
  '<rect x="'+(xb-28)+'" y="'+(cy-13)+'" width="56" height="26" rx="6" fill="'+res[1][0]+'" stroke="'+MUTED+'" stroke-width="1"/>'+TN(xb,cy+5,14,res[1][1],"b","middle");
 return svg(y0+rh*(n+1)+8,label,s)}

var F1=cmpFig("A","B",[["オオカナダモ","あり","あり"],["光","あり","なし"]],1,[[LB,"青色"],[LY,"黄色"]],
 "AとBを比べる表。オオカナダモは、AもBもあり(同じ)。光は、Aはあり、Bはなし(ちがい)。液の色は、Aは青色、Bは黄色");
var F2=cmpFig("A","C",[["オオカナダモ","あり","なし"],["光","あり","あり"]],0,[[LB,"青色"],[LG,"緑色"]],
 "AとCを比べる表。オオカナダモは、Aはあり、Cはなし(ちがい)。光は、AもCもあり(同じ)。液の色は、Aは青色、Cは緑色");

var SOL2='<p>'+S(['調べたい条件<b>だけ</b>を','ちがえて、','ほかの条件は','同じにして','比べる実験を、'])+NW('<b>対照実験</b>といいます。')+'</p>'+
 '<p style="margin-bottom:0">(1) AとBを比べる</p>'+F1+
 '<p>'+S(['ちがいは、','<b>光</b>だけです。','光を当てたAだけ','青色に戻るので、','光合成には、'])+NW('<b>光</b>が必要です。')+'</p>'+
 '<p style="margin-bottom:0">(2) AとCを比べる</p>'+F2+
 '<p>'+S(['ちがいは、','<b>オオカナダモ</b>だけです。','Aだけ','色が変わるので、','色の変化は、'])+NW('<b>オオカナダモ</b>のはたらきです。')+'</p>';

window.UNIT={
no:"2-12",title:"光合成と呼吸",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:QBODY,
 parts:[
  {head:S(['(1) A〜Cの液の色は、','それぞれ何色に','なったか。','丸をタップして','選びなさい。']),label:"A",type:"choice",choices:["青","緑","黄"],accept:["青"]},
  {label:"B",type:"choice",choices:["青","緑","黄"],accept:["黄"]},
  {label:"C",type:"choice",choices:["青","緑","黄"],accept:["緑"]},
  {label:"(2)",text:S(['液が黄色になるのは、','オオカナダモが','何というはたらきによるか。']),type:"pick",choices:["蒸散","光合成","呼吸","消化"],accept:["呼吸"]},
  {label:"(3)",text:S(['液が青色に戻るのは、','オオカナダモが','何というはたらきによるか。']),type:"pick",choices:["呼吸","光合成","発芽","蒸散"],accept:["光合成"]}
 ]},
{type:"answer",html:ANS},
{type:"problem",title:"補充問題",body:SBODY,
 parts:[
  {label:"(1)",text:S(['AとBを比べると、','光合成には','何が必要だと','わかるか。']),type:"pick",choices:["水","二酸化炭素","光","酸素"],accept:["光"]},
  {label:"(2)",text:S(['AとCを比べると、','液の色の変化は','何のはたらきによるものだと','わかるか。']),type:"pick",choices:["光","オオカナダモ","息","水"],accept:["オオカナダモ"]}
 ],
 solution:SOL2}
]};
})();
