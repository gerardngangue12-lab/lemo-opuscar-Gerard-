"""Les sept bidons : musique originale à quatre temps, 112 à la noire, marimba, balafon et percussions de bidons, et bruitages -> out/mix.wav
À chaque bidon perdu, un musicien s'arrête ; au dernier, silence. Tout se cale sur timeline.json."""
from son import *
import re,unicodedata as U
Vt={v['id']:v['t'] for v in TL['voice']};Vf={v['id']:v['t']+v['dur'] for v in TL['voice']};W=TL['words']
nu=lambda w:U.normalize('NFD',w.lower()).encode('ascii','ignore').decode()
mot=lambda i,r:next(w[1] for w in W[i] if re.search(r,nu(w[0])))
s7=mot('v01','sept|^7');b0=.18;bp_=(s7+.1-b0)/7;pan=s7-.25;bout=mot('v02','bouteille')-.16;tour=mot('v03','allons')-.05
mil=mot('v04','chacun')+.12;pousse=Vf['v04']+.75;atel=pousse+.55;eau0=Vt['v06'];uri=Vt['v07'];r8=Vt['v08']-.5
tens=mot('v08','tension');sucre=mot('v08','diab');cachet=mot('v09','douleur')-.1;fuite=Vt['v10']-.2;cour=Vt['v11']-.35
c5=mot('v11','cinq|^5');c3=mot('v11','trois|^3');un=mot('v12','seul');perd=[c5-.3,c5+.05,c3-.3,c3+.05,c3+(Vf['v11']-c3)*.62,un-.1];assis=un+.35;panne=assis+.75
dixD=Vt['v13']-.3;dix=mot('v13','dix|^10')-.15;hop=Vt['v14']-.3;urin=mot('v14','urine')-.15;sg=mot('v14','sang')-.15;exam=mot('v15','rein')-.2
Q=60/112;s=Q/4;BAR=16*s
CH={'F':['F1','C2','F4','A4','C5','F5'],'Bb':['A#1','F2','F4','A#4','D5','F5'],'C':['C2','G2','E4','G4','C5','E5'],'Dm':['D2','A2','F4','A4','D5','F5'],'Gm':['G1','D2','G4','A#4','D5','G5'],'Am':['A1','E2','E4','A4','C5','E5']}
THEME=[(0,'C5'),(3,'F5'),(4,'A5'),(6,'G5'),(8,'F5'),(11,'D5'),(12,'C5'),(14,'A4')];REP=[(0,'D5'),(3,'F5'),(4,'G5'),(6,'F5'),(8,'E5'),(10,'C5'),(12,'F5')]
def fut(t,f=150,g=.2,p=0):                              # bidon frappé : corps creux et claque de plastique
    n=int(.3*SR);u=np.arange(n)/SR;x=np.sin(2*np.pi*np.cumsum(f*(1+.35*np.exp(-u/.02)))/SR)*np.exp(-u/.085)+.4*np.sin(2*np.pi*f*2.32*u)*np.exp(-u/.045)+.35*bp(rng.standard_normal(n),700,2600)*np.exp(-u/.014);A(x/np.abs(x).max(),t,g,p)
def groove(a,b,prog,lev=1,parts='',o=None):
    o=a if o is None else o;bar=int((a-o)//BAR);t=o+bar*BAR
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]]
        for k in range(16):
            x=t+k*s+(.011 if k%2 else 0)
            if x>=b-1e-6:break
            if x<a-1e-6:continue
            if 'b' in parts and k in(0,3,6,8,11,14):E(x,'contrabass_pizz',c[{0:0,3:0,6:1,8:0,11:1,14:0}[k]],.35,(.84 if k in(0,8) else .58)*lev)
            if 'm' in parts and k in(0,2,3,5,6,8,10,11,13,14):E(x,'marimba',c[{0:3,2:4,3:5,5:4,6:3,8:4,10:5,11:4,13:3,14:2}[k]],.3,(.54 if k in(0,6,8) else .4)*lev,.25)
            if 'z' in parts and k in(4,7,12,15):E(x,'mbira',c[{4:4,7:5,12:4,15:3}[k]],.4,.42*lev,-.3)
            if 's' in parts:E(x,'shaker','down' if k%4==0 else 'up',None,(.25 if k%4==2 else .13)*lev,.4)
            if 'k' in parts and k in(0,8):E(x,'bass_drum',None,None,.46*lev)
            if 'c' in parts and k in(2,3,6,10,11,14):E(x,'conga',{2:'quinto',3:'conga',6:'muted',10:'quinto',11:'conga',14:'muted'}[k],None,.32*lev,.2)
            if 'f' in parts and k in(0,3,4,7,10,12,14):fut(x,{0:112,3:168,4:205,7:168,10:112,12:205,14:168}[k],(.15 if k in(0,4,12) else .1)*lev,-.45)
        t+=BAR;bar+=1
def tune(t,v=.44,inst='clarinet_stac',tr=THEME):
    for k,p in tr:E(t+k*s,inst,p,.3,v,.12)
P=['F','Bb','F','C']
# la cour : chaque bidon posé donne une note, l'orchestre part au septième
for i in range(7):fut(b0+i*bp_+.13,[112,126,142,150,168,190,205][i],.3,-.3+.1*i);E(b0+i*bp_+.13,'marimba',['F4','G4','A4','C5','D5','F5','A5'][i],.4,.5,.2)
o1=s7+.35;groove(o1,bout,P,.95,'bfm');tune(bout+.35,.44,'clarinet_stac',REP);groove(bout+.3,Vt['v03']+.75,P,.95,'bfmsk',bout+.3)
# le voyage : un musicien de plus par poste
o2=tour+.55
for a,b,pt in((o2,mil,'bmf'),(mil,atel,'bmfs'),(atel,eau0-.2,'bmfsk'),(eau0-.2,uri-.2,'bmfskz'),(uri-.2,r8,'bmfskzc')):groove(a,b,P,1,pt,o2)
tune(o2+BAR,.4);tune(atel+.35,.34,'clarinet_stac',REP);tune(uri+.1,.42)
# les tamis s'abîment : mineur, basse obstinée
groove(r8+.05,fuite,['Dm','Gm'],.85,'bfz');t=tens;k=0
while t<fuite:E(t,'contrabass','D2' if k%2 else 'C#2',Q,.3+.02*k,-.2);t+=Q;k+=1
for i,p in enumerate(('A5','F5','D5','C5','A4','F4','D4')):E(fuite+.15+i*.2,'mbira',p,.6,.5-.04*i,.2)
for p in('D2',):E(fuite+.1,'contrabass',p,2,.42)
# sept bidons, puis cinq, puis trois : un musicien se tait à chaque perte
o3=cour+.12;B=[o3]+perd;PARTS=['bmfskzc','bmfskz','bmfsz','bmfs','bfs','bf']
for i in range(6):groove(B[i],B[i+1]-.02,P,1-.05*i,PARTS[i],o3)
E(panne+.02,'gran_cassa',None,None,.5);E(panne+.02,'contrabass','D2',1.4,.42)
# dix adultes : retenue
t=dixD+.3;i=0
while t<hop-.35:c=CH[['Dm','Bb','C'][(i//2)%3]];E(t,'contrabass_pizz',c[0],.6,.56);E(t+Q*.75,'mbira',c[3],.5,.42,.2);t+=Q*2;i+=1
E(dix+.55,'vibraphone','D5',1.4,.4);E(dix+.55,'vibraphone','G#5',1.4,.32)
# l'hôpital : tout le monde revient
groove(hop,58.55,['F','Bb','C','F'],.98,'bmfskzc');tune(Vf['v14']+.15,.4);tune(exam+.35,.42,'clarinet_stac',REP)
for p in('F2','C3'):E(58.6,'contrabass_pizz',p,1.2,.8)
for p in('A4','C5','F5','A5'):E(58.6,'marimba',p,1.2,.48,-.2);E(58.6,'mbira',p,1.2,.4,.2)
E(58.6,'glockenspiel','F6',1.2,.4);E(58.6,'bass_drum',None,None,.55);fut(58.6,112,.26)
# --- bruitages
def coq(t,g,p=.2):
    for k in range(3):A(tone(620+50*k,430,.09,.04),t+k*.13,g,p)
for i in range(7):a=b0+i*bp_;eau(a+.15,a+.62,.09,300,1500,-.2+.1*i);A(X.thump(1,85),a+.15,.2)
coq(pan+.75,.05);chain(pan+.4,0,.2);A(X.whoosh(.2),bout-.1,.12);A(X.pop(),bout+.16,.2,.1);eau(bout+.15,bout+.6,.09,600,2400,.1)
A(X.whoosh(.45),tour+.35,.24);A(X.whoosh(.9),Vf['v03']-.05,.24);A(X.clack(.8),Vt['v04']+.15,.14);A(X.whoosh(.7),mil-.65,.3);A(X.thump(1,70),mil+.02,.28)
for k in range(16):A(X.click(1.1+.03*k,.7),mil+.1+k*.035,.11,-.4+.05*k)
chain(mil+.5,0,.2);A(X.whoosh(.75),pousse-.05,.34);A(X.thump(1,90),atel,.22)
eau(atel,eau0+.2,.055,300,1800);eau(eau0+.2,uri,.08,350,2000,.1);A(X.whoosh(.9),eau0-.25,.28);A(X.whoosh(.8),uri-.35,.28)
for i,q in enumerate((mot('v05','eau'),mot('v05','dechet'),mot('v05','proteine'))):A(X.clack(1.1),q,.15,-.4)
for k in range(int((uri-eau0)/.31)):A(X.click(.8,.6),eau0+k*.31,.1,-.4);A(X.creak(),eau0+k*.62,.035,-.4) if k%2==0 else None
for k in range(9):plouf(uri+.1+k*.19,.1,.05)
A(X.whoosh(.9),r8-.25,.3);chain(tens+.05,-.3,.18)
t=tens+.05
while t<cour-.5:A(X.thump(1,62),t,.17 if t<fuite else .11,-.3);t+=2*np.pi/10
for a in(tens+.9,sucre+.9,cachet+1.0):A(X.crash(.12),a,.05);A(X.clack(.7),a,.26);[A(X.click(1.5+.1*k,.7),a+.04+k*.055,.17-.02*k,.1) for k in range(6)]
for k in range(int((fuite-sucre)*1.5*2)):A(X.click(1.7,.6),sucre+.45+k*.33,.09,.05)
for k in range(int((fuite-cachet)*2.5)):A(X.click(1.3,.7),cachet+.6+k*.4,.1,.35)
eau(fuite,cour-.45,.05,250,1300)
for k in range(4):plouf(fuite+.1+k*.42,.13,.1);A(X.pop(),fuite+.12+k*.42,.1,.1)
def deferle(a,g):n=int(.95*SR);u=np.arange(n)/SR;x=bp(rng.standard_normal(n),180,3400)*np.interp(u,[0,.42,.55,.95],[.05,1,.7,0]);A(x/np.abs(x).max(),a-.42,g)
deferle(cour,.42);A(X.thump(1,60),cour,.3)
for i,p in enumerate(perd):plouf(p,.26,-.2+.1*i);A(X.pop(),p,.2,-.2+.1*i);fut(p+.02,205-16*i,.24);chain(p+.04,0,.09)
A(X.thump(1,72),assis+.3,.34,-.4);A(X.creak(),assis+.35,.09,-.4);A(X.clack(.8),panne+.03,.2)
A(X.whoosh(.55),dixD-.24,.32);A(X.whoosh(.5),dix-.1,.24)
for k in range(5):A(X.clack(1.1),dix+.05+k*.05,.1,-.4+.2*k)
A(tone(420,210,.35,.12),dix+.55,.14);A(X.whoosh(.55),hop-.24,.32)
A(X.pop(),urin,.16,-.3);plouf(urin+.32,.13,-.3);plouf(urin+.62,.1,-.3);A(tone(900,1300,.16,.07),urin+.95,.12,-.3)
for k in range(3):A(X.clack(1.3+.1*k),sg+.28+k*.08,.17,.2+.1*k)
for i in range(4):A(tone(800+90*i,1200+90*i,.14,.06),exam+i*.22,.12,-.45+.3*i);A(X.clack(1),exam+i*.22,.14,-.45+.3*i)
nuit([(0,.1),(mil,.08),(atel,0),(cour,0),(panne+.5,.45),(dixD,.4),(hop,.9),(59.3,1),(60,0)])
def cle(i,*mots):return [(w[1]-.12,w[1]+.62) for w in W[i] if any(m in nu(w[0]) for m in mots)]
finir(silences=((un-.1,panne),(Vf['v12']+.55,dixD-.1),(fuite-.12,fuite+.1)),arret=(Vf['v12']+.75,Vf['v12']+1.0),mots=[(Vt[i]-.12,Vt[i]+.3) for i in('v02','v06','v13','v15')]+cle('v03','passe','allons','voir')+cle('v11','puis')+cle('v14','trouvent')+cle('v01','reins')+cle('v02','bouteille')+cle('v04','reins','tamis')+cle('v05','dechet','proteine')+cle('v07','urine')+cle('v08','hypertension','diabete')+cle('v09','antidouleur')+cle('v10','proteine')+cle('v12','reins')+cle('v13','renale','dix','10')+cle('v14','urines','sang')+cle('v15','diabete','reins'))
