import io,random,os,sys
from PIL import Image,ImageDraw,ImageFilter
"""Made-up covers and backgrounds, so no real album art or account is needed"""
def jpg(m):
    b=io.BytesIO();m.save(b,'JPEG',quality=88);return b.getvalue()
def grain(w,h,a,b,seed):
    r=random.Random(seed);m=Image.new('RGB',(w//8,h//8));p=m.load()
    for y in range(h//8):
        k=r.random()
        for x in range(w//8):
            v=min(1,max(0,.6*k+.4*r.random()));p[x,y]=tuple(int(q+(z-q)*v) for q,z in zip(a,b))
    return jpg(m.resize((w,h)).filter(ImageFilter.GaussianBlur(2)))
room=grain(1600,943,(40,28,22),(190,140,90),1);wood=grain(1600,1030,(92,60,36),(176,128,84),2)
cols=[('#b5472f','#f2c14e','#23395b'),('#0f4c5c','#e36414','#fb8b24'),('#5f0f40','#9a031e','#fcbf49'),('#184e77','#76c893','#d9ed92'),('#3c096c','#ff6d00','#e0aaff'),('#222','#ddd','#888'),('#2b9348','#ffff3f','#007f5f'),('#d62828','#003049','#eae2b7')]
def cover(i):
    r=random.Random(i);c=cols[i%8];m=Image.new('RGB',(600,600),c[0]);d=ImageDraw.Draw(m)
    for k in range(9):
        x,y,s=r.randint(-100,600),r.randint(-100,600),r.randint(60,330);d.ellipse((x,y,x+s,y+s),fill=c[1+k%2])
    return jpg(m)
CV=[cover(i) for i in range(12)]
