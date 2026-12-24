# Vulgo: the Latin of everywhere

One language was once spoken from Hadrian's Wall to the edge of the Sahara. It became dozens. Some are alive (Spanish,
French, Romanian…). Others died without anyone writing them down: the Latin of York, of Carthage, of Trier, of Budapest.
Vulgo grows them back. Pull time forward and watch one language come apart over the whole Empire; stop anywhere, read what
people said there, hear it, and see how each word came to sound like that.

*Vulgo* is what old books put before the everyday name of a thing or a town: "Lutetia, vulgo Paris".

Design of record. What is built differs from it only where this file says so.

## What a visitor can do

1. **The map.** Filter paper, a drop of purple ink on Rome. The ink runs along the Roman roads and soaks the Empire. In the
   year 100 every town says the same word in the same purple. Pull time forward: the words change letter by letter and the
   ink separates, as inks do on filter paper. The colour of a place is how far, and in which direction, its Latin has moved.
2. **Any word.** Type it in English, French or any Romance language: the whole map says it. A word Latin never had is taken
   as if the legions had brought it.
3. **A place.** Touch the map anywhere. The town's name as its own Latin would have it; the word's journey, change by change,
   with the year and the reason; what is known of the Latin of that place and when it was last heard; its nearest living
   relatives. A button says it aloud.
4. **The tale.** "The North Wind and the Sun" is the text phoneticians have recorded in hundreds of languages for a century.
   Here the lost ones tell it, aloud, with the words underneath.
5. **The inn.** You wake up in an inn somewhere in the Empire. People around you speak. Put your finger on the map. Then the
   ink shows everywhere those words would have been at home. The same inn for everybody each day.
6. **How right is it?** Pretend that Catalan had died: hide it, let the engine guess it from its neighbours, and compare with
   the real one, word by word. The measures for all of them, with the failures.

## Honesty

- Linguists put an asterisk before a word nobody ever wrote down. So do we: **everything with an asterisk is a guess**.
- Living and recorded languages show their real words, from Wiktionary; the engine's own guess stands beside them.
- Latin died in Britain, Africa, the Rhineland, Pannonia. After the date it was last heard the ink there dries to a ghost.
  "Had it lived" is a game with rules, and the page says so: only changes that did happen somewhere else are used, and what
  Welsh, Berber or German borrowed comes first where it shows something.
- East of the line that Jireček drew, people spoke Greek, Coptic, Aramaic; Latin was the language of the army and the law.
  The map leaves that half as bare paper and says why.
- One year per change for the whole Empire, then a delay with distance, is a simplification. So is one Latin per place.
- Figures, on 28 varieties and the 200 commonest words of each (`data/how.json`): a language's own rules give 88.6 % of the
  sounds and 54.4 % of the words exactly; hidden and guessed from its neighbours, 78.6 % and 24.9 %; plain Latin, unchanged,
  68.9 % and 9.8 %. Italian, Corsican and Sardinian do better as plain Latin than guessed. The site publishes these figures, and
  a test refuses any that are not those of the engine it runs.
- A negative result worth telling: days of travel by road and sea predict a hidden language no better than plain kilometres.

## The engine

- `latin`: spelling with long marks → sounds → the spoken Latin of about the year 100 to 200, the same everywhere.
- `changes`: 123 ordered switches. Each is a sound change with several outcomes that really happened somewhere, and a
  year. A place is one choice per switch. A word goes through all of them in well under a tenth of a millisecond, so
  everything is grown in the visitor's browser.
- The choices of 28 recorded varieties are fitted on Wiktionary's descendants of about 4,900 Latin words. Where the 400
  commonest words of a language leave two outcomes even, what every grammar states decides, then the neighbours.
- Any other point: for each switch, the choice that would hurt the neighbours least, near ones counting more; borrowed words
  overrule.
- When: a change starts where it belongs and reaches other places later, so borders move across the map.
- Colour: every change pulls the ink a little along one of three directions, the principal axes of the switches.

## What was built otherwise

- Touching the map picks the nearest of 459 Roman towns, not any point.
- The tale is cut down to words that Latin left nearly everywhere. The smallest words of the tale and of the inn (*the*, *with*)
  are those of the nearest recorded language: no rule foretells them.
- A town's page gives the road from Rome and the word in every town on the way, instead of its nearest living relatives.
- Ordinary spelling hides whether a stressed e or o is open in eleven of the languages. There the engine is not held to it.

## The voice

Kokoro (Apache 2.0) speaks phonetic symbols. Its Italian, Spanish, French and Portuguese voices are mixed according to how
close the place is to each. It runs on our own machine, says only what the engine produced, and every sentence is made once
and kept. A phoneme recogniser checks that the voice says what is written.

## Looks

Ink on filter paper, and the scholar's page. The paper is a cool white. One ink, Tyrian purple, made of three pigments that
separate: blue, red, ochre. Ink piles up where it stops, so coasts and language borders draw themselves. One typeface,
**Junicode**, made for the study of old languages after the Oxford type of Hickes's *Thesaurus* (1703–05); it has every
phonetic sign. Nothing else shouts: no cards, no capitals, no second accent.

## Machine

Node without dependencies for the site; a small Python container for the voice, never reachable from outside. Both on our own
server behind the tunnel, at vulgo.vantage-ledger.com. PostHog without cookies. English and French.
