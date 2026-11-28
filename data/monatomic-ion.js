(function(){
var BOX="#b4bbc3",MUTED="#5d6874",INK="#26303b";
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
   (mode==="full"?T(150,oy+46,11,r.lab,'v','middle')+T(150,oy+68,10,'安定','g b','middle')+T(150,oy+80,10,r.st+'と同じ','g','middle'):'')+
   T(308,oy+60,18,r.ion,r.k+' b','middle');
  al.push(r.a+'原子は、陽子'+r.p+'個、電子'+r.e+'個。矢印で、'+r.a+'イオン'+r.ion+'になる。'+(bl?'イオンの陽子と電子の数は空欄':'陽子'+r.p2+'個、電子'+r.e2+'個'+(mode==="full"?'。'+r.lab+'。'+r.st+'と同じ電子の数で安定':'')))});
 return '<svg viewBox="0 0 '+W+' '+(RH*R.length-14)+'" role="img" aria-label="原子がイオンになる図。'+al.join('。')+'">'+s+'</svg>'}
function fields(R){var f=[];R.forEach(function(r,i){
 f.push({x:230,y:i*RH+26,w:28,h:22,accept:[r.p2],aria:r.a+'イオンの陽子の数'});
 f.push({x:230,y:i*RH+58,w:28,h:22,accept:[r.e2],aria:r.a+'イオンの電子の数'})});return f}
function r1(a,p,e2,ion,k,lab,st){return {a:a,p:p,e:p,p2:p,e2:e2,ion:ion,k:k,lab:lab,st:st}}
var RP=[r1("Mg",12,10,"Mg²⁺","m","電子2個が出る","Ne"),r1("Cl",17,18,"Cl⁻","v","電子1個が入る","Ar")];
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


/* ---------- 図0：原子のつくり(He：陽子2・中性子2・電子2)。陽子+＝赤、電子−＝青、中性子＝灰 ---------- */
function ball(cx,cy,r,k,sg){var c=k==="m"?"#c2410c":k==="v"?"#1f5fa8":MUTED;
 return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#fff" stroke="'+c+'" stroke-width="1.5"/>'+(sg?T(cx,cy+5,14,sg,k+' b','middle','stroke:none'):'')}
function figAtom(){
 var s='<circle cx="90" cy="75" r="55" fill="none" stroke="'+BOX+'" stroke-width="1.2" stroke-dasharray="4 3"/>'+
  ball(81,66,9,"m","+")+ball(99,84,9,"m","+")+ball(99,66,9,"g","")+ball(81,84,9,"g","")+
  ball(35,75,8,"v","−")+ball(145,75,8,"v","−")+
  T(200,36,14,'原子核','b')+'<line x1="196" y1="46" x2="196" y2="92" stroke="'+BOX+'" stroke-width="1.5"/>'+
  ball(214,56,9,"m","+")+T(232,61,14,'陽子','m')+
  ball(214,82,9,"g","")+T(232,87,14,'中性子','g')+
  ball(205,118,8,"v","−")+T(222,123,14,'電子','v');
 return '<div class="fig" style="margin-top:.2rem"><svg viewBox="0 14 340 124" role="img" aria-label="原子のつくりの図。中心に原子核があり、原子核は、陽子(+)2個と中性子2個からできている。まわりを、電子(−)2個がまわっている">'+s+'</svg></div>'}

/* ---------- 図3：周期表の右はし(He・Ne・Ar)は安定。Heの上に「安定」 ---------- */
function boxes(mark,y0,stable){
 var s='',z,p,x,y,cx;
 for(z=1;z<=20;z++){
  p=pos(z);x=X0+p[1]*PX;y=y0+p[0]*PY;cx=x+CW/2;
  s+='<rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4" fill="#fff" stroke="'+BOX+'" stroke-width="1.2"/>'+
   '<text x="'+n(x+4)+'" y="'+(y+34)+'" font-size="10" class="g" style="stroke:none">'+z+'</text>'+
   mark(z,cx,y)}
 return s}
function figStable(){
 var Y1=26,s=boxes(function(z,cx,y){var k=z===12?'m b':z===17?'v b':(z===2||z===10||z===18)?'b':'g b';return T(cx,y+23.5,16,E[z-1],k,'middle','stroke:none')},Y1,true)+
  '<rect x="'+n(X0+7*PX-2.5)+'" y="'+(Y1-4)+'" width="'+(CW+5)+'" height="'+(2*PY+CW+8)+'" rx="9" fill="none" stroke="'+INK+'" stroke-width="1.8" stroke-dasharray="5 3"/>'+
  T(X0+7*PX+CW/2,16,12,'安定','b','middle','stroke:none');
 return '<div class="fig"><svg viewBox="0 0 340 194" role="img" aria-label="周期表の図。右はしの列のHe、Ne、Arのマスが、点線で囲んであり、Heの上に「安定」と書いてある。Mgは赤、Clは青で、ほかの元素は灰色。各マスの左下に、原子番号が書いてある">'+s+'</svg></div>'}

/* ---------- 図4：電荷を記した周期表(2-4と同じ) ---------- */
var CC=["+","2+","3+","4±","3−","2−","−","0"],CK=["m","m","m","g","v","v","v","g"];
var ALT_BELOW=["(7−)","(6−)","(5−)"],ALT_ABOVE={4:"(5+)",5:"(6+)",6:"(7+)"};
function figCharge(){
 var s='',c,z,p,x,y,cx,Y0=44;
 for(c=0;c<8;c++){var hx=n(X0+c*PX+CW/2),my=c<3?13:(c>3&&c<7)?28.5:20.8,ay=c<3?25:11;
  s+='<text x="'+hx+'" y="'+my+'" font-size="16" class="'+CK[c]+' b" text-anchor="middle">'+CC[c]+'</text>';
  if(ALT_ABOVE[c])s+='<text x="'+hx+'" y="'+ay+'" font-size="10" class="g" text-anchor="middle" style="stroke:none">'+ALT_ABOVE[c]+'</text>';
  if(ALT_BELOW[c])s+='<text x="'+hx+'" y="'+ay+'" font-size="10" class="g" text-anchor="middle" style="stroke:none">'+ALT_BELOW[c]+'</text>'}
 for(z=1;z<=20;z++){
  p=pos(z);x=X0+p[1]*PX;y=Y0+p[0]*PY;cx=x+CW/2;
  s+='<rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4" fill="#fff" stroke="'+BOX+'" stroke-width="1.2"/>'+
   '<text x="'+n(x+4)+'" y="'+(y+34)+'" font-size="10" class="g" style="stroke:none">'+z+'</text>'+
   '<text x="'+n(cx)+'" y="'+(y+23.5)+'" font-size="16" class="b" text-anchor="middle" style="stroke:none">'+E[z-1]+'</text>'}
 var DY=Y0-26;
 function up(cx){return '<line x1="'+n(cx)+'" y1="'+(212+DY)+'" x2="'+n(cx)+'" y2="'+(196+DY)+'" stroke="'+INK+'" stroke-width="1.5"/><path d="M'+n(cx-5)+','+(203+DY)+' L'+n(cx)+','+(196+DY)+' L'+n(cx+5)+','+(203+DY)+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'}
 var kx=X0+CW/2,cax=X0+PX+CW/2;
 s+=up(kx)+up(cax)+
  '<text x="'+n(kx)+'" y="'+(229+DY)+'" font-size="12" class="m b" text-anchor="middle">Ag</text>'+
  '<text x="'+n(cax)+'" y="'+(229+DY)+'" font-size="12" class="m b" text-anchor="middle">他の金属</text>'+
  '<text x="98" y="'+(222+DY)+'" font-size="9.5" class="g" style="stroke:none">中学理科では，周期表にない金属の電荷は</text>'+
  '<text x="98" y="'+(234+DY)+'" font-size="9.5" class="g" style="stroke:none">「2＋」と考えてかまいません</text>';
 return '<div class="fig"><svg viewBox="0 0 340 258" role="img" aria-label="周期表の図。列の上に、電荷が書いてある。電荷の上か下には、別の電荷になる場合の電荷が、小さい灰色の文字で書いてある(左の3列は、電荷の下に(7−)、(6−)、(5−)。3−、2−、−の列は、電荷の上に(5+)、(6+)、(7+))。1列目は、H、Li、Na、Kで、電荷は+。2列目は、Be、Mg、Caで、2+。3列目は、B、Alで、3+。4列目は、C、Siで、4+か4−。5列目は、N、Pで、3−。6列目は、O、Sで、2−。7列目は、F、Clで、−。8列目は、He、Ne、Arで、0。各マスの左下に、原子番号が書いてある。Kの下に矢印と銀(Ag)、Caの下に矢印と他の金属が書いてあり、他の金属の右に、中学理科では周期表にない金属の電荷は2+と考えてかまいません、と小さく書いてある">'+s+'</svg></div>'}

/* ---------- 図5：イオン一覧(電荷ごとの枠。+＝赤、−＝青、名前＝灰)。blank＝式が空欄(問題用。枠は灰色) ---------- */
var GRP=[
 {c:"m",pos:[0,0],L:[["H⁺","水素"],["Na⁺","ナトリウム"],["K⁺","カリウム"],["Ag⁺","銀"]]},
 {c:"v",pos:[0,116],L:[["Cl⁻","塩化物"],["O²⁻","酸化物"],["S²⁻","硫化物"]]},
 {c:"m",pos:[1,0],L:[["Mg²⁺","マグネシウム"],["Ca²⁺","カルシウム"],["Cu²⁺","銅"],["Zn²⁺","亜鉛"],["Ba²⁺","バリウム"],["Fe²⁺","鉄"]]},
 {c:"m",pos:[1,160],L:[["Al³⁺","アルミニウム"]]}];
function figIonList(blank){
 var GE=blank?[[2,156,70],[170,166,70]]:[[4,150,0],[166,170,0]],s='',al=[],id=0,col=[[36],[40]];
 GRP.forEach(function(g,gi){
  var ge=GE[g.pos[0]],x=ge[0],w=ge[1],y0=g.pos[1],h=g.L.length*22+16,o=blank?70:col[g.pos[0]][0]+4;
  s+='<rect x="'+x+'" y="'+y0+'" width="'+w+'" height="'+h+'" rx="14" fill="#fff" stroke="'+(blank?BOX:g.c==="m"?"#c2410c":"#1f5fa8")+'" stroke-width="1.5"/>';
  g.L.forEach(function(r,i){var y=y0+24+i*22;id++;
   if(blank)s+='<g class="bl" data-b="i'+id+'"><rect x="'+(x+26)+'" y="'+(y-14.5)+'" width="38" height="20" rx="4"/>'+
    '<text class="bt" x="'+(x+45)+'" y="'+y+'" font-size="13" text-anchor="middle"></text>'+
    '<text class="bm" x="'+(x+13)+'" y="'+y+'" font-size="13" text-anchor="middle"></text></g>'+T(x+o,y,10,r[1]+'イオン','g','start','stroke:none');
   else s+=T(x+14,y,16,r[0],g.c+' b','start','stroke:none')+T(x+14+o,y,10,'('+r[1]+'イオン)','g','start','stroke:none');
   al.push(r[1]+'イオン'+(blank?'':r[0]))})});
 return '<div class="fig"><svg viewBox="0 0 340 200" role="img" aria-label="イオンの一覧。'+(blank?'名前だけが書いてあり、イオンの式が空欄。':'')+al.join('、')+'">'+s+'</svg></div>'}

/* ---------- 図2：MgとClのイオンのなり方(大きい円＝陽子、小さい円＝電子)。陽子は薄い灰、電子と−は青、+は赤 ---------- */
function figIon(){
 var BL="#1f5fa8",RD="#c2410c",FA="#9aa5b1",s='<defs><marker id="ahk" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0,0 L6,3.5 L0,7 z" fill="'+INK+'"/></marker></defs>';
 function atom(cx,oy,p,e){
  return '<circle cx="'+cx+'" cy="'+(oy+50)+'" r="38" fill="none" stroke="#c9d0d7" stroke-width="1.5"/>'+
   T(cx-14,oy+56,11,'陽子','g','middle','fill:'+FA+';stroke:none')+T(cx-14,oy+70,11,p+'+','g','middle','fill:'+FA+';stroke:none')+
   '<circle cx="'+(cx+28)+'" cy="'+(oy+34)+'" r="22" fill="#fff" stroke="'+BL+'" stroke-width="1.5"/>'+
   T(cx+28,oy+32,11,'電子','v b','middle','stroke:none')+T(cx+28,oy+46,11,e+'−','v b','middle','stroke:none')}
 function minus(cx,cy){return '<circle cx="'+cx+'" cy="'+cy+'" r="7" fill="#fff" stroke="'+BL+'" stroke-width="1.3"/>'+T(cx,cy+4,11,'−','v b','middle','stroke:none')}
 function brace(oy,t,k){var a=oy+14,b=oy+86,m=oy+50;
  return '<path d="M290,'+a+' Q296,'+a+' 296,'+(a+8)+' L296,'+(m-8)+' Q296,'+m+' 301,'+m+' Q296,'+m+' 296,'+(m+8)+' L296,'+(b-8)+' Q296,'+b+' 290,'+b+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>'+
   T(306,m+6,18,t,k+' b','start','stroke:none')}
 function row(oy,nm,sym,ion,ik,p,e,e2,st,mg){
  var r=atom(44,oy,p,e)+atom(232,oy,p,e2)+
   '<line x1="104" y1="'+(oy+78)+'" x2="182" y2="'+(oy+78)+'" stroke="'+INK+'" stroke-width="1.5" marker-end="url(#ahk)"/>';
  if(mg)r+='<path d="M118,'+(oy+78)+' C134,'+(oy+78)+' 128,'+(oy+58)+' 134,'+(oy+46)+'" fill="none" stroke="'+INK+'" stroke-width="1.5" marker-end="url(#ahk)"/>'+minus(144,oy+30)+minus(163,oy+46);
  else r+=minus(124,oy+34)+'<path d="M131,'+(oy+34)+' C152,'+(oy+34)+' 146,'+(oy+78)+' 166,'+(oy+78)+'" fill="none" stroke="'+INK+'" stroke-width="1.5"/>';
  r+=T(143,oy+98,10,'安定','g b','middle')+T(143,oy+110,10,st+'と同じ','g','middle')+
   T(56,oy+104,11,nm+'原子','g','middle')+T(56,oy+124,16,sym,'b','middle')+
   T(244,oy+104,11,nm+'イオン','g','middle')+T(244,oy+124,16,ion,ik+' b','middle');
  return r}
 s+=row(0,'マグネシウム','Mg','Mg²⁺','m',12,12,10,'Ne',true)+brace(0,'2+','m')+
    row(140,'塩化物'.replace('塩化物','塩素'),'Cl','Cl⁻','v',17,17,18,'Ar',false);
 s=s.replace('塩素イオン','塩化物イオン');
 s+=brace(140,'−','v');
 return '<div class="fig"><svg viewBox="0 0 340 268" role="img" aria-label="原子がイオンになる図。大きい円が陽子、小さい円が電子。マグネシウム原子は、陽子12個、電子12個。電子が2個出て、マグネシウムイオンMg²⁺になり、陽子12個、電子10個で、電荷は2+。電子の数はNeと同じで安定。塩素原子は、陽子17個、電子17個。電子が1個入って、塩化物イオンCl⁻になり、陽子17個、電子18個で、電荷は−。電子の数はArと同じで安定">'+s+'</svg></div>'}

var ANS={},CH=[];(function(){var k=0;GRP.forEach(function(g){g.L.forEach(function(r){k++;ANS["i"+k]=r[0];CH.push(r[0])})})})();

var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HD='<p style="margin:.9rem 0 .15rem">';
var TIGHT='<style>.pick .pk-bt{gap:.4rem}.pick button.choice{padding:.1rem .55rem;min-width:2.6rem}</style>';

var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}
var POINT=hdg('原子のつくり',true)+
 '<p>原子は、<b>原子核</b>(陽子と中性子)と、そのまわりの<b>電子</b>からできています。</p>'+figAtom()+
 SM+'※ 原子番号＝陽子の数＝電子の数</p>'+
 hdg('周期表と安定')+figStable()+
 SM+'※ 電子の数は、2個・10個・18個で安定</p>'+
 hdg('イオンのなり方')+
 '<p>ほかの原子は、電子を失ったり受けとったりして、右はしの原子と同じ電子の数になります。電気を帯びたものを<b>イオン</b>といいます。</p>'+
 figIon()+
 SM+'※ 電子が減ると+、増えると−のイオンになります。</p>'+
 hdg('周期表とイオン')+
 '<p>周期表の縦の列ごとに、できるイオンの電荷が決まっています。</p>'+figCharge()+figIonList()+
 SM+'→ イオンがわかれば、化合物の化学式もある程度予想できる。</p>';

var H1='(1) 次の原子がイオンになったとき、陽子と電子の数を書きなさい。';
var SOL1=HD+'(1)</p>'+wrap(ionSvg(R1,"ans"))+SM+'Naは電子を1個失って1+、Oは電子を2個受けとって2−のイオンになります。</p>'+
 HD+'(2)</p>'+figIonList(false);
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
  {head:'(2) 次のイオンの式を、語群から選んで、空欄に入れなさい。',type:"tree",svg:figIonList(true),answers:ANS,choices:CH}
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
