"""The garbage truck, bins, bush and tree of the truck card, modelled in code (metres, z up)."""
import numpy as np, trimesh
from scipy.spatial import ConvexHull
import mitsuba as mi
mi.set_variant('scalar_rgb')
rng=np.random.default_rng(7)
BALL=trimesh.creation.icosphere(subdivisions=3,radius=1)

def ply(v,f,n,name,bsdf,**extra):
    v=np.asarray(v,'<f4'); cols=v if n is None else np.hstack([v,np.asarray(n,'<f4')]); fn=f'build/m/{name}.ply'
    head='ply\nformat binary_little_endian 1.0\nelement vertex %d\nproperty float x\nproperty float y\nproperty float z\n'%len(v)
    if n is not None: head+='property float nx\nproperty float ny\nproperty float nz\n'
    head+='element face %d\nproperty list uchar int vertex_indices\nend_header\n'%len(f)
    q=np.zeros(len(f),dtype=[('n','u1'),('i','<i4',3)]); q['n']=3; q['i']=f
    with open(fn,'wb') as h: h.write(head.encode()); h.write(cols.astype('<f4').tobytes()); h.write(q.tobytes())
    return {'type':'ply','filename':fn,'bsdf':bsdf,**extra}
_n=[0]
def nm(): _n[0]+=1; return f'o{_n[0]}'

def hull(points,r,bsdf,**extra):
    """A solid with the given corner points and edges rounded with radius r."""
    points=np.asarray(points,float); c=points.mean(0)
    inner=points-np.sign(points-c)*0
    v=np.concatenate([p+BALL.vertices*r for p in inner]); nn=np.tile(BALL.vertices,(len(points),1))
    h=ConvexHull(v); f=h.simplices.copy()
    a,b,d=v[f[:,0]],v[f[:,1]],v[f[:,2]]
    flip=np.einsum('ij,ij->i',np.cross(b-a,d-a),h.equations[:,:3])<0; f[flip]=f[flip][:,::-1]
    return ply(v,f,nn,nm(),bsdf,**extra)
def box(x0,x1,y0,y1,z0,z1,bsdf,r=.02,**e):
    q=[(x,y,z) for x in(x0+r,x1-r) for y in(y0+r,y1-r) for z in(z0+r,z1-r)]
    return hull(q,r,bsdf,**e)
def prism(xz,y0,y1,bsdf,r=.05,**e):
    """A convex side view (x, z) from y0 to y1; the outline is that of the rounded solid."""
    from shapely.geometry import Polygon
    p=np.array(Polygon(xz).convex_hull.buffer(-r,join_style=2).exterior.coords)[:-1]
    return hull([(x,y,z) for x,z in p for y in(y0+r,y1-r)],r,bsdf,**e)
def lathe(profile,center,bsdf,axis='y',n=72):
    """profile: (radius, along) turned round the axis."""
    m=trimesh.creation.revolve(np.array(profile,float),sections=n)
    if axis=='y': m.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[1,0,0]))
    if axis=='x': m.apply_transform(trimesh.transformations.rotation_matrix(np.pi/2,[0,1,0]))
    m.apply_translation(center); m=trimesh.graph.smooth_shade(m,angle=.6) if hasattr(trimesh.graph,'smooth_shade') else m
    return ply(m.vertices,m.faces,m.vertex_normals,nm(),bsdf)
def rod(a,b,r,bsdf): return hull([a,b],r,bsdf)

def paint(rgb,rough=.12): return {'type':'twosided','b':{'type':'principled','base_color':{'type':'rgb','value':rgb},'roughness':.45,'specular':.5,'clearcoat':.7,'clearcoat_gloss':.93}}
def matt(rgb,rough=.6,spec=.3): return {'type':'twosided','b':{'type':'principled','base_color':{'type':'rgb','value':rgb},'roughness':rough,'specular':spec}}
def metal(rgb,rough=.3): return {'type':'twosided','b':{'type':'principled','base_color':{'type':'rgb','value':rgb},'roughness':rough,'metallic':.9,'specular':.5}}
def srgb(h):
    c=np.array([int(h[i:i+2],16) for i in(1,3,5)])/255; return [float(x) for x in np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)]
WHITE=paint(srgb('#eef1f0')); GREEN=paint(srgb('#1f8a5b')); DARKGREEN=paint(srgb('#176b46')); GREY=matt(srgb('#8c969c'),.45)
BLACK=matt(srgb('#23282c'),.5); TYRE=matt(srgb('#1b1d1f'),.85,.2); GLASS={'type':'twosided','b':{'type':'principled','base_color':{'type':'rgb','value':srgb('#16222c')},'roughness':.06,'specular':.9,'clearcoat':1.,'clearcoat_gloss':.99}}
RIM=matt(srgb('#b9c0c4'),.42,.6); STEEL=matt(srgb('#98a1a7'),.35,.7); ORANGE=matt(srgb('#ff9a1f'),.3); RED=matt(srgb('#c8202a'),.3)

def glow(rgb,power): return {'type':'area','radiance':{'type':'rgb','value':[c*power for c in srgb(rgb)]}}

RECYCLE="M21.82,15.42L19.32,19.75C18.83,20.61 17.92,21.06 17,21H15V23L12.5,18.5L15,14V16H17.82L15.6,12.15L19.93,9.65L21.73,12.77C22.25,13.54 22.32,14.57 21.82,15.42M9.21,3.06H14.21C15.19,3.06 16.04,3.63 16.45,4.45L17.45,6.19L19.18,5.19L16.54,9.6L11.39,9.69L13.12,8.69L11.71,6.24L9.5,10.09L5.16,7.59L6.96,4.47C7.37,3.64 8.22,3.06 9.21,3.06M5.05,19.76L2.55,15.43C2.06,14.58 2.13,13.56 2.64,12.79L3.64,11.06L1.91,10.06L7.05,10.14L9.7,14.56L7.97,13.56L6.56,16H11V21H7.4C6.47,21.07 5.55,20.61 5.05,19.76Z"
def symbol(cx,cz,size,y,bsdf):
    from svgpathtools import parse_path
    from shapely.geometry import Polygon
    out=[]
    for sub in parse_path(RECYCLE).continuous_subpaths():
        pts=[]
        for s in sub: pts+=[s.point(t) for t in np.linspace(0,1,10,endpoint=False)]
        g=Polygon([((p.real-12)*size/24+cx,(12-p.imag)*size/24+cz) for p in pts]).buffer(0)
        m=trimesh.creation.extrude_polygon(g,.012); v=np.c_[m.vertices[:,0],y-m.vertices[:,2],m.vertices[:,1]]
        out.append(ply(v,m.faces[:,::-1],None,nm(),bsdf))
    return out

def wheel(x,y,r=.52,w=.32,s=-1):
    """s: the side it faces (-1 towards the viewer)."""
    o=[]
    h=w/2
    o.append(lathe([(r*.60,-h),(r*.93,-h),(r*.985,-h*.8),(r,-h*.45),(r,h*.45),(r*.985,h*.8),(r*.93,h),(r*.60,h)],(x,y,r),TYRE))
    f=y+s*h
    for sgn in(1,): 
        prof=[(0,.02),(r*.16,.02),(r*.2,-.05),(r*.42,-.10),(r*.52,-.02),(r*.6,.01),(r*.62,-.02)]
        prof=[(a,-s*b if False else (b if s<0 else -b)) for a,b in prof]
        # (a turned profile runs along +y after the rotation)
        o.append(lathe([(a,(b if s<0 else b)) for a,b in prof],(x,f,r),RIM))
    for k in range(10):
        a=k*np.pi/5; o.append(hull([(x+np.cos(a)*r*.3,f+s*(-.015),r+np.sin(a)*r*.3)],.022,STEEL))
    return o

def truck(night=False):
    o=[]; W=1.22
    # chassis
    o.append(box(-.3,7.3,-.55,.55,.55,.95,BLACK,.04))
    # body
    o.append(box(.95,5.42,-W,W,1.12,3.36,WHITE,.09))
    o.append(box(.9,5.47,-W-.02,W+.02,1.02,1.2,GREEN,.03))
    for x in(1.02,5.28): o.append(box(x,x+.1,-W-.035,W+.035,1.15,3.3,WHITE,.03))
    o.append(box(1.0,5.38,-W-.035,-W+.05,3.2,3.3,WHITE,.03)); o.append(box(1.0,5.38,W-.05,W+.035,3.2,3.3,WHITE,.03))
    o.append(box(1.25,5.15,-W-.012,-W+.02,1.5,1.58,GREEN,.01))
    o+=symbol(3.2,2.4,1.5,-W-.002,GREEN)
    for x in np.linspace(1.5,4.9,5): o.append(box(x,x+.06,-W+.1,W-.1,3.33,3.39,WHITE,.02))
    # rear hopper
    o.append(prism([(1.0,.98),(1.0,3.42),(.45,3.42),(-.62,2.15),(-.72,1.15),(-.45,.78),(.6,.78)],-W-.03,W+.03,DARKGREEN,.08))
    o.append(prism([(.72,1.25),(.72,3.1),(.42,3.1),(-.4,2.1),(-.48,1.25)],-W-.055,-W,GREEN,.02))
    o.append(rod((.55,-W-.12,2.95),(.05,-W-.12,2.05),.05,STEEL)); o.append(rod((.05,-W-.12,2.05),(-.2,-W-.12,1.6),.075,BLACK))
    o.append(box(-.35,.2,-W-.1,-W,1.0,1.12,ORANGE,.02)); o.append(box(-.62,-.45,-W-.06,-W+.05,1.25,1.6,RED,.02))
    # skirts and tank
    o.append(box(2.95,5.35,-W+.02,-W+.1,.55,.98,GREY,.03)); 
    for z in(.66,.78,.9): o.append(box(3.0,5.3,-W-.005,-W+.05,z,z+.03,BLACK,.01))
    # cab
    cab=[(5.6,.62),(7.62,.62),(7.8,.8),(7.84,1.55),(7.5,2.95),(7.3,3.1),(5.6,3.1)]
    o.append(prism(cab,-1.2,1.2,GREEN,.14))
    o.append(prism([(5.6,3.02),(7.25,3.02),(7.0,3.26),(5.6,3.38)],-1.1,1.1,GREEN,.09))
    o.append(box(5.44,5.62,-1.05,1.05,.9,3.0,BLACK,.03))
    # windscreen: a dark band on the sloping front
    d=np.array([7.5-7.84,2.95-1.55]); d/=np.linalg.norm(d); nrm=np.array([d[1],-d[0]])
    a=np.array([7.84,1.55])+d*.12; b=np.array([7.84,1.55])+d*1.22
    q=[(p[0]+nrm[0]*k,y,p[1]+nrm[1]*k) for p,w in((a,1.02),(b,.96)) for y in(-w,w) for k in(-.05,-.006)]
    o.append(hull(q,.03,GLASS))
    # side window, door
    o.append(prism([(5.95,1.72),(7.38,1.72),(7.18,2.78),(5.95,2.78)],-1.225,-1.1,GLASS,.02))
    for x in(5.86,7.2): o.append(box(x,x+.018,-1.206,-1.1,.95 if x<6 else 1.05,1.66,BLACK,.004))
    o.append(box(5.98,6.22,-1.235,-1.15,1.42,1.48,BLACK,.02))
    o.append(box(5.7,7.7,-1.212,-1.1,1.18,1.26,WHITE,.004))
    # front: grille, bumper, lights
    o.append(box(7.70,7.875,-.72,.72,.98,1.42,BLACK,.04))
    for z in(1.08,1.19,1.30): o.append(box(7.85,7.9,-.66,.66,z,z+.035,STEEL,.012))
    o.append(prism([(7.0,.42),(7.86,.42),(7.93,.55),(7.92,.86),(7.0,.86)],-1.22,1.22,BLACK,.06))
    for y in(-.98,.98):
        o.append(box(7.72,7.885,y-.2,y+.2,1.02,1.3,BLACK,.04))
        o.append(box(7.86,7.91,y-.15,y+.15,1.07,1.25,matt(srgb('#fff7df'),.2),.03,**({'emitter':glow('#fff0c4',14)} if night else {'emitter':glow('#fffbe8',.9)})))
        o.append(box(7.9,7.945,y-.12,y+.12,.62,.72,matt(srgb('#ffd9a0'),.2),.02))
    o.append(box(7.92,7.945,-.27,.27,.6,.72,matt(srgb('#f4f6f6'),.4),.006))
    # mirrors
    for s in(-1,1):
        o.append(rod((7.35,s*1.2,2.75),(7.55,s*1.5,2.7),.025,BLACK)); o.append(box(7.46,7.6,s*1.5-.1,s*1.5+.1,2.05,2.7,BLACK,.05))
    # step, beacons
    o.append(box(5.95,6.2,-1.24,-1.0,.5,.62,BLACK,.02))
    for x,y in((6.2,-.8),(6.2,.8)):
        o.append(lathe([(0,.17),(.07,.16),(.09,.1),(.09,0),(0,0)],(x,y,3.32),ORANGE,'z') if not night else {'type':'sphere','center':[x,y,3.42],'radius':.1,'bsdf':ORANGE,'emitter':glow('#ff8a10',7)})
    # wheels with arches
    for x in(6.72,2.32,1.12):
        o+=wheel(x,-1.09); o+=wheel(x,1.09,s=1); o.append(lathe([(0,-.01),(.58,-.01),(.58,.01),(0,.01)],(x,-1.215,.62),BLACK))
    for x,z in((6.72,0),(2.32,0),(1.12,0)):
        ang=np.linspace(np.pi*.04,np.pi*.96,15)
        for p,q in zip(ang[:-1],ang[1:]):
            o.append(hull([(x+np.cos(t)*.63,y,.52+np.sin(t)*.63) for t in(p,q) for y in(-1.225,-.85)],.035,BLACK))
    for z,c in((1.62,'#ffb347'),):
        for x in(1.7,3.2,4.7): o.append(box(x,x+.12,-W-.02,-W+.01,1.28,1.34,matt(srgb(c),.3),.01,**({'emitter':glow(c,4)} if night else {})))
    return o

def bin_(x,y,z=0,s=1.0):
    """A two-wheeled bin, white where the waste colour goes: (body parts, dark parts)."""
    A=matt([.86,.86,.86],.38,.5); body=[];dark=[]
    T=lambda pts:[(x+px*s,y+py*s,z+pz*s) for px,py,pz in pts]
    body.append(hull(T([(a*wx,b,h) for h,wx,b0,b1 in((.05,.21,-.26,.2),(.92,.285,-.37,.27)) for a in(-1,1) for b in(b0,b1)]),.03*s,A))
    body.append(hull(T([(a*.31,b,h) for h in(.9,.96) for a in(-1,1) for b in(-.40,.30)]),.02*s,A))
    body.append(hull(T([(a*wx,b,h) for h,wx,b0,b1 in((1.0,.315,-.41,.33),(1.05,.27,-.35,.29)) for a in(-1,1) for b in(b0,b1)]),.022*s,A))
    body.append(hull(T([(-.2,.42,1.0),(.2,.42,1.0)]),.022*s,A))
    for a in(-.2,.2): body.append(hull(T([(a,.42,1.0),(a,.3,.97)]),.02*s,A))
    for a in(-.18,-.06,.06,.18): body.append(hull(T([(a,-.385,.88),(a,-.35,.79),(a,-.36,.88)]),.008*s,A))
    for a in(-1,1):
        dark.append(lathe([(0,-.035*s),(.08*s,-.035*s),(.1*s,-.03*s),(.1*s,.03*s),(.08*s,.035*s),(0,.035*s)],(x+a*.27*s,y+.27*s,z+.1*s),TYRE,'x',40))
    dark.append(hull(T([(-.27,.27,.1),(.27,.27,.1)]),.015*s,BLACK))
    return body,dark

def leaves(centers,normals,size,bsdf,elong=1.7):
    n=len(centers); a=rng.normal(size=(n,3)); nn=normals+a*.55; nn/=np.linalg.norm(nn,axis=1)[:,None]
    t=np.cross(nn,rng.normal(size=(n,3))); t/=np.linalg.norm(t,axis=1)[:,None]; b=np.cross(nn,t); s=size*rng.uniform(.7,1.3,(n,1))
    v=np.stack([centers-t*s*elong,centers+b*s*.7,centers+t*s*elong,centers-b*s*.7],1).reshape(-1,3); k=np.arange(n)[:,None]*4
    f=np.concatenate([k+[0,1,2],k+[0,2,3]]); return ply(v,f,None,nm(),bsdf)
def leaf(h): return {'type':'twosided','b':{'type':'diffuse','reflectance':{'type':'rgb','value':srgb(h)}}}
def bush(blobs,count,size=.075,shades=('#3f8f3a','#2f7a33','#5aa746','#276b2f')):
    o=[]; vol=np.array([b[3]**2 for b in blobs]); 
    for h in shades:
        C=[];Nn=[]
        for (cx,cy,cz,r),w in zip(blobs,vol/vol.sum()):
            k=int(count/len(shades)*w); d=rng.normal(size=(k,3)); d/=np.linalg.norm(d,axis=1)[:,None]; q=r*rng.uniform(.72,1.05,(k,1))
            C.append(np.array([cx,cy,cz])+d*q*[1,1,.92]); Nn.append(d)
        C=np.concatenate(C);Nn=np.concatenate(Nn); k=C[:,2]>.03; o.append(leaves(C[k],Nn[k],size,leaf(h)))
    for cx,cy,cz,r in blobs: o.append({'type':'sphere','center':[cx,cy,cz],'radius':r*.74,'bsdf':leaf('#1d4f24')})
    return o
def fir(x,y,z=0,H=1.75):
    """A small fir: whorls of drooping branches with needles."""
    seg={'#2f7d46':[], '#256a3b':[], '#3b9152':[]}; keys=list(seg)
    for i,h in enumerate(np.linspace(.16,.98,17)):
        L=(1-h)*.58*H*.62+.03; n=int(9+10*(1-h))
        for j in range(n):
            a=2*np.pi*j/n+i*.7+rng.normal()*.12; d=np.array([np.cos(a),np.sin(a),-.28+.35*h]); m=int(14+75*L)
            for t in np.linspace(.05,1,m):
                p=np.array([x,y,z+h*H])+d*L*t+[0,0,.10*L*t*t]
                for _ in range(4):
                    q=d*.6+rng.normal(size=3)*.6; q/=np.linalg.norm(q); seg[keys[rng.integers(3)]].append((p,p+q*(.06*(1.15-.5*t))))
    for _ in range(260):
        q=rng.normal(size=3); q/=np.linalg.norm(q); p=np.array([x,y,z+H*rng.uniform(.95,1.03)]); seg[keys[2]].append((p,p+q*.05))
    o=[rod((x,y,z),(x,y,z+H*.95),.028,matt(srgb('#5b4232'),.8))]
    for h,s in seg.items():
        s=np.array(s); a,b=s[:,0],s[:,1]; t=b-a; w=np.cross(t,rng.normal(size=t.shape)); w/=np.linalg.norm(w,axis=1)[:,None]; w*=.0065
        v=np.stack([a-w,a+w,b],1).reshape(-1,3); o.append(ply(v,np.arange(len(v)).reshape(-1,3),None,nm(),leaf(h)))
    return o
PZ=.13
def pavement():
    o=[]; M=matt(srgb('#b9bfc2'),.85,.2); K=matt(srgb('#9aa1a5'),.85,.2)
    for i in range(6): o.append(box(-1.62+i*1.2,-1.62+i*1.2+1.185,-4.72,-3.02,0,PZ,M,.02))
    o.append(box(-1.64,5.58,-3.0,-2.86,0,PZ+.015,K,.03)); return o
