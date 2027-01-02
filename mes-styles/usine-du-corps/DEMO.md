# Demo: « Le voyage des graisses »

One example among many. Don't reuse its story, arc, shots, props or timings.

60 s, 1080×1920, 24 fps, French. `test.mp4` is a 720×1280 copy; `demo/build.sh` makes the full-size film.

| Time | Picture | Idea |
|---|---|---|
| 0–5.4 | oil floats in a glass; the water turns to blood; push in | kitchen riddle |
| 5.4–15 | the oil drains away: a river port, the title sign, the barges load | fat travels by boat |
| 15–21 | the heart and the muscles burn fat | it is a fuel |
| 21–26 | jars labelled skin and belly | the reserve |
| 26–33 | the liver's boatyard; the wall of cells | cholesterol is useful |
| 34–43.7 | locked shot of the artery, 5 to 30 years | same place, years later |
| 43.75–47 | dead stop, silence, then the whole figure | heart attack, stroke |
| 47.6–53.7 | four neighbours, portholes open | the local study, labelled |
| 53.7–60 | the poster rolls up; hospital sign; four tests | one action |

- **River**: one polyline with rounded corners; everything floats along its arc length (`along`), so barges, boats and red cells share one speed logic.
- **Deposit**: `bosse(y, t)` is the bulge of the artery wall. The wall, the lanes of the boats and the stranded boats all read the same function, so they stay consistent while the artery narrows.
- **Stop**: every flow reads `FT(t) = min(t, BOUCHE)`, so one line freezes the whole river.
- **Logo**: traced from the supplied file with potrace and compared with it (0.02 % of pixels differ).
- **Sound**: 100 BPM, swung makossa. The band loses a player every bar in the artery shot. `mots` in `son.py` clears the mix under « sang » and « AVC ».

Medical sources and simplifications: `demo/FACTS.md`. Other examples, with their source: `exemples/voyage-du-sucre/`, `exemples/atelier-de-l-oeil/` (anatomy of the eye), `exemples/les-sept-bidons/` (the kidneys), `exemples/le-bon-gonflage/` (blood pressure), `exemples/le-secret-de-l-estomac/` (digestion) and `exemples/la-coupure/` (stroke); all but the first are source only, no audio or video.
