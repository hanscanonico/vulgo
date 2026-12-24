# Vulgo

How would they say "night" in York, if its Latin had lived? <https://vulgo.vantage-ledger.com>

One language was once spoken from Hadrian's Wall to the edge of the Sahara. It became dozens: Spanish, French, Romanian and the rest. Others died before anyone wrote them down, in York, Carthage, Cologne, Budapest. Vulgo works them out. Type a word and pull time forward: ink runs along the Roman roads, then separates into the colours of today's languages as the word changes from town to town. The lost towns tell a fable aloud, and in a game you wake up in an inn and have to say where you are from what people around you say.

A form with an asterisk is a guess, as linguists write it. The page [How right is it?](https://vulgo.vantage-ledger.com/en/how) hides a living language, guesses it back from its neighbours and compares, word by word, failures included.

## How it works

- **A word of Latin** (`public/latin.mjs`): the spelling with its long vowels becomes sounds, one sign each, as people said them around the year 100.
- **123 changes, in order** (`public/changes.mjs`, applied by `public/grow.mjs`): each is a sound change with a year, and several outcomes that all happened somewhere. The ct of *noctem* became tt in Rome, ch in Spain, it in Portugal, pt in Romania. A place is one outcome for each change, so any word can be grown anywhere, in the visitor's browser.
- **28 recorded languages** (`public/model.json`, made by `tools/fit.mjs` and `tools/model.mjs`): for each, the outcomes that explain the most words of Wiktionary.
- **Everywhere else** (`public/places.mjs`, `tools/regions.mjs`): for each change, the outcome that would hurt the neighbours least, near ones counting more. Words that Welsh, Berber, Basque or Albanian borrowed overrule the neighbours. After the date when a town's Latin was last heard, its ink dries.
- **The map** (`public/map/`): 459 Roman towns and the roads between them. WebGL 2 draws the ink. Its colour is made of three pigments, and says how far the Latin of a place has moved, and in which direction.
- **The voice** (`voice/`): the Kokoro model reads the phonetic signs in a blend of Italian, Spanish, French and Portuguese voices, the closest counting more. `server/voice.mjs` keeps every reading, so nothing is read twice.
- **Whole sentences** (`public/speech.mjs`, `public/tale.mjs`, `public/inn.mjs`): the words go through the town's own changes. The smallest ones, *the* or *with*, come from the nearest recorded language, because no rule foretells them.

What is simplified, and what to doubt, is on the page itself. The design is in [docs/PLAN.md](docs/PLAN.md).

## Running it

Node 24, no packages.

```sh
node server/serve.mjs 8080          # the site, without its voice
node --test tests/unit.test.mjs     # the parts
node tests/page.mjs chromium        # the site in a browser (needs playwright-core, see PLAYWRIGHT_CORE in the file)
node tools/measure.mjs              # how right the engine is
```

The voice is a container of its own: `voice/model.sh <folder>` fetches the model, `docker build voice` makes the image, and `VOICE=http://… node server/serve.mjs` uses it. `host/setup` installs both, with a timer that keeps them up to date.

To change a rule, edit `public/changes.mjs`, then, in this order: `tools/fit.mjs`, `tools/model.mjs`, `tools/fit.mjs settle/0/1`, `tools/fit.mjs join`, `tools/model.mjs`, `tools/data.mjs`, `tools/how.mjs`. The tests refuse files that are not what the tools give.

## Where things come from

- Words and their descendants (`data/words.json`, `data/gloss*`, `data/said-fr.json`): [Wiktionary](https://en.wiktionary.org/), read through [kaikki.org](https://kaikki.org/). These files are under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), like Wiktionary.
- Roman roads: [Itiner-e](https://zenodo.org/records/24134851), and [travel times](https://zenodo.org/records/24136590) between places, CC BY 4.0. Roman towns: [Pleiades](https://pleiades.stoa.org/), CC BY 3.0. Coasts: [Natural Earth](https://www.naturalearthdata.com/), public domain.
- The voice: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M), Apache 2.0, in its [ONNX form](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX).
- Letters: [Junicode](https://github.com/psb1558/Junicode-font) by Peter S. Baker, SIL Open Font License 1.1 (`public/type/`).
- What is known of each lost Latin: the articles listed at the foot of the page How right is it?
