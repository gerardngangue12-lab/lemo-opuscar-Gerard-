"""Note chaque prise : comprise ? naturelle (étendue) ? ressemblante ? tient dans la place ?  
<travail> contient script.json et prises/ (sortie de ma_voix.py) :  python choisir.py <travail> [v01,v02]"""
import sys,json,re,glob,unicodedata,difflib,warnings;warnings.filterwarnings('ignore')
import numpy as np,librosa,soundfile as sf
from faster_whisper import WhisperModel
k=sys.argv[1];seuls=sys.argv[2].split(',') if len(sys.argv)>2 else None
NB={'35':'trente cinq','5':'cinq','4':'quatre','3':'trois','1':'un'}
def mots(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if not unicodedata.combining(c)).replace('œ','oe');s=re.sub(r'\d+',lambda m:NB.get(m[0],m[0]),s);return re.findall(r'[a-z]+',s)
def etendue(y,sr):
    f0,_,_=librosa.pyin(librosa.resample(y,orig_sr=sr,target_sr=16000),fmin=60,fmax=320,sr=16000,frame_length=1024,hop_length=320);f0=f0[~np.isnan(f0)];return float(12*np.log2(np.percentile(f0,95)/np.percentile(f0,5))) if len(f0)>20 else 0
M=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4);R=json.load(open(k+'/prises/prises.json'));S={s['id']:s['texte'] for s in json.load(open(k+'/script.json'))['segments']}
f=k+'/notes.json'
try:out=json.load(open(f))
except Exception:out={}
for i,t in S.items():
    if seuls and i not in seuls:continue
    l=[]
    for p in sorted(glob.glob(f'{k}/prises/{i}-*.wav')):
        y,sr=librosa.load(p,sr=24000);y,ix=librosa.effects.trim(y,top_db=38);seg,_=M.transcribe(librosa.resample(y,orig_sr=sr,target_sr=16000),language='fr',beam_size=5,condition_on_previous_text=False);d=' '.join(x.text.strip() for x in seg)
        l.append(dict(p=p.split('/')[-1],d=round(len(y)/sr,2),ok=round(difflib.SequenceMatcher(None,mots(t),mots(d)).ratio(),3),r=R.get(p.split('/')[-1][:-4],0),e=round(etendue(y,sr),1),dit=d))
    out[i]=l;json.dump(out,open(f,'w'),ensure_ascii=False,indent=1)
    print('\n'+i,t)
    for x in sorted(l,key=lambda x:(-x['ok'],-x['e'])):print('  ',x['p'],x['d'],'s compris',x['ok'],'ress',x['r'],'étendue',x['e'],'' if x['ok']==1 else x['dit'])
