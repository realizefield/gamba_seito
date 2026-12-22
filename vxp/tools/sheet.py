# shot.js の絵を縦につなげて見やすくする： python3 sheet.py <フォルダ> <出力頭> K1 K2 …（5本ずつ）
import sys,re
from PIL import Image
d,o,*ks=sys.argv[1:]
if not ks:
    import os;ks=sorted((f[:-4] for f in os.listdir(d) if re.match(r'^[A-Z]\d',f)),key=lambda k:(k[0],int(re.findall(r'\d+',k)[0]),k))
n=0
for i in range(0,len(ks),6):
    rows=[]
    for k in ks[i:i+6]:
        im=Image.open(f'{d}/{k}.png').convert('RGB');w,h=384,240;C=im.width//w;R=im.height//h
        cells=[im.crop((c*w,r*h,c*w+w,r*h+h)) for r in range(R) for c in range(C)][:8]
        row=Image.new('RGB',(8*w,h),'white')
        for j,c in enumerate(cells): row.paste(c,(j*w,0))
        rows.append(row)
    S=Image.new('RGB',(8*384,240*len(rows)))
    for j,r in enumerate(rows): S.paste(r,(0,240*j))
    S=S.resize((S.width*2//3,S.height*2//3),Image.LANCZOS);S.save(f'{o}{n}.png');n+=1
print(n)
