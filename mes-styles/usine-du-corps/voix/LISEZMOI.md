# La voix de la série : Dr NutriMed

Voix par défaut des films de « L'usine du corps », à la demande de son propriétaire (30/12/2026). C'est une copie de sa propre voix, faite avec Qwen3-TTS, en local.

**Ce dépôt est public : aucun fichier de cette voix n'y entre.** Ni l'enregistrement, ni les prises, ni un film qui la fait entendre. Quiconque les obtient peut copier la voix. Les films finis se livrent directement au propriétaire.

## Où elle est

Dépôt privé `style-vid-o-24-12` du propriétaire, dossier `.claude/skills/jouet-infographie/` :

- `voix/dr-nutrimed.m4a` et `.json` : l'enregistrement, le passage imité, l'accord et sa portée. **Lire l'accord avant chaque emploi** ;
- `moteur/audio/ma_voix.py` : fait dire un texte par la voix ;
- `installer.sh voix` : installe l'outil (environ 6 Go, Python 3.12).

Seulement pour les films du propriétaire. Sans accès à ce dépôt, le dire et demander : la voix de synthèse `ff_siwis` (Kokoro), que fait entendre `test.mp4`, sert alors de repli. Ne jamais remplacer sa voix sans le lui dire.

## Marche à suivre

1. `script.json` : `{"segments": [{"id": "v01", "texte": "..."}]}`, dans un dossier de travail hors du dépôt.
2. `ma_voix.py <travail> <travail> --voix dr-nutrimed --prises 8` : environ 75 s par phrase sur 4 cœurs, avec deux processus en parallèle.
3. `choisir.py <travail>` : pour chaque prise, durée, compréhension, ressemblance et étendue mélodique. Garder la mieux comprise, puis la plus vivante (10 à 14 demi-tons), qui tient dans la place.
4. `poser.py <film> choix.json texte.json` : rogne, raccourcit les silences, règle le débit (1 à 1,12) et relève le temps de chaque mot.
5. Régler `START` et `SUB` dans `tools/timeline.py`, puis les repères d'image et de son liés à un mot. Contrôler la lecture, mixer, rendre.
6. Transcrire le film **entier**, pas seulement la voix seule, puis faire écouter par le propriétaire.

`choisir.py` et `poser.py` demandent `faster-whisper`, `librosa`, `soundfile` et ffmpeg avec rubberband.

## Ce que les deux premiers films ont appris

- **La voix est plus lente que `ff_siwis`** : compter 5 à 30 % de plus par phrase. Écrire plus court.
- **Attaques de phrase** : un souffle avant une voyelle change le mot (« Au » devient « Faux »). Couper les premiers 50 à 80 ms. Un mot qui commence par A passe mieux avec un article : « Des arachides ».
- **Mots mal dits par toutes les prises** (« suivons » entendu « suivant ») : reformuler, ne pas insister.
- **Mixage pour une voix d'homme** : coupe-bas à 75 Hz, creux léger de 180 à 380 Hz, présence de 2,2 à 5 kHz. Sous la voix, musique multipliée par 0,4, et par 0,4 encore dans le médium (350 à 3 600 Hz) ; bruitages par 0,28.
- **Mots médicaux** (sang, reins, foie, AVC, doser) : musique et bruitages à 25 ou 35 % pendant le mot, aucun déclic dessus.

## À la publication

Signaler que la voix est générée par IA : des patients croiront que le médecin a prononcé ces phrases. Il valide le texte avant l'enregistrement.
