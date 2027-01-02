"""Banc de son du style : bruitages d'atelier, chaîne de voix « tonique », équilibre et fin de bande. Importé par mix.py."""
import json,os,sys,numpy as np,soundfile as sf,soxr
H=os.path.dirname(os.path.abspath(__file__));LIB=os.environ.get('LIB') or os.path.abspath(H+'/../..');sys.path.insert(0,LIB)
OUT=os.environ.get('OUT') or H+'/out'
from core.audio import sampler as S, sfx as X
from core.audio.sfx import SR,add,bp,lp,hp
TL=json.load(open(H+'/timeline.json'));DUR=TL.get('dur',60);N=int(DUR*SR);S.seed(7);rng=np.random.default_rng(3)
ev=[];fx=np.zeros((N,2))
def E(t,i,p,d,v,pan=0):ev.append((t,i,p,d,v,pan))
A=lambda x,t,g=1,p=0:add(fx,np.asarray(x),t,g,p)
def tone(f0,f1,d,tau):t=np.arange(int(d*SR))/SR;f=np.linspace(f0,f1,len(t));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/tau)
def chain(t,p=0,g=.2):                                      # un objet qui descend sur ses chaînes et s'arrête
    for k in range(5):A(X.click(1.5+.2*(k%2),.8),t-.24+k*.045,g*.6,p)
    A(X.clack(.8),t+.02,g*1.6,p);A(X.thump(1,95),t+.02,g*1.2,p)
def motor(a,b,f,g,p=0):
    n=int((b-a)*SR);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),420)*(.5+.5*np.maximum(0,np.sin(2*np.pi*f*t)))**2;x/=np.abs(x).max();A(x*np.minimum(1,np.minimum(t/.25,(t[-1]-t)/.05)),a,g,p)
def eau(a,b,g,f0=350,f1=1900,p=0):                          # eau qui coule : bruit filtré + petites bulles
    n=int((b-a)*SR);t=np.arange(n)/SR;x=bp(rng.standard_normal(n),f0,f1)*(.7+.3*np.sin(2*np.pi*1.7*t+rng.random()*6));x/=np.abs(x).max();A(x*np.minimum(1,np.minimum(t/.15,(t[-1]-t)/.12)),a,g,p)
    for k in range(int((b-a)*7)):f=380+500*rng.random();A(tone(f,f*1.9,.07,.03),a+rng.random()*(b-a-.1),g*.55*rng.random(),(rng.random()-.5)*.8)
def plouf(t,g=.2,p=0):
    n=int(.35*SR);u=np.arange(n)/SR;x=bp(rng.standard_normal(n),300,2600)*np.exp(-u/.09);A(x/np.abs(x).max(),t,g,p);A(tone(300,640,.12,.05),t+.05,g*.8,p)
def nuit(cles):                                             # grillons et air de nuit
    n=N;t=np.arange(n)/SR;am=lp(rng.standard_normal(n),700);am/=np.abs(am).max();cr=bp(rng.standard_normal(n),4200,4900);cr/=np.abs(cr).max();cr*=(np.sin(2*np.pi*17*t)>0)*(np.sin(2*np.pi*.9*t)>.2);e=np.interp(t,*zip(*cles));fx[:]+=((cr*.035+am*.02)*e)[:,None]+(am*.022)[:,None]
def finir(silences=(),arret=None,mots=()):                  # mots : fenêtres où un mot clé doit passer seul (musique et bruitages à 35 %)
    mus=np.asarray(S.render(ev,dur=DUR,master=False))[:N];mus=np.pad(mus,((0,N-len(mus)),(0,0)))
    for a,b in silences:i,j=int(a*SR),int(b*SR);r=int(.05*SR);g=np.ones(N);g[i:j]=0;g[i-r:i]=np.linspace(1,0,r);mus*=g[:,None]
    mus=S.room(mus,size=.25,mix=.1);vo=np.zeros(N)
    for v in TL['voice']:                                   # voix : filtrée, éclaircie, compressée, calée en RMS
        x,sr=sf.read(f"{OUT}/voice/{v['id']}.wav");x=soxr.resample(x,sr,SR);x=hp(x,75);x=x-.25*bp(x,180,380)+.45*bp(x,2200,5000)+.2*hp(x,6000);x=x/np.abs(x).max()*.9;x=X.compress(x,.16,3.6);a=np.abs(x)>.03;x*=.125/np.sqrt((x[a]**2).mean());i=int(v['t']*SR);vo[i:i+len(x)]+=x
    k=int(.12*SR);env=np.convolve(np.abs(vo),np.ones(k)/k,'same');act=env>.01;pl=np.clip(env/.03,0,1)
    mus*=.088/np.sqrt((mus[~act]**2).mean());mid=np.stack([bp(mus[:,c],350,3600) for c in(0,1)],1);mus=(mus-mid*(.6*pl)[:,None])*(1-.6*pl)[:,None]
    cle=np.ones(N)
    for a,b in mots:cle[int(a*SR):int(b*SR)]=.35
    r=int(.06*SR);cle=np.convolve(np.pad(cle,r,'edge'),np.ones(r)/r,'same')[r:-r][:,None];mus*=cle
    out=mus+fx*cle*(1-.72*pl)[:,None]+vo[:,None];f=int(.35*SR);out[-f:]*=np.linspace(1,0,f)[:,None]
    db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1);print('voix / musique / bruitages sous la voix (dB) :',db(vo[act]),db(mus[act].mean(1)),db(fx[act].mean(1)),'| arrêt :',db(out[int(arret[0]*SR):int(arret[1]*SR)]) if arret else '-')
    os.makedirs(OUT,exist_ok=True);sf.write(OUT+'/mix.wav',np.stack([X.limit(out[:,c],.92) for c in(0,1)],1),SR)
