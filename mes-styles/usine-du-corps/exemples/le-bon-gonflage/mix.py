"""Le bon gonflage : musique originale, bikutsi à 144 (quatre temps ternaires par mesure), guitare en sourdine, basse, claps, et bruitages -> out/mix.wav
Un cœur bat à 72 sous tout le film : la musique en est le double, et elle s'arrête quand il s'arrête. Tout se cale sur timeline.json."""
from son import *
import re,unicodedata as U
Vt={v['id']:v['t'] for v in TL['voice']};Vf={v['id']:v['t']+v['dur'] for v in TL['voice']};W=TL['words']
nu=lambda w:U.normalize('NFD',w.lower().replace('œ','oe')).encode('ascii','ignore').decode()
mot=lambda i,r:next(w[1] for w in W[i] if re.search(r,nu(w[0])))
m1=mot('v02','mesur')-.2;m2=m1+.42;art=mot('v02','arter')+.1;sang=max(Vf['v02']+.1,Vt['v03']-.55);cent=mot('v03','cent|100');tens=mot('v04','cette')-.1;monte=Vf['v04']+.05;rien=mot('v05','rien')-.05;rel=Vf['v05']+.05
gros=Vt['v06']-.35;c1=mot('v06','coeur')-.05;c2=mot('v06','relach')-.2;haut=Vt['v07']+.45;coup=mot('v07','quator|14')+.46;rs=Vt['v08']-.4;pl=mot('v08','mais')+.2;div=Vt['v09']-.5;org=[mot('v09',r)-.08 for r in('cerv','coeur','yeux','rein')];tout=mot('v09','tout')
rup=Vt['v10']-.45;bou=mot('v10','bouch');ecl=mot('v10','eclat')+.28;tete=Vt['v11']-.95;noir=Vt['v11']-.75;route=Vt['v12']-.35;touche=mot('v12','trois|^3');sait=mot('v13','plupart');desc=Vt['v14']-.4;g3=[mot('v14',r)-.1 for r in('sel','marche','suivi')];ctrl=g3[2]+.28;hop=Vt['v15']-.4;bras=Vt['v15']+.1;exam=mot('v15','tension')-.25
H0=60/72;s=H0/6;T0=.10;BAR=12*s                          # la grille est celle du cœur dessiné
CH={'G':['G1','D2','B3','D4','G4','B4'],'C':['C2','G2','C4','E4','G4','C5'],'D':['D2','A2','A3','D4','F#4','A4'],'Em':['E2','B2','B3','E4','G4','B4'],'Gm':['G1','D2','A#3','D4','G4','A#4'],'Eb':['D#2','A#2','A#3','D#4','G4','A#4']}
def coeur(a,b,g=.26):
    k=int(np.ceil((a-T0)/H0-1e-6))
    while T0+k*H0<b-1e-6:t=T0+k*H0;A(X.thump(1,62),t-.02,g);A(X.thump(.8,84),t+.27,g*.55);k+=1
def groove(a,b,prog,lev=1,parts=''):
    bar=int(np.floor((a-T0)/BAR));t=T0+bar*BAR
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]]
        for k in range(12):
            x=t+k*s
            if x<a-1e-6 or x>=b-1e-6:continue
            if 'b' in parts and k in(0,4,6,9,11):E(x,'jazz_bass',c[{0:0,4:1,6:0,9:1,11:0}[k]],.24,(.85 if k in(0,6) else .62)*lev)
            if 'g' in parts and k in(0,2,3,5,6,8,9,11):E(x,'electric_guitar',c[{0:3,2:5,3:4,5:3,6:2,8:4,9:5,11:4}[k]],.13,(.6 if k in(0,3,6,9) else .44)*lev,.32)
            if 'p' in parts and k%2==0:E(x,'cowbell',None,None,(.17 if k in(0,6) else .1)*lev,-.35)     # six temps contre quatre
            if 's' in parts:E(x,'shaker','down' if k%3==0 else 'up',None,(.24 if k%3==0 else .12)*lev,.42)
            if 'k' in parts and k in(0,3,6,9):E(x,'bass_drum',None,None,(.52 if k in(0,6) else .36)*lev)
            if 'c' in parts and k in(3,9):E(x,'claps',None,None,.3*lev,-.2);
            if 't' in parts and k in(5,8,10,11):E(x,'conga',{5:'muted',8:'quinto',10:'conga',11:'quinto'}[k],None,.3*lev,.15)
        t+=BAR;bar+=1
TH=[(0,'D5'),(2,'G5'),(3,'B5'),(5,'A5'),(6,'G5'),(8,'E5'),(9,'D5')];RP=[(0,'E5'),(2,'G5'),(3,'A5'),(6,'G5'),(8,'F#5'),(9,'D5'),(11,'G5')]
def grille(t,n=6):return T0+np.ceil((t-T0)/(n*s)-1e-6)*n*s
def tune(t,v=.4,inst='trumpet_mute',tr=TH,d=.2):
    t=grille(t)
    for k,p in tr:E(t+k*s,inst,p,d,v,-.12)
P=['G','C','G','D'];M=['Gm','Eb']
# le gonfleur : guitare seule, puis la mesure tombe
groove(.05,m1-.06,P,.9,'gs');tune(Vf['v01']-1.0,.3,'electric_guitar',RP,.16);groove(m2+.35,sang-.05,P,.95,'gbs')
# le cœur entre : il devient la batterie
coeur(sang,rien,.3);groove(sang+.05,cent-.1,P,.95,'bk');groove(cent-.1,Vt['v04']+.35,P,1,'bkgs');groove(Vt['v04']+.35,rien-.03,P,1,'bkgsct');tune(tens+.25,.4)
coeur(rel,ecl-.02,.24);groove(rel+.05,haut,P,1,'bkgscp');tune(gros+.15,.38,'trumpet_mute',RP)
groove(haut,Vt['v08']-.45,M,.95,'bkgsp')
for p in('G2','A#2','D3'):E(coup,'trombone_stac',p,.3,.5,-.2)
# la voisine chantonne ; dessous, l'artère durcit
groove(Vt['v08']-.45,pl,P,.75,'gs');tune(rs+.1,.34,'flute_stac',TH,.16)
E(pl,'contrabass','G1',div-pl+.2,.5);E(pl+.2,'contrabass','D2',div-pl,.36)
groove(div,rup,M,.9,'bp')
for i,(o,p) in enumerate(zip(org,('G2','F#2','F2','E2'))):E(o,'timpani',p,.7,.55,-.3+.2*i);E(o,'trombone_stac',p,.3,.5,.1)
E(tout,'gran_cassa',None,None,.5)
# ça se bouche, ça éclate, plus rien
k=0;t=grille(rup,3)
while t<ecl-.05:E(t,'jazz_bass',['G1','G1','G#1','A1','A#1','B1','C2','C#2','D2','D#2','E2'][min(k,10)],.2,.5+.03*k);k+=1;t+=3*s
E(avc:=mot('v11','avc|^a$|^c')+.05,'contrabass','G1',1.9,.44);E(avc,'gran_cassa',None,None,.42)
# trois motos
groove(route,desc,['Em','C'],.85,'bks');E(touche,'trombone_stac','E3',.3,.45);E(sait+.1,'vibraphone','D#5',1.1,.36);E(sait+.1,'vibraphone','A4',1.1,.3)
# l'aiguille redescend : un musicien revient à chaque geste
coeur(g3[0]+.3,57.9,.2);B=[g3[0]+.3,*g3[1:],ctrl,hop]  # « Moins de sel » passe à nu : couvert, il s'entendait « point de sel »
B.insert(1,B[0]+.3)
for i,pt in enumerate(('b','bs','bsg','bsgk','bsgkc')):groove(B[i],B[i+1],P,.95,pt)
for i,g in enumerate(g3):E(g+.05,'electric_guitar',('G4','B4','D5')[i],.4,.55,.2)
fin=grille(58.1);groove(hop,fin-.02,P,1,'bkgscpt');tune(hop+.7,.36);tune(Vf['v15']+.05,.42,'trumpet_mute',RP)
for i,p in enumerate(('G1','D2')):E(fin,'jazz_bass',p,1.3,.8)
for p in('G4','B4','D5','G5'):E(fin,'electric_guitar',p,1.4,.5,.2)
E(fin,'bass_drum',None,None,.55);E(fin,'claps',None,None,.4);E(fin,'trumpet_mute','G5',.3,.45)
# --- bruitages
def souffle(a,d,g,p=0):n=int(d*SR);u=np.arange(n)/SR;x=hp(rng.standard_normal(n),1800)*np.interp(u,[0,.03,d*.8,d],[0,1,.6,0]);A(x/np.abs(x).max(),a,g,p)
motor(.05,m1-.1,46,.05,.4);motor(m2+.3,art+.2,46,.045,.4);A(X.whoosh(.5),.1,.14)
for k in range(3):A(X.thump(1,95),.62+k*.11,.13-.03*k)
for i,m in enumerate((m1,m2)):A(X.whoosh(.2),m-.05,.16,-.4+.8*i);A(X.clack(.9),m+.15,.28,-.4+.8*i);souffle(m+.18,.22,.07,-.4+.8*i)
for k in range(9):A(X.click(1.2+.05*k,.7),m2+.24+k*.03,.12,.4)
A(X.crash(.1),m2+.52,.05,.4);A(X.whoosh(.55),art-.3,.24);A(X.whoosh(.9),sang-.45,.34)
for k in range(int((rien-sang-.3)/H0)):q=grille(sang+.3)+k*H0;souffle(q-.03,.2,.05,-.45)
for k in range(8):A(X.click(1+.04*k,.7),cent-.45+k*.05,.1)
A(X.thump(1,80),cent-.02,.24);A(X.pop(),tens+.08,.16,-.3);A(X.whoosh(.9),monte+.05,.3)
A(X.creak(),rien+.02,.08);A(tone(520,90,.7,.35),rien,.16)
for k in range(12):A(X.click(1.6-.05*k,.7),rien+.03*k,.1,-.4+.07*k);A(X.click(1.2+.05*k,.8),rel+.2+.028*k,.11,-.4+.07*k)
A(X.whoosh(.6),gros-.25,.3);A(X.thump(1,76),gros+.18,.26)
for a,p in((c1,-.4),(c2,.4)):A(X.clack(.9),a,.24,p);A(X.thump(1,90),a+.01,.16,p)
A(X.clack(.7),coup,.24);A(X.crash(.12),coup,.06)
for k in range(5):A(X.click(1.5,.8),coup+.06+k*.06,.09)
A(X.whoosh(.6),Vt['v08']-.68,.3);chain(rs+.05,0,.18);A(X.whoosh(.7),pl-.05,.22)
for k in range(9):A(X.creak(),pl+.35+k*(div-pl-.4)/9,.05+.005*k,-.2+.05*k)
A(X.whoosh(.6),div-.05,.3)
for i,o in enumerate(org):A(X.crash(.2),o,.1,[-.35,.35,-.35,.35][i]);A(X.clack(.6),o+.01,.28,[-.35,.35,-.35,.35][i])
A(X.crash(.4),tout,.12);A(X.thump(1,58),tout,.3);A(X.whoosh(.6),rup-.24,.3)
A(X.thump(1,66),bou-.02,.36);A(tone(240,70,.3,.14),bou-.08,.16)
n=int((ecl-bou-.35)*SR);u=np.linspace(0,1,max(n,1));A(np.sin(2*np.pi*np.cumsum(260+520*u**2)/SR)*u**2*.5,bou+.35,.09)
A(X.crash(.9),ecl,.34);A(X.thump(1,48),ecl,.6);A(X.pop(),ecl,.4);souffle(ecl+.02,.42,.24)
for k in range(8):A(X.click(1.5-.08*k,.8),noir+.05*k,.15,-.4+.04*k)
A(X.thump(1,60),avc,.3)
def pet(a,b,f,g,p):                                      # moto-taxi : échappement deux temps
    n=int((b-a)*SR);u=np.arange(n)/SR;f1=f*(1+.05*np.sin(2*np.pi*.7*u));ph=np.cumsum(f1)/SR;x=np.exp(-(ph%1)*7)*np.sin(2*np.pi*ph*3)+.25*bp(rng.standard_normal(n),300,1500)*np.exp(-(ph%1)*5);x*=np.interp(u,[0,.5,(b-a)-.4,b-a],[0,1,.8,0]);A(x/np.abs(x).max(),a,g,p)
for f,p in((38,-.4),(44,.1),(51,.45)):pet(route-.1,desc+.1,f,.045,p)
A(X.whoosh(.8),route-.25,.34)
for k in range(2):A(tone(610,605,.13,.2)+.6*tone(770,765,.13,.2),route+.55+k*.2,.05,.3)
A(X.clack(.9),touche,.22,.2);A(X.pop(),sait,.2,-.3);A(X.whoosh(.6),desc-.24,.3)
for i,g in enumerate(g3):(i and A(X.whoosh(.2),g-.12,.14));A(X.thump(1,88),g+(.03 if i else .42),.24 if i else .14,-.4+.4*i);[A(X.click(1.3-.06*k,.7),g+(.12 if i else .5)+k*.045,.11) for k in range(6)]
for k in range(14):A(X.click(2.2,.35),g3[0]+.2+k*.04,.05,-.4)
for k in range(5):A(X.step(),g3[1]+.15+k*.42,.12,.05)
A(X.clack(1.1),ctrl+.03,.22);A(X.whoosh(.6),hop-.24,.3)
for k in range(5):q=bras+np.pi/28+k*2*np.pi/14;souffle(q,.16,.1,.35) if q<bras+1.36 else None
for k in range(7):souffle(bras+1.75+k*.22,.08,.045,.25);A(X.click(1.4,.6),bras+1.75+k*.22,.07,.25)
A(tone(880,1320,.18,.08),bras+3.02,.13)
for i in range(4):A(tone(800+90*i,1200+90*i,.14,.06),exam+i*.22,.1,-.45+.3*i);A(X.clack(1),exam+i*.22,.12,-.45+.3*i)
nuit([(0,.0),(ecl+.3,.0),(ecl+.6,.35),(route,.3),(route+.4,0),(desc,0),(hop,.7),(59.3,.9),(60,0)])
def cle(i,*ms):return [(w[1]-.12,w[1]+.62) for w in W[i] if any(m in nu(w[0]) for m in ms)]
finir(silences=((m1-.08,m2+.3),(rien-.03,rel),(ecl+.1,avc-.05),(Vf['v11']+.2,route-.05)),arret=(ecl+.62,noir-.06),mots=[(Vt[i]-.12,Vt[i]+.3) for i in Vt]+[(Vt['v14']-.15,Vt['v14']+.62)]+[(Vt[i]-.3,Vt[i]+.4) for i in('v04','v07')]+cle('v01','pneu','oeil')+cle('v02','mesurer','arteres')+cle('v04','tension')+cle('v05','cerveau')+cle('v07','quatorze','neuf')+cle('v08','arteres','durcissent')+cle('v09','cerveau','coeur','yeux','reins')+cle('v10','bouche','eclate')+cle('v11','avc','attaque')+cle('v12','trois')+cle('v14','sel','marche','suivi')+cle('v15','tension'))
