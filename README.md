# French Lessons

French lessons for Years 2 to 8 on the iPad, for one pupil or a whole class. Each year has a starter week or term groups (Michaelmas, Lent, Summer), and Years 4 and 5 have extra topics.

- `js/data-<group>.js` holds the lessons: words, sentences, questions, answers and teacher notes. Edit these to change a lesson. Groups are named by year and term: `y5l` is Year 5 Lent, `y5m` Michaelmas, `y5s` Summer, `y5x` extra topics and `y6` a starter week.
- `js/more.js` is the list of extra words on each help sheet.
- `js/tasks.js`, `js/games.js` and `js/ludus-games.js` are the activities.
- `js/map.js` is the road to Paris and its stories. `js/app.js` is the pages, help sheet, teacher mode and printing.
- `window.READY` in `index.html` sets how many lessons of each group are live.
- `audio/` holds the recordings and sound effects, listed in `js/audio-map.js`. The iPad's own French voice reads anything without a recording. `img/` holds the pictures.

Open teacher mode with the padlock at the top right.

To publish: **Settings → Pages → Deploy from a branch → main → / (root)**. Every push first saves the live version to a `backup/` branch.

## Voices

Recordings come from ElevenLabs and from two free voices: Siwis, through [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0; trained in part on the SIWIS database, CC BY 4.0), and Pierre, from the [Piper](https://github.com/rhasspy/piper) `fr_FR-upmc-medium` voice, trained on [upmc-pierre-data](https://github.com/marytts/upmc-pierre-data) (CC BY-SA 4.0).
