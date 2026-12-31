from render import *
import json,sys
W,H=1400,784; Q=lambda x,y:(int(x),int(y))
info={}
# a kuka és a fenyő a második helyen, kétszeres felbontásban
p=[project((x,y,PZ)) for x,y in SLOTS]; print('helyek',p)
u,v,z=p[1]; box_=(int(u-95),int(v-125),int(u+115),int(v+22)); info=dict(bin=box_,slots=p,W=W)
for n in(0,1):
    m=['day','night'][n]; c=[2*k for k in box_]
    b,d=bin_(*SLOTS[1],PZ,BIN); im=layer(b+d,n,2*W,2*H,320,PZ,c); save(im,f'build/out/bin-{m}.png')
    if not n:
        lit=[{**o,'bsdf':matt([0,0,0]),'emitter':{'type':'area','radiance':{'type':'rgb','value':1.}}} for o in b]+[{**o,'bsdf':{'type':'diffuse','reflectance':{'type':'rgb','value':0.}}} for o in d]
        s={'type':'scene','integrator':{'type':'path','max_depth':1},'sensor':sensor(2*W,2*H,c)}
        for i,o in enumerate(lit): s[f'x{i}']=o
        k=np.clip(np.array(mi.render(mi.load_dict(s),spp=128))[...,0],0,1); save(np.dstack([k*0]*3+[k]),'build/out/bin-mask.png')
    u4,v4,_=p[3]; t=(int(u4-75),int(v4-235),int(u4+90),int(v4+30)); info['tree']=t
    save(layer(fir(*SLOTS[3],PZ),n,2*W,2*H,256,PZ,[2*k for k in t]),f'build/out/tree-{m}.png'); print(m,'kész',flush=True)
json.dump(info,open('build/out/info.json','w'))
for n in(0,1):
    m=['day','night'][n]; save(layer(truck(n)+pavement()+BUSH(),n,W,H,420,0),f'build/out/truck-{m}.png'); print('truck',m,flush=True)
