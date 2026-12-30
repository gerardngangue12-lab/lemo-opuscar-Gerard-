"""Le secret de l'estomac : musique originale, makossa à 116, basse électrique, charleston, saxophone, guitare nylon, et bruitages -> out/mix.wav
Les dents sont des claves ; au trou, il ne reste que la basse ; quand l'acide touche la chair, plus rien. Tout se cale sur timeline.json."""
from son import *
import re,unicodedata as U
Vt={v['id']:v['t'] for v in TL['voice']};Vf={v['id']:v['t']+v['dur'] for v in TL['voice']};W=TL['words']
nu=lambda w:U.normalize('NFD',w.lower().replace('œ','oe')).encode('ascii','ignore').decode()
mot=lambda i,r:next(w[1] for w in W[i] if re.search(r,nu(w[0])))
dig=mot('v01','dig')-.1;quest=Vt['v02']-.15;lui=mot('v02','meme')-.25;croq=Vf['v02']+.1;bou=min(croq+.45,Vt['v03']-.15);bro=mot('v03','dent')-.1;sal=mot('v03','saliv')-.05
oes=Vt['v04']-.35;vag=mot('v04','muscl');chu=Vf['v04']+.15;bain=mot('v05','bain')-.1;push=Vt['v06']+.1;muc=mot('v06','mucus')-.1;sec=mot('v06','secret')+.2
inte=Vt['v07']-.4;bile=mot('v07','bile');panc=mot('v07','pancr');fin_=mot('v07','fin')-.1;pag=Vt['v08']-.38;dep=mot('v08','depl')-.15;m2=mot('v08','trente|30')-.05
rec=Vt['v09']-.4;col=Vt['v09']+.95;ret=Vt['v10']-.5;trou=mot('v10','trou')-.1;bac=mot('v11','bact')-.15;anti=mot('v11','anti')-.1;creux=Vf['v11']+.35;att=mot('v12','attaq')-.1;ulc=mot('v12','ulc')-.15
car=Vt['v13']-.4;pers=mot('v13','plus');nua=Vf['v13']+.1;sig=Vt['v14']-.4;sel=mot('v14','selle')-.1;nat=mot('v14','attend')-.3;hop=Vt['v15']-.4;soin=Vt['v15']+.1;exam=mot('v15','consult')-.1
Q=60/116;s=Q/4;BAR=16*s
CH={'A':['A1','E2','C#4','E4','A4'],'D':['D2','A2','D4','F#4','A4'],'E':['E2','B2','B3','E4','G#4'],'F#m':['F#1','C#2','C#4','F#4','A4'],'Am':['A1','E2','C4','E4','A4'],'F':['F1','C2','C4','F4','A4']}
def groove(a,b,prog,lev=1,parts='',o=None):
    o=a if o is None else o;bar=int((a-o)//BAR);t=o+bar*BAR
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]]
        for k in range(16):
            x=t+k*s+(.009 if k%2 else 0)
            if x>=b-1e-6 or x<a-1e-6:continue
            if 'b' in parts and k in(0,3,4,6,10,12,14,15):E(x,'electric_bass',c[{0:0,3:1,4:0,6:1,10:1,12:0,14:1,15:1}[k]],.17,(.86 if k in(0,12) else .6)*lev)
            if 'h' in parts and k%2==0:E(x,'hihat','closed' if k%4 else 'closed',None,(.2 if k%4==2 else .13)*lev,.4)
            if 'k' in parts and k in(0,4,8,12):E(x,'bass_drum',None,None,(.5 if k in(0,8) else .4)*lev)
            if 'c' in parts and k in(4,12):E(x,'claps',None,None,.26*lev,-.2)
            if 'g' in parts and k in(2,3,6,10,11,14):
                for i in(2,3,4):E(x+.004*i,'guitar_nylon',c[i],.11,(.36 if k in(3,11) else .46)*lev,.3)
            if 'v' in parts and k in(0,3,6,10,12):E(x,'claves',None,None,.26*lev,-.35)
            if 't' in parts and k in(7,10,13,15):E(x,'conga',{7:'muted',10:'quinto',13:'conga',15:'quinto'}[k],None,.3*lev,.15)
        t+=BAR;bar+=1
TH=[(0,'E4'),(2,'A4'),(4,'C#5'),(7,'B4'),(8,'A4'),(11,'F#4'),(14,'A4')];RP=[(0,'F#4'),(3,'A4'),(6,'B4'),(8,'C#5'),(10,'B4'),(12,'A4')]
def tune(t,v=.42,tr=TH,inst='tenor_sax_stac'):
    for k,p in tr:E(t+k*s,inst,p,.22,v,-.12)
P=['A','D','E','D'];M=['Am','F']
# le grill : guitare et charleston ; la question laisse un trou, puis la basse
groove(.05,quest-.12,P,.92,'gh');o1=quest+.3;groove(o1,croq,P,.95,'bgh');tune(o1+.1,.3,RP)
# la bouche : les dents sont des claves
o2=bro-.02;groove(o2,oes-.1,P,.95,'bv');tune(sal+.1,.32,RP)
# la descente : un instrument de plus par poste
o3=oes+.12;groove(o3,chu,P,1,'bvh',o3);groove(chu,bain,P,1,'bvhk',o3);groove(bain,push,P,1,'bvhkg',o3);tune(oes+.3,.38)
for i,p in enumerate(('A3','C#4','E4','A4','C#5','E5')):E(sec-.3+i*.09,'vibraphone',p,1.4,.4,.2)
o4=sec+.35;groove(o4,inte,P,.85,'gh');tune(muc+.15,.38)
o5=inte+.1;groove(o5,pag,P,1,'bhkgct');tune(inte+.35,.36,RP)
o6=pag+.12;groove(o6,dep-.1,P,.95,'bhk')
for i,p in enumerate(('A3','B3','C#4','E4','F#4','A4','B4','C#5','E5','A5')):E(dep+.05+i*.1,'vibraphone',p,.7,.36+.02*i,-.3+.06*i)
groove(m2,rec,P,1,'bhkgct');tune(m2+.12,.42)
o7=rec+.1;groove(o7,ret,P,1,'bhkgcv');tune(rec+.35,.36,RP)
# on remonte ; la couche se troue : la basse seule, puis rien
t=ret+.3;k=0
while t<creux+.2:E(t,'electric_bass',['A1','A1','C2','A1','D#2','D2','C2','A1'][k%8],.24,.6 if t<anti+.5 else .42);t+=Q/2;k+=1
E(trou+.05,'tenor_sax_stac','D#4',.3,.4);E(bac+.1,'timpani','A2',.7,.42,-.3);E(anti+.32,'timpani','D#3',.7,.42,.3)
E(ulc+.05,'contrabass','A1',car-ulc-.3,.42);E(ulc+.05,'gran_cassa',None,None,.45);E(ulc+.05,'trombone_stac','A2',.35,.5)
# le car
o8=car+.25;groove(o8,sig,['F#m','D'],.9,'bhkt')
for j in range(4):E(pers+j*.17,'vibraphone',('A4','C5','D#5','F#5')[j],.7,.34)
for p in('A4','C#5','E5'):E(nua+.08,'vibraphone',p,1.2,.32)
t=sig+.2;k=0
while t<nat-.05:E(t,'electric_bass','A1' if k%2==0 else 'A#1',.24,.6);t+=Q/2;k+=1
E(sel+.05,'trombone_stac','A2',.3,.45);E(nat+.03,'trombone_stac','E3',.3,.55);E(nat+.03,'gran_cassa',None,None,.4)
# l'hôpital : tout le monde
o9=hop+.05;n=int((58.0-o9)/Q);F=o9+n*Q;groove(o9,F-.02,P,1,'bhkgcvt');tune(hop+.75,.36);tune(Vf['v15']+.06,.42,RP)
for p in('A1','E2'):E(F,'electric_bass',p,1.3,.8)
for p in('C#4','E4','A4','C#5'):E(F,'guitar_nylon',p,1.4,.5,.2)
E(F,'bass_drum',None,None,.55);E(F,'claps',None,None,.36);E(F,'tenor_sax_stac','A4',.3,.5);E(F,'vibraphone','A5',1.4,.36)
# --- bruitages
def gres(a,b,g,p=0):                                     # viande qui grésille
    n=int((b-a)*SR);u=np.arange(n)/SR;x=hp(rng.standard_normal(n),3000)*(.35+.65*(lp(rng.standard_normal(n),14)>0));x*=np.interp(u,[0,.1,(b-a)-.15,b-a],[.7,1,1,0]);A(x/np.abs(x).max(),a,g,p)
    for k in range(int((b-a)*9)):A(X.click(1.8+rng.random(),.6),a+rng.random()*(b-a),.05*rng.random()+.02,p)
def mousse(t,g=.15,p=0,k=1):                             # chair molle qui se serre
    d=.32;n=int(d*SR);u=np.arange(n)/SR;x=lp(rng.standard_normal(n),520*k)*np.sin(np.pi*u/d)**2+.6*np.sin(2*np.pi*np.cumsum(120*k-60*k*u/d)/SR)*np.sin(np.pi*u/d);A(x/np.abs(x).max(),t,g,p)
gres(.02,croq,.07,-.35);A(X.whoosh(.5),.1,.14);A(X.pop(),dig,.18,.1);A(X.whoosh(.35),quest-.15,.2);A(X.thump(1,82),quest+.28,.28)
A(tone(300,760,.32,.3),lui,.09,-.2);A(X.whoosh(.3),quest+.6,.12,.2);A(X.whoosh(.5),croq-.15,.3);A(X.crash(.12),bou+.02,.05);A(X.thump(1,56),bou,.34)
k=0
while bro+k*.52<oes-.15:A(X.clack(.8),bro+k*.52+.25,.3);A(X.thump(1,92),bro+k*.52+.25,.22);A(X.crash(.06),bro+k*.52+.28,.035);k+=1
eau(sal,oes-.05,.07,500,2300);[A(X.pop(),sal+.05+i*.13,.1,-.4+.12*i) for i in range(7)]
A(X.whoosh(.7),oes-.25,.34);[mousse(oes+.25+i*.36,.24,0,1-.05*i) for i in range(int((chu-oes-.2)/.36))]
plouf(chu+.18,.32);plouf(chu+.4,.2,.2);eau(chu+.1,push+.5,.09,180,1100)
for i in range(int((push-bain)/.44)):mousse(bain+.1+i*.44,.13,-.3+.6*(i%2),.8);A(X.pop(),bain+.2+i*.44,.07,.3-.6*(i%2))
A(X.whoosh(.9),push+.1,.3);chain(muc-.02,0,.2)
for i in range(int((inte-sec-.4)/.28)):mousse(sec+.4+i*.28,.07,[-.4,0,.4][i%3],1.6);A(tone(900+80*(i%5),1300+80*(i%5),.07,.03),sec+.52+i*.28,.05,-.4+.2*(i%5))
A(X.whoosh(.7),inte-.24,.32)
for a,p in((bile,-.3),(panc,.3)):A(X.clack(.8),a+.02,.24,p);eau(a+.05,pag,.05,600,2600,p);[A(X.click(1.5,.8),a+.12+i*.16,.12,p) for i in range(int((pag-a-.15)/.16))]
A(X.pop(),fin_+.05,.16);A(X.whoosh(.6),pag-.24,.3)
def etoffe(a,d,g):n=int(d*SR);u=np.arange(n)/SR;x=bp(rng.standard_normal(n),900,5200)*(.4+.6*np.abs(np.sin(2*np.pi*6.5*u)))*np.interp(u,[0,.1,d*.8,d],[.2,1,.8,0]);A(x/np.abs(x).max(),a,g)
etoffe(pag+.1,.4,.07);etoffe(dep,1.25,.17);A(X.whoosh(1.1),dep,.18);A(X.thump(1,64),m2+.02,.36);A(X.clack(.8),m2+.02,.2)
A(X.whoosh(.6),rec-.24,.28)
for i in range(int((ret-rec-.2)/.11)):A(tone(1000+70*(i%7),1500+70*(i%7),.06,.025),rec+.2+i*.11,.045,-.4+.13*(i%7))
A(X.thump(1,84),col-.02,.26);eau(col,ret,.05,700,2600,.2);A(X.whoosh(1.0),ret-.4,.42);A(tone(180,620,.7,.6),ret-.36,.09)
A(X.creak(),trou,.1);mousse(trou+.05,.24,0,.7);A(tone(420,150,.4,.2),trou+.05,.1)
for i in range(14):A(tone(210+30*np.sin(i),260,.05,.03),bac+.05+i*.055,.08,-.4)
A(X.whoosh(.35),anti-.05,.2,.3);plouf(anti+.32,.2,.3);gres(anti+.35,creux,.05,.3)
gres(creux,att,.035);A(X.crash(.35),att,.12);A(X.thump(1,52),att,.42);gres(att,ulc+.25,.14);A(X.thump(1,60),ulc+.03,.36)
def moteur(a,b,f,g,p=0):n=int((b-a)*SR);u=np.arange(n)/SR;ph=np.cumsum(f*(1+.03*np.sin(2*np.pi*.5*u)))/SR;x=np.exp(-(ph%1)*5)*np.sin(2*np.pi*ph*2)+.2*lp(rng.standard_normal(n),500);x*=np.interp(u,[0,.6,(b-a)-.4,b-a],[0,1,.8,0]);A(x/np.abs(x).max(),a,g,p)
moteur(car-.1,sig+.1,31,.09);A(X.whoosh(.8),car-.25,.32)
for k in range(2):A(tone(392,390,.2,.4)+.7*tone(494,492,.2,.4),car+.5+k*.27,.06,.3)
for j in range(4):A(X.pop(),pers+j*.17,.16,-.4+.25*j)
A(X.clack(.9),nua+.02,.18);A(X.whoosh(.6),sig-.24,.28)
for i in range(3):A(X.thump(1,70),sig+.3+i*.6,.2,-.35);A(X.creak(),sel-.28,.1,.35) if i==0 else None
A(X.clack(.7),sel+.03,.28,.35);A(X.thump(1,60),nat+.02,.34);A(X.whoosh(.6),hop-.24,.3)
for i in range(8):mousse(soin+.05+i*.21,.08,-.25+.5*(i%2),1.7);A(X.clack(1.4),soin+.1+i*.21,.06,-.25+.5*(i%2))
A(tone(880,1320,.18,.08),soin+1.92,.13)
for i in range(4):A(tone(800+90*i,1200+90*i,.14,.06),exam+i*.2,.1,-.45+.3*i);A(X.clack(1),exam+i*.2,.12,-.45+.3*i)
nuit([(0,.7),(croq,.5),(bou,0),(creux+.2,0),(creux+.6,.25),(car,.1),(car+.3,0),(hop,.7),(59.3,.9),(60,0)])
def cle(i,*ms):return [(w[1]-.12,w[1]+.62) for w in W[i] if any(m in nu(w[0]) for m in ms)]
finir(silences=((quest-.12,quest+.26),(creux+.12,ulc),(Vf['v12']+.25,car+.05)),arret=(creux+.4,Vt['v12']-.12),mots=[(Vt[i]-.12,Vt[i]+.3) for i in Vt]+cle('v01','estomac','viande')+cle('v02','lui')+cle('v03','dents','salive')+cle('v04','muscles')+cle('v05','acide')+cle('v06','mucus','secret')+cle('v07','bile','pancreas')+cle('v08','pagne','trente','carres')+cle('v09','energie','colon','eau')+cle('v10','couche','troue')+cle('v11','bacterie','anti')+cle('v12','chair','ulcere')+cle('v13','deux','bacterie')+cle('v14','selles','noires')+cle('v15','soigne','consultez'))
