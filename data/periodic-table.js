(function(){
var BOX="#b4bbc3";
function n(v){return Math.round(v*10)/10}
function nw(t){return '<span style="white-space:nowrap">'+t+'</span>'}
function nws(a){return a.map(nw).join(' ')}
var E=["H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"];
/* マスの位置(行,列)：1行目はH(左)とHe(右はし)、2行目と3行目は8個、4行目はKとCa */
function pos(z){if(z===1)return[0,0];if(z===2)return[0,7];if(z<=10)return[1,z-3];if(z<=18)return[2,z-11];return[3,z-19]}
var CW=38,PX=41.5,PY=42,X0=5,Y0=4;

/* 周期表の図：厳選ポイント(blank=false、答えを表示)と問題(blank=true、空欄)で、同じ形 */
function fig(blank){
 var s='',z,p,x,y,cx,by,id,lab;
 for(z=1;z<=20;z++){
  p=pos(z);x=X0+p[1]*PX;y=Y0+p[0]*PY;cx=x+CW/2;by=y+23.5;id="e"+z;
  if(blank){
   s+='<g class="bl" data-b="'+id+'"><rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4"/>'+
    '<text x="'+n(x+4)+'" y="'+(y+34)+'" font-size="12" class="g" style="stroke:none">'+z+'</text>'+
    '<text class="bt" x="'+n(cx)+'" y="'+by+'" font-size="16" text-anchor="middle"></text>'+
    '<text class="bm" x="'+n(x+CW-3)+'" y="'+(y+13)+'" font-size="13" text-anchor="end"></text></g>';
  }else{
   s+='<rect x="'+n(x)+'" y="'+y+'" width="'+CW+'" height="'+CW+'" rx="4" fill="#fff" stroke="'+BOX+'" stroke-width="1.2"/>'+
    '<text x="'+n(x+4)+'" y="'+(y+34)+'" font-size="12" class="g" style="stroke:none">'+z+'</text>'+
    '<text x="'+n(cx)+'" y="'+by+'" font-size="16" class="b" text-anchor="middle" style="stroke:none">'+E[z-1]+'</text>';
  }
 }
 if(!blank){
  /* 右下の空き(Caの右)に、参考の元素名を2行(4個と5個)で並べる。「参考」の文字と枠はなし。Caのマスの高さの中に収める。行ごとに、左から詰めて並べる(原子番号の順) */
  var RF=[[["He","ヘリウム"],["Li","リチウム"],["Be","ベリリウム"],["B","ホウ素"]],[["F","フッ素"],["Ne","ネオン"],["Si","ケイ素"],["P","リン"],["Ar","アルゴン"]]],
   RX=[[96,158.4,216.9,289.5],[96,141.3,193.5,242.1,278]],RS=10,yb=Y0+3*PY;
  RF.forEach(function(r,ri){r.forEach(function(c,ci){
   s+='<text x="'+RX[ri][ci]+'" y="'+(yb+14+ri*16)+'" font-size="'+RS+'" class="g pt-ref" style="stroke:none"><tspan font-weight="700">'+c[0]+'</tspan> '+c[1]+'</text>'})});
 }
 lab=blank?"周期表の図。1行目は、左のはしと右のはしの2マス。2行目と3行目は、8マスずつ。4行目は、左の2マス。各マスの左下に、原子番号1から20が書いてある。元素記号が空欄":
  "周期表の図。1行目は、左から水素H、右のはしにヘリウムHe。2行目は、左からリチウムLi、ベリリウムBe、ホウ素B、炭素C、窒素N、酸素O、フッ素F、ネオンNe。3行目は、左からナトリウムNa、マグネシウムMg、アルミニウムAl、ケイ素Si、リンP、硫黄S、塩素Cl、アルゴンAr。4行目は、左からカリウムK、カルシウムCa。各マスの左下に、原子番号が書いてある。表の右下の空き(カルシウムの右)に、元素名として、1行目は、He ヘリウム、Li リチウム、Be ベリリウム、B ホウ素、2行目は、F フッ素、Ne ネオン、Si ケイ素、P リン、Ar アルゴンが書いてある";
 return '<div class="fig"><svg viewBox="0 0 340 '+172+'" role="img" aria-label="'+lab+'">'+s+'</svg></div>'}

/* 語呂合わせ：元素記号(青)を等間隔に並べ、その下に、対応する語呂(赤)を入れる。10個ずつ2段(Neまでと、Naから) */
var GO1=[["水兵",["H","He"]],["リーベ",["Li","Be"]],["ぼくの",["B","C","N"]],["お",["O"]],["船",["F","Ne"]]];
var GO2=[["七",["Na"]],["曲がり",["Mg","Al"]],["シップス",["Si","P","S"]],["クラーク",["Cl","Ar","K"]],["か",["Ca"]]];
function goLine(a,mt){var c=1,h='<div style="display:grid;grid-template-columns:repeat(10,1fr);row-gap:0;line-height:1.4;margin:'+mt+' 0 0 1.5%;width:96.6%">';
 a.forEach(function(g){g[1].forEach(function(e,i){h+='<b class="v" style="grid-row:1;grid-column:'+(c+i)+';text-align:center;font-size:.9rem">'+e+'</b>'});
  h+='<span class="m" style="grid-row:2;grid-column:'+c+' / span '+g[1].length+';text-align:center;font-size:.95rem">'+g[0]+'</span>';c+=g[1].length});
 return h+'</div>'}
/* 周期表の図(横340、マスは左5から右333.5まで)と、左はしと右はしをそろえる。白い四角は左右の余白をなくし、中の幅を図と同じにする */
var GOHTML='<div class="formula" style="white-space:normal;padding:.7rem 0;margin-bottom:0"><div style="max-width:21rem">'+goLine(GO1,'.2rem')+goLine(GO2,'.5rem')+'</div></div>';
var SM='<p class="note" style="font-size:.8rem;margin:.2rem 0">';
var HDS='font-size:1.05rem;font-weight:700;line-height:1.5;margin:1.8rem 0 .3rem;padding-bottom:.2rem;border-bottom:1px solid #c9d0d7';
function hdg(x,first){return '<h3 style="'+HDS+(first?';margin-top:.9rem':'')+'">'+x+'</h3>'}

/* 印刷版だけ：図の中の参考の元素名を隠し、希ガスの右側に「参考」として縦に並べる。Web版では、.pt-sideが非表示なので、見た目は変わらない */
var REFS=[["He","ヘリウム"],["Li","リチウム"],["Be","ベリリウム"],["B","ホウ素"],["F","フッ素"],["Ne","ネオン"],["Si","ケイ素"],["P","リン"],["Ar","アルゴン"]];
var PTCSS='<style>.pt-side{display:none}@media print{.pt-ref{display:none}.pt-wrap{display:flex;flex-wrap:wrap;align-items:flex-start;gap:.4rem 1.2rem}.pt-wrap>.fig{flex:0 1 21rem;min-width:0;max-width:100%;margin:0}.pt-side{display:block;font-size:.8rem;line-height:1.7;color:var(--muted);white-space:nowrap}}</style>';
var PTSIDE='<div class="pt-side"><div style="font-weight:700">参考</div>'+REFS.map(function(r){return '<div><b>'+r[0]+'</b> '+r[1]+'</div>'}).join('')+'</div>';
function figWrap(){return PTCSS+'<div class="pt-wrap">'+fig(false)+PTSIDE+'</div>'}

var POINT=hdg('周期表',true)+
 '<p>'+nws(['周期表は、','元素を','<b>原子番号</b>の','小さい順に','並べた表です。'])+' '+nws(['マスの左下の','小さい数字が、','原子番号です。'])+'</p>'+figWrap()+
 SM+'※ '+nws(['縦の列は、','性質が似ています。'])+'<br>'+nws(['この配置のまま','覚えます。'])+'</p>'+
 hdg('覚え方')+GOHTML;

var ANS={};E.forEach(function(f,i){ANS["e"+(i+1)]=f});
/* 語群：並びをバラバラにする */
var CH=["Ca","H","Na","B","Ar","Li","O","Mg","He","P","K","C","Cl","Be","S","N","Si","F","Al","Ne"];

window.UNIT={
no:"2-3",title:"周期表",
sections:[
{type:"text",point:true,title:"厳選ポイント",html:POINT},
{type:"problem",title:"問題",body:'<p>'+nws(['原子番号1〜20の','元素記号を、','下の語群から','選んで、','周期表の空欄に','入れなさい。'])+'</p>',
 parts:[{type:"tree",svg:fig(true),answers:ANS,choices:CH}]}
]};
})();
