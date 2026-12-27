(function(){
var D=window.MZ,root=document.getElementById('mz');if(!D||!root)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
var open=el('button','mz-open','▶ 四国めたんの動く図解：'+D.title);root.appendChild(open);
var ov=el('div','mz-ov'),box=el('div','mz-box');ov.appendChild(box);ov.setAttribute('role','dialog');ov.setAttribute('aria-label',D.title);
var head=el('div','mz-head');head.appendChild(el('b',null,D.title));var x=el('button','mz-x','閉じる');head.appendChild(x);box.appendChild(head);
var say=el('div','mz-say');var face=el('span','mz-face','めたん');var txt=el('p');say.appendChild(face);say.appendChild(txt);box.appendChild(say);
var vars=el('div','mz-vars');box.appendChild(vars);
var flow=el('div','mz-flow');box.appendChild(flow);
var nodes=D.nodes.map(function(n,i){if(i){var a=el('div','mz-arrow');a.appendChild(el('i'));flow.appendChild(a);}
 var d=el('button','mz-node c'+(i%5));d.appendChild(el('b',null,n[0]));d.appendChild(el('small',null,n[1]));flow.appendChild(d);
 d.onclick=function(){var k=D.path.findIndex(function(p){return p[0]===i});if(k>=0){go(k,true);}};return d;});
var bar=el('div','mz-bar');function btn(t,f){var b=el('button',null,t);b.onclick=f;bar.appendChild(b);return b;}
var cur=0,playing=false,au=new Audio(),timer=null;
btn('⏮ 最初',function(){go(0,playing)});btn('◀ 前',function(){go(cur-1,playing)});
var pb=btn('▶ 再生',function(){if(playing)stop();else{if(cur===D.path.length-1)cur=0;go(cur,true);}});
btn('次 ▶',function(){go(cur+1,playing)});
var rate=el('select');[['0.8','ゆっくり'],['1','ふつう'],['1.25','速め']].forEach(function(r){var o=el('option',null,r[1]);o.value=r[0];if(r[0]==='1')o.selected=true;rate.appendChild(o);});rate.onchange=function(){au.playbackRate=+rate.value};bar.appendChild(rate);
box.appendChild(bar);var pos=el('div','mz-pos');box.appendChild(pos);box.appendChild(el('div','mz-cr','VOICEVOX:四国めたん'));
document.body.appendChild(ov);
function stop(){playing=false;clearTimeout(timer);au.pause();pb.textContent='▶ 再生';}
function show(){var p=D.path[cur];txt.textContent=p[1];
 nodes.forEach(function(n,i){n.classList.toggle('on',i===p[0]);n.classList.toggle('done',i<p[0]);});
 var arrows=flow.querySelectorAll('.mz-arrow');arrows.forEach(function(a,i){a.classList.toggle('run',i===p[0]-1);});
 vars.textContent='';(p[2]||[]).forEach(function(v){vars.appendChild(el('span',null,v));});
 pos.textContent=(cur+1)+' / '+D.path.length;var n=nodes[p[0]];box.scrollTo({top:Math.max(0,n.offsetTop-box.clientHeight/2),behavior:'smooth'});}
function go(k,play){clearTimeout(timer);au.pause();cur=Math.max(0,Math.min(D.path.length-1,k));show();playing=play;pb.textContent=play?'⏸ 停止':'▶ 再生';if(!play)return;
 var next=function(ms){timer=setTimeout(function(){if(cur<D.path.length-1)go(cur+1,true);else stop();},ms);};
 au.src=D.audio+'_'+cur+'.mp3';au.playbackRate=+rate.value;au.onended=function(){next(500)};au.onerror=function(){next(3500)};
 var pr=au.play();if(pr&&pr.catch)pr.catch(function(){stop();});}
open.onclick=function(){ov.classList.add('show');go(0,true);};
function close(){stop();ov.classList.remove('show');}
x.onclick=close;ov.onclick=function(e){if(e.target===ov)close();};document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();
