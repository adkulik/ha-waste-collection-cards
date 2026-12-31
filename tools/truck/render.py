import sys,os; [os.makedirs(d,exist_ok=True) for d in('build/m','build/out')]; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from model import *
from PIL import Image
CAM=dict(origin=[18,-21,8.6],target=[3.05,-.95,1.12],fov=24.6)
def sensor(W,H,crop=None):
    film={'type':'hdrfilm','width':W,'height':H,'pixel_format':'rgba','rfilter':{'type':'gaussian'}}
    if crop: film.update(crop_offset_x=crop[0],crop_offset_y=crop[1],crop_width=crop[2]-crop[0],crop_height=crop[3]-crop[1])
    return {'type':'perspective','fov':CAM['fov'],'fov_axis':'x','to_world':mi.ScalarTransform4f().look_at(origin=CAM['origin'],target=CAM['target'],up=[0,0,1]),'film':film,'sampler':{'type':'independent'}}
def lights(night):
    look=mi.ScalarTransform4f().look_at
    if night: return [{'type':'constant','radiance':{'type':'rgb','value':[.095,.125,.2]}},
        {'type':'rectangle','to_world':look(origin=[-8,-22,30],target=[2,0,0],up=[0,0,1])@mi.ScalarTransform4f().scale(3),'emitter':{'type':'area','radiance':{'type':'rgb','value':[9,12,18]}}}]
    return [{'type':'constant','radiance':{'type':'rgb','value':[.52,.59,.68]}},
        {'type':'rectangle','to_world':look(origin=[9,-26,30],target=[2,0,0],up=[0,0,1])@mi.ScalarTransform4f().scale(2.2),'emitter':{'type':'area','radiance':{'type':'rgb','value':[185,172,150]}}}]
def go(objs,night,W,H,spp,ground=None,crop=None,mask=False):
    if mask: objs=[{k:v for k,v in o.items() if k!='emitter'} for o in objs]
    s={'type':'scene','integrator':{'type':'path','max_depth':2 if mask else 7,'hide_emitters':mask},'sensor':sensor(W,H,crop)}
    for i,o in enumerate(lights(night)+list(objs)): s[f'x{i}']=o
    if ground is not None: s['g']={'type':'rectangle','to_world':mi.ScalarTransform4f().translate([0,0,ground])@mi.ScalarTransform4f().scale(400),'bsdf':{'type':'diffuse','reflectance':{'type':'rgb','value':.55}}}
    return np.array(mi.render(mi.load_dict(s),spp=spp))
def tone(x): x=np.clip(x,0,None); x=x*(1+x/9)/(1+x*.55)*1.18; x=np.clip(x,0,1); return np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055)
def layer(objs,night,W,H,spp,ground,crop=None,dark=1.):
    """The objects with their shadow on a transparent ground."""
    A=go(objs,night,W,H,spp,ground,crop); B=go([],night,W,H,max(32,spp//4),ground,crop); B=np.dstack([__import__('scipy.ndimage',fromlist=['x']).gaussian_filter(B[...,c],20,mode='nearest') for c in range(4)]); M=go(objs,night,W,H,64,None,crop,True)
    a=np.clip(M[...,3:4],0,1); b=B[...,:3].mean((0,1),keepdims=True); 
    from scipy import ndimage as nd
    solid=a[...,0]>.985; empty=a[...,0]<.015
    sh=np.clip(1-(A[...,:3]/B[...,:3]).mean(-1),0,1); idx=nd.distance_transform_edt(~empty,return_distances=False,return_indices=True); sh=np.where(empty,sh,sh[tuple(idx)])
    near=nd.distance_transform_edt(~solid,return_distances=False,return_indices=True); col=np.where(solid[...,None],A[...,:3],A[...,:3][tuple(near)])
    sh=np.clip((nd.gaussian_filter(sh,1.2)-.05)/.95,0,1)*dark; al=a[...,0]+(1-a[...,0])*sh
    rgb=tone(col)*(a/np.maximum(al,1e-5)[...,None]); return np.dstack([rgb,al])
def save(x,fn,size=None):
    im=Image.fromarray((np.clip(x,0,1)*255+.5).astype('uint8'),'RGBA')
    if size: im=im.convert('RGBa').resize(size,Image.LANCZOS).convert('RGBA')
    im.save(fn); return im

SLOTS=[(3.55,-3.85),(2.45,-3.85),(1.35,-3.85),(.25,-3.85)]; BIN=1.3
BUSH=lambda: bush([(-1.9,1.6,1.25,1.3),(-3.0,2.5,.95,1.05),(-.9,2.9,1.6,1.35),(-2.7,.6,.6,.7)],52000)+bush([(8.6,3.4,.55,.62),(9.4,3.7,.42,.48)],9000,.06)
def project(p,W=1400,H=784):
    o,t=np.array(CAM['origin'],float),np.array(CAM['target'],float); f=(t-o)/np.linalg.norm(t-o); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f)
    d=np.asarray(p,float)-o; z=d@f; k=W/2/np.tan(np.radians(CAM['fov']/2)); return W/2+k*(d@r)/z, H/2-k*(d@u)/z, z
