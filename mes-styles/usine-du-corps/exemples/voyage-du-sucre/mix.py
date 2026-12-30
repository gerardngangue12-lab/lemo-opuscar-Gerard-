"""Musique originale (balancement ternaire 12/8, 120 à la noire pointée, d'inspiration bikutsi), bruitages de synthèse et voix -> out/mix.wav"""
import json,os,sys,numpy as np,soundfile as sf,soxr
H=os.path.dirname(os.path.abspath(__file__));LIB=os.environ.get('LIB') or os.path.abspath(H+'/../..');sys.path.insert(0,LIB);OUT=os.environ.get('OUT') or H+'/out'
from core.audio import sampler as S, sfx as X
from core.audio.sfx import SR,add,bp,lp,hp
TL=json.load(open(H+'/timeline.json'));DUR=60;N=DUR*SR;S.seed(7);T3=.5/3
ev=[]
def E(t,i,p,d,v,pan=0):ev.append((t,i,p,d,v,pan))
CH={'F':['F2','C3','F4','A4','C5','F5'],'Bb':['Bb1','F2','F4','Bb4','D5','F5'],'C':['C2','G2','E4','G4','C5','E5'],'Dm':['D2','A2','F4','A4','D5','F5']}
PAT=[2,None,4,3,None,5,2,4,None,3,5,None]                 # ostinato de lamellophone, 12 croches par mesure
PAT2=[None,3,None,None,4,None,None,3,None,4,None,2]
def groove(a,b,prog,lev=1,parts=''):
    bar=0;t=a
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]]
        for k in range(12):
            x=t+k*T3
            if x>=b-1e-6:break
            ac=.1 if k%3==0 else 0
            if 'm' in parts and PAT[k] is not None:E(x,'mbira',c[PAT[k]],.5,(.55+ac)*lev,-.25)
            if 'M' in parts and PAT2[k] is not None:E(x,'marimba',c[PAT2[k]],.4,(.5+ac)*lev,.28)
            if 'b' in parts and k in(0,5,6,9):E(x,'contrabass_pizz',c[0 if k in(0,6) else 1],.45,(.78 if k==0 else .62)*lev,0)
            if 's' in parts:E(x,'shaker',['down','up','up'][k%3],None,(.3 if k%3==0 else .17)*lev,.4)
            if 'l' in parts and k in(0,4,7,10):E(x,'log_drum','lo' if k in(0,7) else 'hi',None,.42*lev,-.4)
            if 'c' in parts and k in(2,3,8,9,11):E(x,'conga',['conga','quinto','muted','conga','quinto'][[2,3,8,9,11].index(k)],None,.38*lev,.2)
            if 'k' in parts and k in(0,6):E(x,'bass_drum',None,None,.5*lev,0)
        t+=2;bar+=1
def tune(t,deg,v=.45,inst='clarinet_stac',pan=.15):
    for dt,p in deg:E(t+dt*T3,inst,p,.3,v,pan)
# 0-6 : la statistique, contrebasse seule, un coup de bois par pancarte
for t,p in[(0,'F2'),(1,'C3'),(2,'F2'),(3,'C3'),(4,'D2'),(5,'C2')]:E(t,'contrabass_pizz',p,.8,.72)
for t in(1.5,2,2.5):E(t,'log_drum','lo',None,.6,-.2)
E(3,'glockenspiel','C7',1.2,.45,.2);E(3+T3,'glockenspiel','F7',1.4,.4,.2)
for k in range(6):E(5+k*T3,'mbira',['C5','D5','F5','A5','C6','D6'][k],.4,.4+.05*k,-.2)
P=['F','Bb','C','F']
groove(6,10,P,1,'mbs');groove(10,16,P,1,'mbsl');groove(16,20,P,1,'mbslM');groove(20,24,['Dm','C'],1,'mbslM');groove(24,30,P,1,'mbslMck');groove(30,34,['Bb','F'],.8,'mbsM');groove(34,37,['C','F'],1.08,'mbslMck')
tune(8,[(0,'F5'),(2,'A5'),(3,'C6'),(5,'A5'),(6,'G5')]);tune(14,[(0,'C5'),(2,'F5'),(3,'A5'),(5,'G5'),(6,'F5')])
tune(18.5,[(0,'A5'),(2,'C6'),(3,'D6'),(5,'C6'),(6,'A5')]);tune(29,[(0,'F5'),(1,'A5'),(2,'C6'),(3,'F6')],.55)
tune(35,[(0,'F5'),(2,'A5'),(3,'C6'),(5,'A5'),(6,'C6'),(8,'D6'),(9,'F6')],.52)
for k,p in enumerate(['F6','A6','C7','D7','F7']):E(35.5+k*.25,'glockenspiel',p,1,.5,.1)
E(28.7,'glockenspiel','F7',1.5,.5);E(17.5,'glockenspiel','C7',1.2,.42)
# 37-38 : arrêt net · 38-50 : la panne, l'ostinato s'enraye
bars=[('D2','F4','A4'),('D2','F4','A4'),('Bb1','D4','F4'),('A1','C#4','E4'),('D2','F4','A4'),('Bb1','D4','F4')]
for i,(b,x,y) in enumerate(bars):
    t=38+2*i;E(t,'contrabass_pizz',b,.9,.6);E(t+1.0,'contrabass_pizz',b,.6,.42)
    for k in([0,2,5,8] if i%2 else [0,2,3]):E(t+k*T3,'marimba',(x,y)[k%2],.3,.34,-.2)
E(44.98,'gran_cassa',None,None,.6);E(44.98,'contrabass','D2',2.2,.45)
for w,p in((48.35,'A4'),(48.9,'G4'),(49.45,'F4'),(49.85,'D4')):E(w,'vibraphone',p,1.6,.5,.1)
# 52-60 : la réponse
for k,p in enumerate(['C5','F5','A5']):E(52.95+k*T3,'glockenspiel',p.replace('5','6'),1,.42,.1)
groove(53,55,['Bb'],.55,'mb');groove(55,59,['F','C'],.95,'mbslMck')
for p in('F2','C3'):E(59,'contrabass_pizz',p,1,.8)
for p in('F4','A4','C5','F5'):E(59,'marimba',p,1,.55,.2);E(59,'mbira',p,1,.5,-.2)
E(59,'glockenspiel','F7',1,.5);E(59,'bass_drum',None,None,.6)
mus=S.render(ev,dur=DUR,master=False);mus=np.asarray(mus)[:N];mus=np.pad(mus,((0,N-len(mus)),(0,0)))
for a,b in((37.0,37.95),(50.35,51.0)):                      # deux vrais silences musicaux
    i,j=int(a*SR),int(b*SR);r=int(.05*SR);g=np.ones(N);g[i:j]=0;g[i-r:i]=np.linspace(1,0,r);mus*=g[:,None]
mus=S.room(mus,size=.25,mix=.1)
# --- bruitages
fx=np.zeros((N,2));A=lambda x,t,g=1,p=0:add(fx,np.asarray(x),t,g,p)
rng=np.random.default_rng(3)
def tone(f0,f1,d,tau):t=np.arange(int(d*SR))/SR;f=np.linspace(f0,f1,len(t));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/tau)
def chain(t,p=0,g=.2):
    for k in range(5):A(X.click(1.5+.2*(k%2),.8),t-.24+k*.045,g*.6,p)
    A(X.clack(.8),t+.02,g*1.6,p);A(X.thump(1,95),t+.02,g*1.2,p)
def motor(a,b,f,g,p=0):
    n=int((b-a)*SR);t=np.arange(n)/SR;x=lp(rng.standard_normal(n),420)*(.5+.5*np.maximum(0,np.sin(2*np.pi*f*t)))**2;x/=np.abs(x).max();e=np.minimum(1,np.minimum(t/.25,(t[-1]-t)/.05));A(x*e,a,g,p)
def metal(d):n=int(d*SR);t=np.arange(n)/SR;x=bp(rng.standard_normal(n),900,5200)*(np.sin(2*np.pi*26*t)>0)*np.minimum(1,(d-t)/.08);return x/np.abs(x).max()
chain(.4)
for t,p in((1.5,-.3),(2,.3),(2.5,-.3),(3,.3)):chain(t,p,.22)
A(X.whoosh(.9),5.1,.32);chain(6.75,-.1,.26);motor(6.3,16,3,.055);
for t in(10.75,11.35,12.0,13.5):A(X.thump(1,120),t+.1,.22);A(X.creak(),t+.18,.12);A(X.clack(.7),t+.2,.2)
for k in range(9):A(X.pop(),12.1+k*.55,.11,.3)
chain(13.62,.2,.2);A(X.whoosh(.8),15.3,.18);A(X.whoosh(1.1),16.1,.34);A(X.ignite(),17.2,.2);motor(17.3,20.2,8,.06)
A(X.whoosh(.8),20.1,.24)
for k in range(8):A(X.click(1+k*.07,.6),21.0+k*.15,.1,.2)
for k in(22.5,23.1,23.7):A(X.clack(.6),k,.3);A(tone(2100,2500,.5,.16),k+.1,.09);A(tone(3150,3400,.4,.12),k+.12,.05)
chain(23.0,0,.18);A(X.whoosh(.9),24.0,.3);A(X.whoosh(.6),25.0,.2)
A(X.click(.8),26.3,.2);A(X.clack(1.1),26.62,.2);A(tone(1700,2300,.4,.12),26.66,.05);A(metal(.45),26.95,.07);A(X.thump(1,80),27.35,.3)
for k in range(9):A(X.pop(),27.4+k*.42,.12,-.1)
A(X.ignite(),28.1,.3);motor(28.2,37,6,.1);A(X.ding(),28.72,.18);chain(28.85,.2,.14);A(X.whoosh(.8),30.7,.24)
for k in range(12):A(X.clack(1+.05*(k%3),.7),31.3+k*.15,.09,-.2)
for k in range(8):A(X.click(1.2,.7),33.0+k*.17,.13);A(X.pop(),33.6+k*.16,.1,-.2)
A(X.whoosh(1.1),34.9,.28)
# l'arrêt : un claquement, puis plus rien
A(X.crash(.8),36.99,.16);A(X.thump(1,55),37,.7);A(metal(.24),37.02,.16)
A(X.whoosh(.8),37.55,.16);A(X.click(.7),40.42,.36)
for k in range(5):A(metal(.07),40.85+k*.15,.09)
A(X.creak(),41.0,.28)
for k in range(75):A(X.clack(.9+.3*rng.random(),.6),38.98+k*.092,.05+.0007*k,(k%3-1)*.2)
chain(44.3,0,.3);A(X.whoosh(.7),46.3,.18)
for k in range(5):A(X.click(1.0 if k%2 else 1.3,.6),46.5+k*.5,.13,.3)
for k in(46.9,48.0,49.2):                                    # ronflement discret du veilleur
    n=int(.8*SR);t=np.arange(n)/SR;A(bp(rng.standard_normal(n),140,520)*(.5+.5*np.sin(2*np.pi*24*t))*np.sin(np.pi*t/.8)**2*.6,k,.11,.35)
for w in(48.35,48.9,49.45,49.85):A(tone(420,130,.45,.16),w,.17);A(X.click(.6),w,.25)
A(X.whoosh(1.0),50.45,.36);A(tone(700,1500,.13,.05),LAND:=52.05,.42);A(tone(1200,2100,.1,.04),LAND+.05,.2)
for k in range(5):A(tone(880,880,.07,.05),52.36+k*.11,.1)
for d,f in((0,1320),(.13,1760)):A(tone(f,f,.3,.12),52.95+d,.16)
A(X.whoosh(.7),54.75,.26);chain(55.45,0,.26)
for w in(55.5,55.75,56.0):A(X.whoosh(.2),w,.13);A(X.clack(1),w+.16,.3)
# ambiance : nuit au début et à la fin
n=N;am=lp(rng.standard_normal(n),700);am/=np.abs(am).max();cr=bp(rng.standard_normal(n),4200,4900);cr/=np.abs(cr).max();t=np.arange(n)/SR;cr*=(np.sin(2*np.pi*17*t)>0)*(np.sin(2*np.pi*.9*t)>.2)
e=np.interp(t,[0,.2,5,6,54.8,55.4,59.4,60],[0,1,1,.0,.0,1,1,0]);fx+=((cr*.035+am*.02)*e)[:,None];fx+=(am*.022)[:,None]
# --- voix : filtrée, éclaircie, compressée (plus tonique), calée en RMS
vo=np.zeros(N)
for v in TL['voice']:
    x,sr=sf.read(f"{OUT}/voice/{v['id']}.wav");x=soxr.resample(x,sr,SR);x=hp(x,95);x=x+.45*bp(x,2600,5200)+.25*hp(x,6500);x=x/np.abs(x).max()*.9;x=X.compress(x,.16,3.6)
    a=np.abs(x)>.03;x*=.125/np.sqrt((x[a]**2).mean());i=int(v['t']*SR);vo[i:i+len(x)]+=x
env=np.abs(vo);k=int(.12*SR);env=np.convolve(env,np.ones(k)/k,'same');duck=1-.5*np.clip(env/.035,0,1)
act=env>.01;rm=np.sqrt((mus[~act]**2).mean());mus*=.088/rm
mid=bp(mus.T,350,3600).T if False else np.stack([bp(mus[:,c],350,3600) for c in(0,1)],1);mus=mus-mid*(.35*np.clip(env/.035,0,1))[:,None];mus*=duck[:,None]
out=mus+fx*1.0*(1-.5*np.clip(env/.035,0,1))[:,None]+vo[:,None]
f=int(.35*SR);out[-f:]*=np.linspace(1,0,f)[:,None]
db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
print('voix / musique / bruitages sous la voix (dB) :',round(db(vo[act]),1),round(db(mus[act].mean(1)),1),round(db(fx[act].mean(1)),1),'| arrêt 37,3-37,65 :',round(db(out[int(37.3*SR):int(37.55*SR)]),1))
out=np.stack([X.limit(out[:,c]*1.0,.92) for c in(0,1)],1);sf.write(OUT+'/mix.wav',out,SR)
open(OUT+'/credits_music.txt','w').write('\n'.join(map(str,S.credits(sorted({e[1] for e in ev})))) if not isinstance(S.credits(['marimba']),str) else S.credits(sorted({e[1] for e in ev})))
