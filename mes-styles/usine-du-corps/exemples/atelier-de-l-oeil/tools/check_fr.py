"""Contrôle vocal français : compare chaque WAV au texte SANS effacer les accents (contrairement à core/tts/asr_check.py).
   python tools/check_fr.py voice/lines.json out/voice  -> out/voice/words.json ; code 1 si un écart"""
import sys,json,re,unicodedata,os
from faster_whisper import WhisperModel
NUM={'35':'trente-cinq','3':'trois','4':'quatre','5':'cinq'}
def norm(s):
    s=unicodedata.normalize('NFC',s.lower()).replace('œ','oe').replace('’',"'")
    s=re.sub(r'\d+',lambda m:NUM.get(m[0],m[0]),s)
    return re.sub(r"[^a-zà-ÿ0-9]+",' ',s).split()
L=json.load(open(sys.argv[1]));d=sys.argv[2];m=WhisperModel(os.environ.get('WHISPER_MODEL','small'),device='cpu',compute_type='int8');bad=0;W={}
for l in L:
    segs=list(m.transcribe(f"{d}/{l['id']}.wav",language='fr',beam_size=5,word_timestamps=True)[0])
    got=' '.join(s.text.strip() for s in segs);W[l['id']]=[[w.word.strip(),round(w.start,2),round(w.end,2)] for s in segs for w in s.words]
    ok=norm(l.get('asr',l['text']))==norm(got);bad+=not ok
    print('ok ' if ok else 'BAD',l['id'],'' if ok else f"\n   voulu   {l['text']}\n   entendu {got}")
json.dump(W,open(d+'/words.json','w'),ensure_ascii=False,indent=0);print('écarts :',bad);sys.exit(bool(bad))
