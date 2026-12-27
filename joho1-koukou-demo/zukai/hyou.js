/* トレース表：説明・答え・1行ずつの解説 */
(function(){
if(typeof S==='undefined'||!S.fill)return;
var tb=document.querySelector('table.tr input'); if(!tb)return;
var c=tb.closest('.card'), table=tb.closest('table'), wrap=table.closest('.tblwrap')||table;
var lines=S.fill.lines, vn=S.fill.vars;
var steps=run(lines,S.fill.inputs).filter(function(s){return s.type==='assign'||s.type==='for';});
function T(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function src(i){return lines[steps[i].l].replace(/^([|L]\s?)+/,'');}
function box(html,bg,bd){var d=document.createElement('div');d.style.cssText='background:'+bg+';border:2px solid '+bd+';border-radius:12px;padding:8px 14px;margin:12px 0;color:#1b2622;line-height:1.8';d.innerHTML=html;return d;}
var first=vn.map(function(v){var e=cellVal(steps[0],v);return '<b>'+T(v)+'</b> は '+(e===undefined?'まだ無いので<b>空らん</b>':'<b>'+T(e)+'</b>');}).join('、');
wrap.parentNode.insertBefore(box('<b>この表は何をするもの？</b><br>変数は、値を入れておく<b>名前のついた箱</b>です。この表は、プログラムを<b>1行実行するたびに、箱の中身がどうなっているか</b>を書き残すメモです（トレース表といいます）。共通テストでは、このメモを自分で作れると答えが出せます。<br><br><b>表の見方</b><br>・横の1段：その行を実行し<b>終わった直後</b>の様子<br>・縦の1列：1つの箱の中身の移り変わり<br><br><b>書き方の3つの約束</b><br>① その行で値が入った箱に、値を書きます。<br>② 前に入った値は消えないので、下の段にも<b>同じ値をもう一度</b>書きます。<br>③ まだ値が入っていない箱は、<b>空らん</b>のままにします。<br><br><b>例：1段目（'+T(src(0))+'）</b><br>'+first+'。','#eef6ff','#7fb6ee'),wrap);
var inputs=[].slice.call(table.querySelectorAll('input'));
function blank(){inputs.forEach(function(i){if(cellVal(steps[+i.dataset.r],i.dataset.k)===undefined&&i.classList.contains('ok'))i.placeholder='空らん';});}
var chk=[].slice.call(c.querySelectorAll('button')).filter(function(b){return b.textContent==='答えあわせ';})[0];
var msg=box('まず、数を入れてから「答えあわせ」を押してください。分からないときは「答えと解説を見る」を押してください。','#fff8e1','#ffd34d');msg.hidden=true;
c.addEventListener('click',function(ev){if(ev.target!==chk)return;var none=inputs.every(function(i){return i.value.trim()==='';});msg.hidden=!none;if(none)ev.stopImmediatePropagation();},true);
chk.addEventListener('click',blank);
var see=document.createElement('button');see.type='button';see.className='btn';see.textContent='答えと解説を見る';see.style.marginLeft='8px';
var redo=document.createElement('button');redo.type='button';redo.className='btn';redo.textContent='消してもう一度';redo.style.marginLeft='8px';
chk.after(see,redo);see.after(redo);redo.after(msg);
var ans=box('','#f1fbf4','#7fd09a');ans.hidden=true;msg.after(ans);
see.addEventListener('click',function(){
  msg.hidden=true;
  inputs.forEach(function(i){var e=cellVal(steps[+i.dataset.r],i.dataset.k);i.value=e===undefined?'':e;i.placeholder=e===undefined?'空らん':'';i.classList.remove('ng');i.classList.add('ok');});
  var prev={};
  ans.innerHTML='<b>答えと解説</b>（表に答えを入れました）<ol style="padding-left:1.4em">'+steps.map(function(s,i){
    var items=vn.map(function(v){var e=cellVal(s,v),t;
      if(e===undefined)t='空らん（まだ値がありません）';else if(prev[v]===undefined)t='<b>'+T(e)+'</b>（今、値が入りました）';else if(String(prev[v])!==String(e))t='<b>'+T(e)+'</b>（'+T(prev[v])+' から変わりました）';else t=T(e)+'（前の段と同じ）';
      prev[v]=e;return '<li>'+T(v)+'：'+t+'</li>';}).join('');
    return '<li style="margin-bottom:8px"><b>'+(s.l+1)+'行目　'+T(src(i))+'</b><br>'+(s.n||'')+'<ul style="padding-left:1.2em">'+items+'</ul></li>';}).join('')+'</ol>'+(S.fill.hint?'<p>💡 '+S.fill.hint+'</p>':'');
  ans.hidden=false;});
redo.addEventListener('click',function(){inputs.forEach(function(i){i.value='';i.placeholder='';i.classList.remove('ok','ng');});ans.hidden=true;msg.hidden=true;var f=chk.parentNode.querySelector('.exp.show');if(f)f.classList.remove('show');});
})();
