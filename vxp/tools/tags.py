# 物理の各ページの </body> の前に、動くポップ解説の読みこみを入れる（何度実行してもよい）
import re,sys,os,hashlib
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
P={'buttai':'buttai-undou','tsuriai':'tsuriai','undou':'undouhouteishiki','energy':'shigoto-energy','undouryou':'undouryou','enundou':'enundou','tanshindou':'tanshindou','banyuu':'banyuinryoku','nami':'nami','kansho':'kansho','oto':'oto','netsu':'netsu','kitai':'kitai','bunshi':'bunshi','denkai':'denkai','condenser':'condenser','kairo':'kairo','denryu':'denryu','yudou':'yudou','kouryu':'kouryu','denshi':'denshi','genshi':'genshi'}
v=lambda f:hashlib.md5(open(os.path.join(R,f),'rb').read()).hexdigest()[:8]
for u,p in P.items():
    if not os.path.exists(f'{R}/{u}/t.js'): continue
    f=f'{R}/../butsuri-{p}.html';s=open(f,encoding='utf-8',newline='').read()
    s=re.sub(r'<!--vxp-->.*?<!--/vxp-->\r?\n?','',s,flags=re.S)
    t='<!--vxp-->'+''.join(f'<script src="vxp/{x}?v={v(x)}"></script>' for x in ('engine.js',f'les-{u}.js',f'{u}/t.js'))+'<!--/vxp-->\n'
    i=s.rindex('</body>');s=s[:i]+t+s[i:]
    open(f,'w',encoding='utf-8',newline='').write(s);print(p)
