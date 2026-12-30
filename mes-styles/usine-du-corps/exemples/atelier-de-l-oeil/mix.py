"""L'atelier de l'œil : musique originale à quatre temps, 110 à la noire, sanza et contrebasse, et bruitages -> out/mix.wav
Le thème est joué à reculons tant que l'image est à l'envers, puis à l'endroit. Tout se cale sur timeline.json."""
from son import *
Vt={v['id']:v['t'] for v in TL['voice']};Vf={v['id']:v['t']+v['dur'] for v in TL['voice']};W=TL['words'];M=lambda i,n:W[i][n][1]
piv=Vf['v01']+.2;part=Vt['v02']-.1;cor,iri,cri,ret,optq,eau0=(Vt[k] for k in('v03','v04','v05','v06','v07','v08'))
cerv=M('v07',6);sale=Vt['v09']+.2;nerf=M('v09',len(W['v09'])-3);vue=Vt['v10']-.45;glau=Vt['v11']+.1;etu=Vt['v12']-.35;hop=Vt['v13']-.3;exam=M('v13',len(W['v13'])-3);cent=M('v12',5);nsav=M('v12',len(W['v12'])-5)
Q=60/110;s=Q/4;BAR=16*s
CH={'D':['D2','A2','F#4','A4','D5','F#5'],'G':['G1','D2','G4','B4','D5','G5'],'A':['A1','E2','E4','A4','C#5','E5'],'Bm':['B1','F#2','F#4','B4','D5','F#5'],'Em':['E2','B2','G4','B4','E5','G5'],'F#m':['F#1','C#2','F#4','A4','C#5','F#5']}
THEME=[(0,'F#5'),(2,'A5'),(3,'D6'),(6,'B5'),(8,'A5'),(10,'F#5'),(11,'E5'),(14,'D5')]
def groove(a,b,prog,lev=1,parts=''):
    t=a;bar=0
    while t<b-1e-6:
        c=CH[prog[bar%len(prog)]]
        for k in range(16):
            x=t+k*s+(.01 if k%2 else 0)
            if x>=b-1e-6:break
            if 'b' in parts and k in(0,3,7,8,11,14):E(x,'contrabass_pizz',c[{0:0,3:1,7:0,8:0,11:1,14:1}[k]],.35,(.82 if k in(0,8) else .58)*lev)
            if 'z' in parts and k in(0,2,3,6,8,10,11,14):E(x,'mbira',c[{0:3,2:4,3:5,6:4,8:3,10:5,11:4,14:2}[k]],.4,(.55 if k in(0,8) else .42)*lev,.25)
            if 'm' in parts and k in(4,7,12,15):E(x,'marimba',c[{4:3,7:4,12:3,15:2}[k]],.3,.44*lev,-.3)
            if 's' in parts:E(x,'shaker','down' if k%4==0 else 'up',None,(.24 if k%4==2 else .13)*lev,.4)
            if 'k' in parts and k in(0,8):E(x,'bass_drum',None,None,.46*lev)
            if 'c' in parts and k in(2,3,6,10,11,14):E(x,'conga',{2:'quinto',3:'conga',6:'muted',10:'quinto',11:'conga',14:'muted'}[k],None,.34*lev,.2)
            if 'l' in parts and k in(0,3,6,10,12):E(x,'log_drum','hi' if k in(3,10) else 'lo',None,.32*lev,-.4)
        t+=BAR;bar+=1
def tune(t,v=.44,inst='clarinet_stac',tr=THEME):
    for k,p in tr:E(t+k*s,inst,p,.3,v,.12)
# ouverture : le thème à reculons
for k,p in THEME[::-1]:E(.1+(14-k)*s*1.25,'vibraphone',p,1.2,.36,(-1)**k*.2)
for t,p in((.1,'D2'),(1.3,'A1'),(2.5,'D2')):E(t,'contrabass_pizz',p,.8,.6)
for k in range(6):E(piv+.1+k*.1,'marimba',['A4','B4','D5','E5','F#5','A5'][k],.3,.3+.05*k,-.2)
# la visite : un instrument de plus par poste
P=['D','G','D','A'];T=piv+.78
tune(T,.46)
for a,b,pt in((T,cor-.1,'zb'),(cor-.1,iri-.1,'zbs'),(iri-.1,cri-.1,'zbsm'),(cri-.1,ret-.1,'zbsmk'),(ret-.1,optq-.1,'zbsmkl'),(optq-.1,Vf['v07']+.9,'zbsmklc')):
    n0=round((a-T)/BAR);groove(a,b,P[n0%4:]+P[:n0%4],1,pt)
tune(Vf['v07']+.05,.44);tune(iri+.2,.3)
# le liquide, puis la pression : mineur, l'orchestre se vide
groove(eau0-.1,sale-.1,['Bm','G'],.85,'zbs');groove(sale-.1,nerf,['Em','F#m'],.8,'bl')
k=0;t=sale
while t<nerf:E(t,'contrabass','F#2' if k%2 else 'E2',Q,.34+.03*k,-.2);t+=Q;k+=1
for i,p in enumerate(('F#5','D5','B4','A4','F#4','E4')):E(nerf+.1+i*.21,'mbira',p,.6,.5-.05*i,.2)
# la vue s'efface : presque rien
for i,p in enumerate(('B1','F#2','B1')):
    if vue+.3+i*1.3<glau-.2:E(vue+.3+i*1.3,'contrabass_pizz',p,1,.5)
E(glau,'gran_cassa',None,None,.62);E(glau,'contrabass','B1',1.5,.5)
# l'étude
t=etu+.2;i=0
while t<hop-.4:
    c=CH[['Bm','G','A'][int(i//2)%3]];E(t,'contrabass_pizz',c[0],.6,.55);E(t+Q*.75,'mbira',c[3],.5,.4,.2);t+=Q*2;i+=1
E(nsav,'vibraphone','D5',1.4,.4);E(nsav,'vibraphone','F#5',1.4,.36)
# le retour
groove(hop,58.6,['D','G','A','D'],.95,'zbsmkl');tune(exam-.2,.42)
for p in('D2','A2'):E(58.62,'contrabass_pizz',p,1.2,.8)
for p in('F#4','A4','D5','F#5'):E(58.62,'marimba',p,1.2,.48,-.2);E(58.62,'mbira',p,1.2,.42,.2)
E(58.62,'glockenspiel','D7',1.2,.42);E(58.62,'bass_drum',None,None,.55)
# --- bruitages
def mot(a,b,g,p0=.8,p1=-.8,f0=96,f1=78):               # moto qui traverse : moteur grave, gauche-droite
    n=int((b-a)*SR);t=np.arange(n)/SR;u=t/(b-a);ph=2*np.pi*np.cumsum(f0+(f1-f0)*u)/SR;x=np.tanh(3*np.sin(ph)+1.5*np.sin(ph*.5));x=lp(x,900)+.25*bp(rng.standard_normal(n),300,1400)*(np.sin(ph)>0);x=x/np.abs(x).max()*np.sin(np.pi*u)**1.4;pan=p0+(p1-p0)*u;fx[int(a*SR):int(a*SR)+n]+=(x*g)[:,None]*np.stack([np.sqrt((1-pan)/2),np.sqrt((1+pan)/2)],1)
def klaxon(t,g,p=.7):
    for a in(0,.2):n=np.arange(int(.14*SR))/SR;x=lp(np.sign(np.sin(2*np.pi*415*n))+np.sign(np.sin(2*np.pi*523*n)),2600);A(x/np.abs(x).max()*np.minimum(1,np.minimum(n/.008,(n[-1]-n)/.02)),t+a,g,p)
A(X.pop(),.18,.12);A(X.clack(.8),.2,.2,.1);mot(.6,3.3,.1,-.7,.7)
for t in(1.1,2.4):A(X.creak(),t,.09,-.3)
A(X.whoosh(.8),piv+.02,.42);A(X.thump(1,80),piv+.72,.22)
for k in range(10):A(tone(700+60*k,1100+60*k,.08,.04),part+k*.12,.07,-.6+k*.12)
chain(Vt['v02']+.62,0,.24);A(X.whoosh(1),cor-.75,.3)
for k in range(5):A(X.creak(),cor+.35+k*.75,.07,-.4);A(X.whoosh(.2),cor+.4+k*.75,.09,-.4)
A(X.clack(1),cor+.1,.14);A(X.whoosh(.7),iri-.35,.2)
A(tone(500,1200,.4,.2),iri+.55,.12);A(X.whoosh(.6),iri+.95,.26);A(X.thump(1,110),iri+1.7,.28)
for k in range(6):A(X.click(1.1,.6),iri+1.0+k*.12,.12,-.2)
A(X.whoosh(.6),iri+2.7,.16);A(X.whoosh(.7),cri-.3,.2)
for k in range(12):A(X.click(1.2+.03*k,.8),cri+.55+k*.1,.15,-.1)
A(X.clack(1.1),cri+1.78,.26);A(X.whoosh(.8),ret-.35,.24)
for k in range(9):A(X.click(1.5,.6),ret+1.1+k*.06,.13,.2);A(tone(620+50*k,820+50*k,.07,.03),ret+1.1+k*.06,.08,.2)
for k in range(int((optq-ret-1.7)/.24)):A(X.click(1.7,.5),ret+1.7+k*.24,.08,.1);A(tone(900,900,.05,.02),ret+1.7+k*.24,.05,.1)
A(X.whoosh(1.1),optq-.3,.28);A(X.whoosh(1),cerv-.7,.26)
for k in range(9):A(tone(760+45*k,980+45*k,.06,.03),optq+.6+k*.1,.07,-.3+.08*k)
A(X.clack(.8),cerv,.2)
for k in range(9):A(X.clack(1.4+.05*(k%3),.6),cerv+.35+k*.17+.02*(k%2),.07,.3)
A(X.whoosh(1.1),Vf['v07']+.15,.34);A(X.whoosh(1.0),eau0+.1,.3)
eau(eau0+.5,sale+.6,.1,300,1700);eau(sale+.6,nerf-.6,.035,250,900)
for k in range(6):A(X.thump(1,150),sale-.3+k*.32,.13,-.3);A(X.clack(.6),sale-.3+k*.32,.07,-.3)
n=0;t=sale+.5
while t<nerf-.7:A(X.click(1.3+.05*n),t,.12+.012*n,.2);t+=max(.07,.3-.03*n);n+=1
A(X.whoosh(.7),nerf-.72,.36);A(X.thump(1,60),nerf-.02,.4)
for i,d in enumerate((0,.21,.42,.63,.84,1.05)):A(tone(520-50*i,130,.35,.12),nerf+.1+d,.15,(-.2,.2)[i%2]);A(X.click(.7),nerf+.1+d,.26,(-.2,.2)[i%2]);A(X.crash(.12),nerf+.1+d,.025)
for a in(vue,etu,hop):A(X.whoosh(.35),a-.24,.2);A(X.thump(1,90),a,.2)
mot(vue+.1,vue+2.05,.17,.9,-.9);klaxon(glau-1.0,.13);mot(glau-.75,glau+.95,.3,.9,-.9,120,84);chain(glau+.3,0,.18)
for k in range(19):A(X.click(1.2+.03*k,.7),cent+k*.055,.1,-.4+.045*k)
for i in range(3):A(tone(700+120*i,1050+120*i,.16,.07),nsav+i*.1,.14,-.2+.2*i)
A(X.clack(1),hop+.12,.18)
for i in range(4):A(X.whoosh(.18),hop+.5+i*.16,.09,-.45+.3*i);A(X.clack(1.2),hop+.83+i*.16,.13,-.45+.3*i)
for k in range(6):A(X.click(1.1,.6),hop+1.2+k*.5,.09,-.4+.14*k)
for i in range(4):A(tone(800+90*i,1200+90*i,.14,.06),exam+i*.22,.12,-.45+.3*i);A(X.clack(1),exam+i*.22,.14,-.45+.3*i)
nuit([(0,.12),(piv,.12),(part,.05),(glau,.0),(Vf['v11b'],.5),(etu,.4),(hop,1),(59.3,1),(60,0)])
def cle(i,*mots):                                       # fenêtres où un mot médical doit passer seul
    import unicodedata as U;f=lambda w:U.normalize('NFD',w.lower()).encode('ascii','ignore').decode();return [(w[1]-.12,w[1]+.62) for w in W[i] if any(m in f(w[0]) for m in mots)]
finir(silences=((Vf['v11b']+.02,etu-.05),(vue-.35,vue+.1)),arret=(Vf['v11b']+.15,Vf['v11b']+.35),mots=[(Vt['v02']-.2,Vt['v02']+.55),(Vt['v04']-.15,Vt['v04']+.3)]+cle('v03','corn')+cle('v04','iris')+cle('v05','cristal')+cle('v06','retine','signaux')+cle('v07','nerf','cerveau')+cle('v08','liquide')+cle('v09','pression','nerf')+cle('v10','bords')+cle('v11','glauc')+cle('v12','ghana')+cle('v13','quarante','40','examiner'))
