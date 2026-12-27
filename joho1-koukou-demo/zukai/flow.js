/* フローチャート連動：行の番号を押すと、図の同じ場所が光る */
(function(){
if(typeof parseProg!=='function')return;
var main=document.getElementById('main'); if(!main)return;
var css=document.createElement('style');
css.textContent='.fwb{margin:4px 0 10px;min-height:44px;padding:8px 16px;border-radius:12px;border:2px solid #7c3aed;background:#fff;color:#7c3aed;font-weight:700;cursor:pointer}'
+'.fwm{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100;display:flex;align-items:center;justify-content:center;padding:8px}'
+'.fwp{background:#fff;color:#1b2622;border-radius:16px;width:min(980px,100%);height:min(94vh,860px);display:flex;flex-direction:column;overflow:hidden}'
+'.fwh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 10px;border-bottom:2px solid #eee}.fwh b{flex:1}.fwh button{min-height:40px;padding:4px 12px;border-radius:10px;border:2px solid #7c3aed;background:#fff;color:#7c3aed;font-weight:700;cursor:pointer}'
+'.fwi{padding:6px 12px;background:#fff8e1;font-size:14px;line-height:1.6;min-height:3.4em}'
+'.fwg{flex:1;display:grid;grid-template-rows:minmax(0,38%) minmax(0,1fr);min-height:0}@media(min-width:760px){.fwg{grid-template-rows:minmax(0,1fr);grid-template-columns:42% 1fr}}'
+'.fwl{overflow:auto;padding:6px;background:#1e2937;min-height:0}.fwl button{display:flex;gap:8px;width:100%;text-align:left;border:0;background:none;color:#fff;font:15px/1.5 monospace;padding:6px;border-radius:8px;cursor:pointer;white-space:pre}'
+'.fwl button i{font-style:normal;flex:none;width:28px;height:28px;line-height:28px;text-align:center;border-radius:50%;background:#7c3aed;font-weight:700}.fwl button.on{background:#ffd93d;color:#111}.fwl button.on i{color:#fff}'
+'.fwc{overflow:auto;min-height:0;padding:8px;text-align:center}.fwc g.nd{cursor:pointer}.fwc g.nd .sh{fill:#eef6ff;stroke:#2f6fb3;stroke-width:2}.fwc g.nd.on .sh{fill:#ffd93d;stroke:#e08600;stroke-width:4}.fwc path{fill:none;stroke:#555;stroke-width:1.8}.fwc text{font-size:13px;fill:#111}.fwc .yn{font-weight:700;fill:#c2410c}';
document.head.appendChild(css);
function E(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function len(s){var n=0;for(var i=0;i<s.length;i++)n+=s.charCodeAt(i)>255?13:7.6;return n;}
function wrap(t){var out=[],cur='';t.split('').forEach(function(ch){cur+=ch;if(len(cur)>165){var k=cur.lastIndexOf(' ');if(k>6){out.push(cur.slice(0,k));cur=cur.slice(k+1);}else{out.push(cur);cur='';}}});if(cur)out.push(cur);return out;}
function tree(N){var i=0;function block(d){var a=[];while(i<N.length&&N[i].d>=d){var n=N[i++];n.body=(i<N.length&&N[i].d>n.d)?block(n.d+1):[];a.push(n);}return a;}return block(0);}
/* 各部品：l=軸より左の幅、r=軸より右の幅、h=高さ、draw(x,y) */
function node(line,text,kind){
 var tl=wrap(text),w=Math.max(70,Math.max.apply(null,tl.map(len)))+(kind==='cond'?56:30),h=tl.length*17+(kind==='cond'?34:18);
 return {l:w/2,r:w/2,h:h,draw:function(x,y){
  var s='<g class="nd" data-l="'+line+'">',x0=x-w/2,x1=x+w/2,m=y+h/2;
  if(kind==='cond')s+='<polygon class="sh" points="'+x+','+y+' '+x1+','+m+' '+x+','+(y+h)+' '+x0+','+m+'"/>';
  else if(kind==='io')s+='<polygon class="sh" points="'+(x0+12)+','+y+' '+x1+','+y+' '+(x1-12)+','+(y+h)+' '+x0+','+(y+h)+'"/>';
  else s+='<rect class="sh" x="'+x0+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(kind==='end'?h/2:4)+'"/>';
  tl.forEach(function(t,k){s+='<text x="'+x+'" y="'+(m-(tl.length-1)*8.5+k*17+4.5)+'" text-anchor="middle">'+E(t)+'</text>';});
  if(line>=0)s+='<circle cx="'+(x0+4)+'" cy="'+(y+4)+'" r="10" fill="#7c3aed"/><text x="'+(x0+4)+'" y="'+(y+8.5)+'" text-anchor="middle" style="fill:#fff;font-weight:700">'+(line+1)+'</text>';
  return s+'</g>';}};}
var GAP=26;
function P(d,arrow){return '<path d="'+d+'"'+(arrow===false?'':' marker-end="url(#fwa)"')+'/>';}
function YN(x,y,t){return '<text class="yn" x="'+x+'" y="'+y+'">'+t+'</text>';}
function seq(items){
 if(!items.length)return {l:0,r:0,h:0,draw:function(){return '';}};
 var l=0,r=0,h=0;items.forEach(function(b,i){l=Math.max(l,b.l);r=Math.max(r,b.r);h+=b.h+(i?GAP:0);});
 return {l:l,r:r,h:h,draw:function(x,y){var s='';items.forEach(function(b,i){if(i){s+=P('M'+x+' '+y+'v'+GAP);y+=GAP;}s+=b.draw(x,y);y+=b.h;});return s;}};}
function ifB(chain){
 var c=chain[0],d=node(c.i,c.c,'cond'),yes=build(c.body),rest=chain.slice(1);
 var no=!rest.length?null:rest[0].k==='else'?build(rest[0].body):ifB(rest);
 var l=Math.max(d.l,yes.l),ar=Math.max(d.r,yes.r),nx=ar+26+(no?no.l:0),r=nx+(no?no.r:14);
 var hy=GAP+yes.h,hn=no?GAP+no.h:0,h=d.h+Math.max(hy,hn)+GAP;
 return {l:l,r:r,h:h,draw:function(x,y){
  var m=y+d.h/2,by=y+d.h,end=y+h,s=d.draw(x,y)+P('M'+x+' '+by+'v'+GAP)+YN(x+5,by+15,'はい');
  s+=yes.draw(x,by+GAP)+P('M'+x+' '+(by+hy)+'V'+end,false);
  s+=YN(x+d.r+3,m-5,'いいえ');
  if(no){s+=P('M'+(x+d.r)+' '+m+'H'+(x+nx)+'V'+(by+GAP))+no.draw(x+nx,by+GAP)+P('M'+(x+nx)+' '+(by+hn)+'V'+(end-10)+'H'+x);}
  else s+=P('M'+(x+d.r)+' '+m+'H'+(x+nx)+'V'+(end-10)+'H'+x);
  return s;}};}
function loop(line,cond,body){
 var d=node(line,cond,'cond'),l=Math.max(d.l,body.l)+22,r=Math.max(d.r,body.r)+22,h=d.h+GAP+body.h+18+GAP;
 return {l:l,r:r,h:h,draw:function(x,y){
  var m=y+d.h/2,by=y+d.h,be=by+GAP+body.h;
  return d.draw(x,y)+P('M'+x+' '+by+'v'+GAP)+YN(x+5,by+15,'はい')+body.draw(x,by+GAP)
   +P('M'+x+' '+be+'v10H'+(x-l+8)+'V'+m+'H'+(x-d.l))
   +YN(x+d.r+3,m-5,'いいえ')+P('M'+(x+d.r)+' '+m+'H'+(x+r-8)+'V'+(y+h-10)+'H'+x+'v10');}};}
function build(list){
 var out=[];
 for(var i=0;i<list.length;i++){var n=list[i];
  if(!n.t)continue;
  if(n.k==='if'){var ch=[n];while(i+1<list.length&&(list[i+1].k==='elif'||list[i+1].k==='else'))ch.push(list[++i]);out.push(ifB(ch));}
  else if(n.k==='while')out.push(loop(n.i,n.c,build(n.body)));
  else if(n.k==='for'){out.push(node(n.i,n.v+' = '+n.a,'proc'));out.push(loop(n.i,n.v+(n.dec?' >= ':' <= ')+n.b,seq([build(n.body),node(n.i,n.v+' = '+n.v+(n.dec?' - ':' + ')+n.s,'proc')].filter(function(b){return b.h;}))));}
  else if(n.body.length){out.push(node(n.i,'関数 '+n.t.replace(/:$/,''),'end'));out.push(build(n.body));}
  else out.push(node(n.i,n.t,n.k==='print'?'io':'proc'));}
 return seq(out);}
function chart(lines){
 var t=seq([node(-1,'開始','end'),build(tree(parseProg(lines))),node(-1,'終了','end')]),W=t.l+t.r+32,H=t.h+24;
 return '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" style="max-width:none" role="img" aria-label="フローチャート"><defs><marker id="fwa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:#555;stroke:none"/></marker></defs>'+t.draw(t.l+16,12)+'</svg>';}
function specRuns(lines){
 var S=window.SPEC,key=lines.join('\n'),found=null;
 (function walk(o){if(found||!o||typeof o!=='object')return;
  if(o.lines&&o.lines.join&&o.lines.join('\n')===key)found=o.inputs||[];
  if(o.verify&&o.verify.join&&o.verify.join('\n')===key)found=o.vinputs||[];
  Object.keys(o).forEach(function(k){walk(o[k]);});})(S);
 if(!found)return null;try{return run(lines,found).filter(function(s){return s.l>=0;});}catch(e){return null;}}
function open(lines,opener){
 var m=document.createElement('div');m.className='fwm';
 m.innerHTML='<div class="fwp" role="dialog" aria-modal="true" aria-label="フローチャート"><div class="fwh"><b>プログラムとフローチャート</b><button type="button" data-a="step">順に動かす ▶</button><button type="button" data-a="close">閉じる ✕</button></div><div class="fwi">行の番号を押してください。図の同じ番号の場所が黄色になります。図を押すと、行が黄色になります。</div><div class="fwg"><div class="fwl">'
 +lines.map(function(t,i){return '<button type="button" data-l="'+i+'"><i>'+(i+1)+'</i>'+E(t)+'</button>';}).join('')+'</div><div class="fwc">'+chart(lines)+'</div></div></div>';
 document.body.appendChild(m);var keep=document.body.style.overflow;document.body.style.overflow='hidden';
 var info=m.querySelector('.fwi'),box=m.querySelector('.fwc'),code=m.querySelector('.fwl'),st=specRuns(lines),k=0;
 var sb=m.querySelector('[data-a=step]');if(!st||!st.length)sb.remove();
 function into(p,el){var a=p.getBoundingClientRect(),b=el.getBoundingClientRect();p.scrollTop+=b.top-a.top-(a.height-b.height)/2;p.scrollLeft+=b.left-a.left-(a.width-b.width)/2;}
 function mark(l,which){
  m.querySelectorAll('.on').forEach(function(e){e.classList.remove('on');});
  var b=code.querySelector('[data-l="'+l+'"]');if(b){b.classList.add('on');into(code,b);}
  var g=[].slice.call(box.querySelectorAll('g[data-l="'+l+'"]'));
  if(which!=null)g=[g[Math.min(which,g.length-1)]].filter(Boolean);
  g.forEach(function(e){e.classList.add('on');});if(g[0])into(box,g[0]);
  return g.length;}
 function close(){m.remove();document.body.style.overflow=keep;document.removeEventListener('keydown',esc_);if(opener)opener.focus();}
 function esc_(e){if(e.key==='Escape')close();}
 document.addEventListener('keydown',esc_);
 var seen={};
 m.addEventListener('click',function(ev){
  if(ev.target===m)return close();
  var a=ev.target.closest('[data-a]');if(a&&a.dataset.a==='close')return close();
  if(a&&a.dataset.a==='step'){
   if(k>=st.length){k=0;seen={};}
   var s=st[k],l=s.l,which=null;
   if(/^\s*([|L]\s?)*\S+\s*を.*ながら繰り返す/.test(lines[l])){var inc=s.n.indexOf('増や')>=0||s.n.indexOf('減ら')>=0;
     which=!seen[l]?1:(k&&st[k-1].l!==l?2:1);seen[l]=1;}
   mark(l,which);k++;
   var v=Object.keys(s.v).map(function(x){return x+' = '+fmtVal(s.v[x]);}).join('、');
   info.innerHTML='<b>手順 '+k+'／'+st.length+'　'+(l+1)+'行目</b>　'+s.n+(v?'<br>いまの値：'+E(v):'')+(s.o.length?'<br>画面の表示：'+E(s.o.join(' / ')):'');
   sb.textContent=k>=st.length?'最初から ▶':'次へ ▶';return;}
  var t=ev.target.closest('[data-l]');if(t&&+t.dataset.l>=0){var l2=+t.dataset.l,c=mark(l2);info.innerHTML='<b>'+(l2+1)+'行目</b>　<code>'+E(lines[l2])+'</code>'+(c?'':'<br>この行は、上の分かれ道の「いいえ」の側です。');}
 });
 m.querySelector('[data-a=close]').focus();}
function attach(){
 main.querySelectorAll('pre').forEach(function(pre){
  if(pre.dataset.fw)return;
  var get=function(){var a=pre.textContent.replace(/\n+$/,'').split('\n');return a.every(function(x,i){return x.indexOf((i+1)+'  ')===0;})?a.map(function(x){return x.replace(/^\d+  /,'');}):null;};
  if(!get())return;pre.dataset.fw=1;
  var b=document.createElement('button');b.type='button';b.className='fwb';b.textContent='🔀 フローチャートで見る';
  b.addEventListener('click',function(){var L=get();if(L)open(L,b);});pre.after(b);});}
attach();new MutationObserver(attach).observe(main,{childList:true,subtree:true});
})();
