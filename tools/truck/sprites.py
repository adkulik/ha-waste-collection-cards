import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'scene.py')).read().split("for n in(0,1):")[0].replace("box_=(int(u-95),int(v-125),int(u+115),int(v+22))","box_=(int(u-100),int(v-205),int(u+140),int(v+30))"))
from scipy import ndimage as nd
c=[2*k for k in box_]
def fade(im):
    h,w=im.shape[:2]; Y,X=np.mgrid[:h,:w]; f=np.clip(np.minimum(np.minimum(X,w-1-X),h-1-Y)/40,0,1); return f
for n in(0,1):
    m=['day','night'][n]; b,d=bin_(*SLOTS[1],PZ,BIN); im=layer(b+d,n,2*W,2*H,320,PZ,c); im[...,3]*=np.where(im[...,3]>.97,1,fade(im)); save(im,f'build/out/bin-{m}.png')
lit=[{**o,'bsdf':matt([0,0,0]),'emitter':{'type':'area','radiance':{'type':'rgb','value':1.}}} for o in b]+[{**o,'bsdf':{'type':'diffuse','reflectance':{'type':'rgb','value':0.}}} for o in d]
s={'type':'scene','integrator':{'type':'path','max_depth':1},'sensor':sensor(2*W,2*H,c)}
for i,o in enumerate(lit): s[f'x{i}']=o
k=np.clip(np.array(mi.render(mi.load_dict(s),spp=128))[...,0],0,1); save(np.dstack([k*0]*3+[k]),'build/out/bin-mask.png')
j=json.load(open('build/out/info.json')); t=j['tree']
L,T,R,B=box_; places=[]; trees=[]
for uu,vv,zz in p:
    q=p[1][2]/zz; places.append([round(uu-(p[1][0]-L)*q),round(vv-(p[1][1]-T)*q),round((R-L)*q)]); q=p[3][2]/zz; trees.append([round(uu-(p[3][0]-t[0])*q),round(vv-(p[3][1]-t[1])*q),round((t[2]-t[0])*q)])
x,y=SLOTS[1]; f=lambda dx,h:project((x+dx,y-(.26+.11*(h/1.19)+.035)*1.3,PZ+h))
a,b2,ce=f(-.2,.62),f(.2,.62),f(0,.62); up=f(0,.9)
print('kuka',places,'fa',trees,'arány',R-L,B-T,t[2]-t[0],t[3]-t[1]); print('ikon %',(ce[0]-L)/(R-L)*100,(ce[1]-T)/(B-T)*100,'skewY',np.degrees(np.arctan2(b2[1]-a[1],b2[0]-a[0])),'szűkülés',(b2[0]-a[0])/.4/((ce[1]-up[1])/.28))
for q in('day','night'):
    i=Image.open(f'build/out/truck-{q}.png'); 
    im=np.array(Image.open(f'build/out/tree-{q}.png')).astype(float)/255; im[...,3]*=np.where(im[...,3]>.97,1,fade(im)); im=save(im,f'build/out/tree2-{q}.png')
def web(src,dst,w,q):
    i=Image.open('build/out/'+src); i=i.convert('RGBa').resize((w,round(i.height*w/i.width)),Image.LANCZOS).convert('RGBA'); i.save('build/out/'+dst,quality=q,method=6,alpha_quality=85); print(dst,os.path.getsize('build/out/'+dst),i.size)
for q in('day','night'): web(f'truck-{q}.png',f'truck-{q}.webp',1200,84); web(f'bin-{q}.png',f'bin-{q}.webp',300,88); web(f'tree2-{q}.png',f'tree-{q}.webp',210,82)
web('bin-mask.png','bin-mask.webp',300,70)
