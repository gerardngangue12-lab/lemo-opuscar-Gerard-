# L'usine du corps · The Body Works — Style Prompt

Based on Assembly-Line Diagram (assembly-line-diagram) from Lemo-Opuscar.
Default size: 1080×1920.

> House style of the Hôpital catholique Saint Joseph de Nkolondom (HCSJN), Cameroon, for 60-second patient films in French on social networks. The body is a workshop cut open in flat elevation on the blue of the hospital's logo: brown skin, terracotta walls, tiny workers, and one substance that travels, feeds the organs, then breaks something. Every film ends at the hospital with one thing to do.
> References (grammar only): Fritz Kahn, *Der Mensch als Industriepalast* (1926: cut-away body, rooms with coloured frames on a dark ground, numbered stations); Nigel Holmes's explanation graphics (thick outlines, flat colour, flat offset shadow, short bold labels). Copy neither.

## 1. Essence, and what it is not

- **One substance, one journey, one failure, one test.** Sugar, fat, salt, iron, a virus, a medicine: the viewer follows it through the body, sees what it is good for, sees the one thing that goes wrong, and leaves with a single action.
- **The substance is useful first.** Never open on guilt. Show the normal trip and what the body gains from it before the failure. The body is never shown as disgusting, and the patient never as at fault.
- **One metaphor carries the whole film**, chosen so that it explains the failure in advance (keys and doors for insulin; boats on a river for lipoproteins). Each station then says one thing inside that metaphor.
- **Colour is the legend.** The substance keeps one spot colour from the first frame to the last.
- **The failure is silent.** Most of these diseases do not hurt: the picture gets worse while nobody in it reacts, then everything stops.
- **The neighbours.** Four recurring adults with a porthole in the chest stand for the public. They carry the statistic and they end up tested.
- **Workers are scale and action**: tiny, faceless, brown-skinned, in white coats and coloured caps, each doing one legible thing.

Not Isometric Infographic (always a flat front elevation), not Whiteboard Explainer (no hand drawing), not Blueprint (full colour, no white lines on blue), not a keynote or a leaflet (no slides, no bullet lists, no page headers).

## 2. Materials & rendering

- **All vector, drawn in code**: SVG per frame. Ink outlines with round caps and joins, flat fills, no gradients.
- **Print, lightly**: each colour plate shifted by its own 1–1.6 px (ink, paper and walls stay put), a faint paper grain on top (multiply). No ageing, no torn edges, no stains.
- **Flat shadows**: the same shape offset down-right in one flat colour (plaques 5–6 px, large shapes 10–18 px). No soft shadow; blur only as motion blur on whips.
- **The silhouette**: a whole human figure, hospital-blue inside, wrapped in a terracotta wall with ink on both sides. Torso rooms are placed roughly where the organs are.
- **Blood vessels**: ink edge, vermilion wall, darker blood inside, pale red cells drifting at constant speed. In close-up the vessel is wide enough to be a place (a street, a river).
- **Pipes, rooms, belts, trestles** as in the base: rooms have a coloured frame, a pale wall and a floor strip.
- **One printed sheet at every distance**: line weight follows the camera (about `z^-0.6` pulling back), and small workers and text are not drawn below a set scale.

## 3. Colour logic

- **Ground = the blue of the logo, #19347B, exactly.** The logo then sits in the picture as one more printed sign, never as a sticker. Darker blue #112459 for shadows.
- **Three spot colours, one job each**: ochre #F3B23A = the substance the film follows; vermilion #D9432A = blood and danger; teal #2E8D87 = help and good answers (insulin, transport, a test done, a tick).
- **Body**: terracotta #C27F56 / #8E5535 for walls, wood and brick; skin from #6B3F28 to #95603E; cream #FFFBF3 for signs and coats; paper #F2ECE0 outside the body; ink #1D2030.
- No other hue, except a pale blue #C6D3EC for plain water. Never put teal text or thin teal lines on the blue: teal needs a cream or terracotta neighbour.
- The logo keeps its own white and blue, always complete, never tinted, tilted, cropped or animated.

## 4. Type & subtitles

- **French only on screen**, with full accents, capitals included (À, É, Œ). Everyday words first, medical words only when patients will hear them at the hospital.
- **Two faces** (OFL): Big Shoulders Display 800–900 for signs, labels and the title; Archivo 600–800 for subtitles and small print.
- **Station plaque**: ochre number circle, then one French word (`INTESTIN`, `CŒUR`) on a cream board. **Label**: colour chip + one word.
- **At most about seven pieces of text in a frame.** A sign stays up for its letters / 15 + 1.5 s.
- **The title is an object** hung in the first room (`LE VOYAGE DU SUCRE`, `LE VOYAGE DES GRAISSES`).
- **Subtitles are work tickets**: cream, ink frame, stub with the station number (a clock when there is none), 1–3 short lines in Archivo, bottom left, first line near y = 1400. At least 1.8 s each. The film must make sense with the sound off.
- **Safe areas** for social networks: nothing essential in the top 220 px, the bottom 340 px or the right 110 px.
- **Numbers on screen carry their source and scope** (`Cameroun · estimation FID 2024`, `Ngaoundéré, 932 adultes, étude de 2015`).

## 5. Motion quality

- The flow never stops: belts, blood and boats move at constant speed. When it does stop, that is the event of the film.
- A station starts when the cargo lands, on the beat. Signs drop on chains and bounce once.
- Damage accumulates in place: the camera holds still, a counter of years clicks, nothing cuts away.
- Workers repeat short two-frame actions; neighbours only breathe.
- 24 fps. No fades.

## 6. Camera grammar

Always a flat front elevation; the camera pans, tilts, pushes and pulls in the plane of the drawing.

| Move | What it expresses | Can serve |
|---|---|---|
| Push into an everyday object | "this is happening inside you" | an opening: a glass, a plate, a neighbour's porthole |
| Travel with the cargo | following one substance | between two stations |
| Tilt along a vessel | going up or down in the body | from belly to chest, from chest to head |
| Locked close shot | time passing, silent damage | the failure |
| Sudden pull-back to the whole figure | what it costs the person | the consequence |
| Whip to the hospital | the body is somebody | the turn towards the public |
| Slow settle on the hospital sign | where to go | the ending |

Transitions happen inside the drawing: a liquid covering and leaving the frame, a porthole, a whip with directional blur, a match on the same shape. No page turns, no white flashes.

## 7. Sound palette

- **Score**: original, warm, small and danceable, from bikutsi (12/8) to slow makossa (4/4), 100–120 BPM: lamellophone, marimba, plucked double bass, shaker, log drum, congas, a clarinet for the tune, glockenspiel for good news. Each station adds an instrument.
- **The failure empties the band**: minor, fewer and fewer players, then a full stop. At least two real silences; the longest sits right after the failure and before its name is spoken.
- **Foley** on every visible action: water, chains, wood, knocks, ignition, heart, bubbles. Procedural, short, on the frame.
- **Voice**: French, the owner's own voice, « Dr NutriMed », kept in a private repository; how to get it, use it and mix it is in [`voix/LISEZMOI.md`](voix/LISEZMOI.md). **Never commit that voice, or a film that carries it, to this public repository**, and tell viewers that it is AI-generated. Without access to it, say so and ask; the fallback is Kokoro `ff_siwis` (speed about 1.0–1.07), which `test.mp4` uses. Warm and brisk either way. Short spoken sentences, about 42 s of speech in 60 s. Clear the mix around key medical words. Write numbers and acronyms so that the voice says them right, then check by transcription.
- **Mix**: voice 6–7 dB over the music, −14 LUFS, true peak ≤ −1 dB.

## 8. Native moves

- **The kitchen riddle.** Something everyone has seen (oil floating on water, a sweet tea) asks the question the film answers. *Fits:* digestion, dehydration, salt, alcohol.
- **The porthole.** A round window in a neighbour's chest shows the inside of their blood. *Fits:* any silent disease; before and after treatment.
- **The street of blood.** The vessel fills the frame and becomes a place with traffic. *Fits:* glucose, lipids, infection, clotting, medicines.
- **Same place, years later.** Locked camera, clicking counter, damage growing. *Fits:* atherosclerosis, hypertension, kidney disease, tobacco.
- **The dead stop.** Everything freezes, the band stops, then the name of the disease. *Fits:* heart attack, stroke, asthma attack, shock.
- **Tested.** The four neighbours get their tick at the hospital. *Fits:* every ending that asks for a test, a vaccine or a check-up.
- **Seen by the patient.** The street through the sick eye: the edges lose their ink line, then their colour. *Fits:* eye diseases, stroke, migraine.

A new film chooses its own opening, signature shot and route. Two films of the series never share them. Only the hospital sign returns each time.

Already used by film 3 (« L'atelier de l'œil »): the street upside down as opening, a horizontal route through a head in profile, the eyelid blink as a cut, one hundred eyes for the figure.
Already used by film 4 (« Les sept bidons »): seven 20-litre jerrycans and one bottle as opening, a looping route (down with the waste, back up with the water), the same yard while the jerrycans vanish as the signature shot, ten neighbours who turn their backs for the figure.

Already used by film 5 (« Le bon gonflage », blood pressure): two identical tyres and two gauges as opening, a tyre ring that becomes an artery ring, one 72-beat pulse under picture and music, an artery ring that divides into four organs as the signature shot, three moto-taxis for the figure.

Already used by film 6 (« Le secret de l'estomac », digestion): a grill and the question « why doesn't it digest itself? » as opening, a route down to the colon then straight back up to the stomach, the gut wall unfolded like a pagne to 30 m² with adults to scale as the signature shot, a seven-seat bus for the figure, masons who keep re-coating the mucus.

Already used by film 7 (« La coupure », stroke): a hillside at night hit by a power cut as opening, the camera pulling out to show the hill sits inside a head, the brain as a lit town whose district goes dark house by house as the signature shot, a clock that ticks under the whole film and stops once, clocks in four chests for the figure, a night taxi that never stops.

Never draw equipment under the hospital's sign (scanner, laboratory, theatre) unless the user confirms the hospital has it: the sign turns the drawing into a promise.

## 9. Medical rules

- **Facts before script.** Every statement goes into `FACTS.md` with its source, what was actually read, and what the metaphor simplifies. International guidelines (WHO, IDF, learned societies) first, checked for a newer edition on the day of production.
- **Local numbers are labelled**: place, year, size. A study from one town is never "Cameroonians".
- **One action, always the same kind**: get tested, get vaccinated, see a clinician. Never a dose, a drug name or a diagnosis. Never tell patients to stop a treatment.
- **No fear without a way out**: the consequence takes less time than the way to avoid it.
- **No patient data, no real patient's face or voice.**
- A physician reads the script and `FACTS.md` before the film is published.

## 10. Pitfalls of the medium

- **The metaphor lies.** Write down where it does, and never let the voice claim what the drawing only suggests.
- **Text creep, hairlines at distance, a silhouette filled edge to edge** (keep at least 30 px of blue between rooms and wall): as in the base.
- **Ochre on ochre**: the substance disappears on an ochre frame or box. Give it a pale wall or blood behind it.
- **Signs on signs**: check that hanging chains never cross another sign.
- **Foley over words**: a knock on the same instant as `sang` or `AVC` makes the word unreadable.
- **Too much per station**: one idea, one gesture, one label.

## 11. Ending

The last 5–6 s belong to the hospital, in the same drawing: a cream sign with the logo on the left, the full name (`HÔPITAL CATHOLIQUE SAINT JOSEPH DE NKOLONDOM`), one action in capitals, one precision underneath. Hold it at least 4 s. `enseigne(x, y, action, precision)` draws it. No phone number or address unless the user gives it. For another institution, replace the logo, the name and the ground blue together.

## 12. Engine

In `demo/`:

- `lib.js`: palette (`C`), misregistration, `shape`, `txt`, `pipe`, `plaque`, `worker`, `gauge`, `room`, `belt`, `trestle`, easing (from the base's `demo/lib.js`).
- `commun.js`: everything the series shares: `silhouette()`, `logo()`, `enseigne()`, `legende()`, `personne()` (the four neighbours, with a porthole callback), `tube()`, `globule()`, `coche()`, subtitles, `camera(keys)`, `flou()` (whip blur) and `filmer({ dur, scene })`, which exposes the page contract of `core/render`.
- `film.js`: the demo's own scenes. Write a new one for each film.
- `son.py`: foley, voice chain, balance, silences, protected words. `mix.py`: the demo's own score and cues.
- `tools/timeline.py` (voice starts and subtitles), `tools/check_fr.py` (French transcription check), `tools/fonts.sh`.

A minimal `film.js`:

```js
const cam = camera([[0, 0, 400, .9], [6, 0, 700, 1.2]]);            // [t, x, y, zoom]
filmer({ dur: 6, scene(t) {
  const c = cam(t); objectif(c); out(versEcran(c));
  silhouette(); const r = room(-300, 300, 600, 420, C.teal);
  plaque(-280, 322, 'REIN', null, { n: 1, size: 56 }); worker(60, r.fl, { s: 1.8, cap: C.sun, front: [120, 10] });
  out('</g>');
} });
```

## 13. Variation space

Free for each film: the substance, the metaphor, the stations, the opening, the signature shot, the route through the body, the rhythm of the music, the neighbours' setting.

Fixed: the hospital blue, the three spot colours and their jobs, the figures, the French signs, the tickets, the medical rules, the hospital sign at the end.

---

How the demo was made: [DEMO.md](DEMO.md). Read it after your treatment exists.
