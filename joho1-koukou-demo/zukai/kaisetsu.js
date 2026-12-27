/* プログラミング編：ヒント1・2・3と詳しい解説（段階表示） */
(function(){
if(typeof SPEC==='undefined')return;
var S=SPEC, main=document.getElementById('main');
function E(s){return esc(s);}
function bare(l){return l.replace(/^(\s*[|L]\s?)+/,'');}
var WORDS=[
 [/^[|L\s]*\w+(\[[^\]]*\])*\s*=[^=]/,'<code>=</code> は「等しい」ではありません。<b>右側を先に計算して、左の名前の箱に入れる</b>という意味です。'],
 [/もし.*ならば/,'<code>もし 条件 ならば</code>：条件が正しい（真）ときだけ、下の <code>|</code> や <code>L</code> が付いた行を実行します。'],
 [/そうでなくもし/,'<code>そうでなくもし</code>：上の条件が違ったときだけ、次の条件を調べます。'],
 [/そうでなければ/,'<code>そうでなければ</code>：上の条件がどれも違ったときに実行します。'],
 [/ながら繰り返す/,'<code>○を A から B まで C ずつ増やしながら繰り返す</code>：○を A にして中を実行し、C を足してまた実行します。B を超えたら終わります。B のときも実行します。'],
 [/の間繰り返す/,'<code>条件 の間繰り返す</code>：条件が真の間、中の行を何度も実行します。毎回、先に条件を調べます。'],
 [/\*\*/,'<code>**</code>：累乗です。2 ** 3 は 2×2×2 で 8 です。'],
 [/[^*]\*[^*]/,'<code>*</code>：掛け算（×）です。'],
 [/表示する/,'<code>表示する( )</code>：かっこの中の値を画面に出します。<code>"　"</code> で囲んだ部分は、そのままの文字です。'],
 [/÷/,'<code>÷</code>：割り算の答えの整数の部分（商）です。17 ÷ 5 は 3 です。'],
 [/%/,'<code>%</code>：割り算の余りです。17 % 5 は 2 です。'],
 [/\w\[/,'<code>名前[番号]</code>：配列（番号の付いた箱の列）の、その番号の中身です。番号の数え始めは、プログラムの中の使い方で確かめます。'],
 [/要素数/,'<code>要素数(配列)</code>：配列に入っている値の個数です。'],
 [/を返す|^\w+\([^)]*\)\s*:/,'<b>関数</b>：<code>名前(受け取る値):</code> で作り、<code>○ を返す</code> で結果を呼び出した場所へ戻します。'],
 [/==|!=|>=|<=/,'<code>==</code> は「等しい」、<code>!=</code> は「等しくない」、<code>&gt;=</code> は「以上」、<code>&lt;=</code> は「以下」です。'],
 [/\b(and|or|not)\b/,'<code>and</code> は両方とも真、<code>or</code> はどちらかが真、<code>not</code> は真と偽を反対にします。']];
function words(lines){var w=WORDS.filter(function(p){return lines.some(function(l){return p[0].test(l);});});
 return w.length?'<p><b>使われている書き方</b></p><ul>'+w.map(function(p){return '<li>'+p[1]+'</li>';}).join('')+'</ul>':'';}
function trace(lines,inputs){try{return run(lines,inputs).filter(function(s){return s.l>=0;});}catch(e){return [];}}
function vals(s){return Object.keys(s.v).map(function(k){return k+' = '+fmtVal(s.v[k]);}).join('、')||'まだありません';}
/* 計算の順番を1つずつ */
var SYM={'**':['累乗','を'],'*':['掛け算'],'/':['割り算'],'÷':['割り算の商（整数の部分）'],'%':['割り算の余り'],'+':['足し算'],'-':['引き算']};
function calcSteps(expr){
 var tk=String(expr).match(/\d+(\.\d+)?|\*\*|[+\-*\/÷%()]|\S/g)||[];
 if(!tk.every(function(t){return /^(\d+(\.\d+)?|\*\*|[+\-*\/÷%()])$/.test(t);}))return null;
 for(var i=0;i<tk.length;i++)if(tk[i]==='-'&&(i===0||/^(\*\*|[+\-*\/÷%(])$/.test(tk[i-1])))return null;
 var out=[],g=0;
 function num(x){return /^-?\d/.test(x);}
 while(tk.length>1&&g++<20){
  var l=0,r=tk.length,c=tk.indexOf(')');
  if(c>=0){l=tk.lastIndexOf('(',c)+1;r=c;if(l<1)return null;
   if(r-l===1){tk.splice(l-1,3,tk[l]);continue;}}
  var at=-1,j;
  for(j=r-2;j>l;j--)if(tk[j]==='**'){at=j;break;}
  [['*','/','÷','%'],['+','-']].forEach(function(set){if(at<0)for(var k=l+1;k<r-1;k++)if(set.indexOf(tk[k])>=0){at=k;break;}});
  if(at<0||!num(tk[at-1])||!num(tk[at+1]))return null;
  var a=+tk[at-1],o=tk[at],b=+tk[at+1],v=o==='**'?Math.pow(a,b):o==='*'?a*b:o==='/'?a/b:o==='÷'?Math.floor(a/b):o==='%'?a%b:o==='+'?a+b:a-b;
  v=Math.round(v*1e10)/1e10;
  var how=o==='**'?a+' を '+b+' 回かけます（'+(b>0&&b<9?Array(b+1).join(a+'×').slice(0,-1):a+'の'+b+'乗')+'）':o==='*'?a+' × '+b:o==='/'?a+' ÷ '+b:o==='÷'?a+' の中に '+b+' は '+v+' 回入ります':o==='%'?a+' を '+b+' で割ると '+Math.floor(a/b)+' 余り '+(a%b):a+' '+o+' '+b;
  tk.splice(at-1,3,String(v));
  for(var m=0;m<tk.length-2;m++)if(tk[m]==='('&&tk[m+2]===')'){tk.splice(m,3,tk[m+1]);}
  out.push({part:a+' '+o+' '+b,kind:SYM[o][0],how:how,v:v,rest:tk.join(' '),done:tk.length===1});
 }
 return tk.length===1&&out.length?out:null;}
function calcLi(x){return '<li><b>'+x.kind+'</b>　<code>'+E(x.part)+'</code><br>'+E(x.how)+' ＝ <b>'+x.v+'</b>'+(x.done?'':'<br><span class="ksv">式はこうなります：'+E(x.rest)+'</span>')+'</li>';}
function lineCalc(line,before){
 var t=bare(line),m=t.match(/^表示する\((.*)\)$/)||t.match(/^[\w\[\]]+\s*=(?!=)\s*(.+)$/);if(!m||/["',]/.test(m[1]))return '';
 var e=m[1];try{e=substExpr(e,before||{});}catch(x){return '';}
 var c=calcSteps(e);return c&&c.length>1?'<br><span class="ksv">計算の順番：</span><ol>'+c.map(calcLi).join('')+'</ol>':'';}
var RULE='<p><b>計算する順番</b></p><ol><li>かっこ ( ) の中</li><li><code>**</code>（累乗：何回もかける）</li><li><code>*</code>（掛け算）、<code>/</code>（割り算）、<code>÷</code>（商）、<code>%</code>（余り）</li><li><code>+</code>（足し算）、<code>-</code>（引き算）</li></ol><p>同じ順番の記号が並んでいるときは、左から計算します。</p>';
function exprList(lines,hint,why,answer){
 if(lines.length!==1)return null;var m=bare(lines[0]).match(/^表示する\((.*)\)$/);if(!m||/["',A-Za-z]/.test(m[1]))return null;
 var c=calcSteps(m[1]);if(!c)return null;
 var head='<p><code>表示する( )</code> は、かっこの中を<b>計算して、その結果を画面に出す</b>命令です。ここで計算する式は <code>'+E(m[1])+'</code> です。</p>';
 return [['ヒント1',head+RULE+'<p><b>考えてみましょう：</b>この式で、いちばん先に計算するのはどこですか。</p>'],
  ['ヒント2','<p>いちばん先に計算するのは、この部分です。'+(hint?'（'+hint+'）':'')+'</p><ol>'+calcLi(c[0])+'</ol>'+(c[0].done?'<p>この結果が画面に出ます。</p>':'<p>残った式を、自分で計算してみましょう。</p>')],
  ['詳しい解説','<ol>'+c.map(calcLi).join('')+'</ol><p>画面に出るのは <b>'+c[c.length-1].v+'</b> です。</p>'+(why?'<p><b>まとめ：</b>'+why+'</p>':'')+(answer||'')]];}
function steps(lines,st,from,to){
 return '<ol start="'+(from+1)+'" class="ksl">'+st.slice(from,to).map(function(s){var i=st.indexOf(s);return '<li><code>'+(s.l+1)+'行目　'+E(bare(lines[s.l]))+'</code><br>'+s.n+lineCalc(lines[s.l],i>0?st[i-1].v:{})+'<br><span class="ksv">この時点の値：'+E(vals(s))+'</span></li>';}).join('')+'</ol>';}
function staged(host,list){
 var box=document.createElement('div'),btn=document.createElement('button'),n=0;box.className='ks';btn.type='button';btn.className='btn sub2 ksb';
 function label(){btn.textContent=list[n][0]+'を見る';}
 btn.addEventListener('click',function(){var d=document.createElement('div');d.className='ksp'+(n===list.length-1?' last':'');d.innerHTML='<h4>'+list[n][0]+'</h4>'+list[n][1];box.insertBefore(d,btn);n++;if(n<list.length)label();else btn.remove();});
 label();box.appendChild(btn);host.appendChild(box);return box;}
function progList(lines,inputs,h1,why,answer){
 var x=exprList(lines,h1,why,answer);if(x)return x;
 var st=trace(lines,inputs),n=st.length,a=Math.min(2,n-1),b=Math.max(a,Math.min(n-1,Math.ceil(n/2)));
 var h2='<p>プログラムは、上から1行ずつ実行します。最初の'+a+'手順を一緒に追います。</p>'+steps(lines,st,0,a)+'<p>続きを、同じように自分で書いてみましょう。</p>';
 var h3=(b>a?'<p>途中の'+b+'手順目まで進めます。</p>'+steps(lines,st,a,b):'<p>残りの行で、値がどう変わるかを1つずつ確かめます。</p>')+'<p>ここから先の行が、答えを決めます。「この行は実行するか」「値はいくつになるか」を順に書きましょう。</p>';
 return [['ヒント1','<p>'+h1+'</p>'+words(lines)],['ヒント2',h2],['ヒント3',h3],
  ['詳しい解説',(why?'<p><b>考え方：</b>'+why+'</p>':'')+'<p><b>最初から最後まで、1行ずつ追います。</b></p>'+steps(lines,st,0,n)+(answer||'')]];}
function ctList(q){
 var T=S.ct, pre=T.pre.split('\n'), mark=(q.t.match(/[（(]\s*([ア-コ])\s*[）)]/)||[])[1];
 var hit=[];pre.forEach(function(l,i){if(mark&&new RegExp('[（(]\\s*'+mark+'\\s*[）)]').test(l))hit.push(i);});
 var cond='<ul>'+T.story.replace(/<br\s*\/?>/g,'。').split('。').filter(function(x){return x.replace(/<[^>]*>/g,'').trim();}).map(function(x){return '<li>'+x+'。</li>';}).join('')+'</ul>';
 var h2;
 if(hit.length){h2='<p>空らん（'+mark+'）があるのは、次の行です。前後の行と一緒に読みます。</p><pre>'+hit.map(function(i){return pre.slice(Math.max(0,i-1),i+2).map(E).join('\n');}).join('\n…\n')+'</pre>';}
 else h2='<p>この問いで聞かれていることに、関係する行を探します。変数の名前と、問いの言葉を結びつけます。</p><pre>'+E(T.pre)+'</pre>';
 var op=q.o.join(' '), how;
 if(/^[<>=!\s]+$/.test(op))how='境目の値（ちょうどその数）を当てはめて、真になるべきか偽になるべきかを確かめます。「以上・以下」はその数を含み、「より大きい・未満」は含みません。';
 else if(q.o.every(function(x){return /^-?[\d.]+$/.test(x);}))how='問題文の数をそのまま選ぶ前に、小さな例を1つ決めて手で計算します。その結果と同じになる数を探します。';
 else how='選択肢を1つずつ空らんに当てはめて、小さな例で手で追います。問題文の説明と違う動きをする選択肢を消していきます。';
 var v=T.verify||[], st=v.length?trace(v,T.vinputs):[];
 return [['ヒント1','<p>問題文の条件を、1つずつ確かめます。</p>'+cond],['ヒント2',h2],['ヒント3','<p>'+how+'</p>'+words(v.length?v:pre)],
  ['詳しい解説','<p><b>答え：</b>'+(q.a+1)+'「'+E(q.o[q.a])+'」</p><p><b>理由：</b>'+q.e+'</p>'+(st.length?'<p><b>完成したプログラムを、1行ずつ追います。</b></p><pre>'+codeHTML(v,-1,true)+'</pre>'+steps(v,st,0,st.length):'')]];}
(S.prac||[]).length;
function attach(){
 var ps=main.querySelectorAll('#pracCard .q');
 ps.forEach(function(d,i){if(d.dataset.ks)return;d.dataset.ks=1;var q=S.prac[i];
  var old=d.querySelector('button.sub2');if(old){old.remove();var h=d.querySelector('.hint');if(h)h.remove();}
  staged(d,progList(q.lines,q.inputs,q.hint,q.e,'<p><b>答え：</b>'+(q.a+1)+'「'+E(q.o[q.a])+'」</p>'));});
 main.querySelectorAll('#ctCard .q').forEach(function(d,i){if(d.dataset.ks)return;d.dataset.ks=1;staged(d,ctList(S.ct.qs[i]));});
}
var cards=[].slice.call(main.querySelectorAll('.card'));
(S.examples||[]).concat(S.after||[]).forEach(function(ex){
 var c=cards.filter(function(x){var h=x.querySelector('h2');return h&&h.textContent.indexOf(ex.title)>=0&&!x.dataset.ks;})[0];if(!c)return;c.dataset.ks=1;
 staged(c,progList(ex.lines,ex.inputs,(ex.predict?'問いは「'+ex.predict.q+'」です。':'')+'まず、どんな変数があるかを確かめます。次に、上の行から順に読みます。',ex.explain));});
if(S.fill){var f=cards.filter(function(x){return x.querySelector('table.tr');})[0];
 if(f)staged(f,progList(S.fill.lines,S.fill.inputs,'表は、1行実行するごとに1段ずつ埋めます。<code>=</code> のある行は、右側を先に計算します。値が変わらない変数は、前の段の値をそのまま書きます。',S.fill.hint));}
attach();
new MutationObserver(attach).observe(main,{childList:true,subtree:true});
})();
