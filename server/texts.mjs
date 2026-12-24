// Everything the pages say, in English and French. What the map itself needs is in public/ui.mjs.
import { TEXTS as UI, french } from '../public/ui.mjs';
export const LANGS = ['en', 'fr'];
export const PATHS = { en: { word: 'word', how: 'how', tale: 'tale', inn: 'inn' }, fr: { word: 'mot', how: 'methode', tale: 'conte', inn: 'auberge' } };
export const TEXTS = {
  en: {
    title: 'Vulgo, the Latin of everywhere', about: 'Pick a word and watch spoken Latin come apart, town by town, from the year 100 to today, including the places where it died out: York, Carthage, Cologne.',
    wordTitle: (f, m) => `${f}, “${m}”, in every town of Latin | Vulgo`, wordAbout: (f, m, list) => `How ${f}, the Latin word for “${m}”, came to be said in 459 towns: ${list}. And how it would sound in York, Carthage or Cologne.`,
    nav: { tale: 'The tale', inn: 'The inn', how: 'How right is it?' },
    tale: {
      title: 'The North Wind and the Sun', page: n => `The North Wind and the Sun, told in the Latin of ${n} | Vulgo`, short: n => `Aesop’s fable in the Latin of ${n}, written and read aloud, as if it had gone on being spoken until today.`,
      lost: n => `As people would tell it in ${n} today, if their Latin had lived.`, living: (n, l) => `As the rules alone would tell it in ${n}. The real ${l} differs, and people there can say where.`,
      listen: 'Listen to the tale', stop: 'Stop', line: n => `Listen to line ${n}`, away: 'The voice does not answer. Try again in a minute.', map: n => `See ${n} on the map`,
      elsewhere: 'Where Latin died out', elsewhereNote: 'The same tale, in Latins that nobody speaks any more.', judge: 'Where it can be checked', judgeNote: 'The same rules, in places that still speak a child of Latin. The mistakes you hear here are the kind to expect above.',
      why: 'Where this text comes from', about: small => ['For more than a century, phoneticians have used this fable of Aesop’s to compare languages. The <a href="https://atlas.lisn.upsaclay.fr/">sound atlas of the regional languages of France</a> has it in living dialects, a click away from each other on a map.', 'Here it is cut down to words that Latin left almost everywhere. Each goes through the changes of the place, one after the other, and takes the colour it has on the map.', `The very small words, like <i>the</i> or <i>with</i>, wear down in ways no rule foretells. They are borrowed from the nearest recorded language, here ${small}. So is the choice between two Latin words, such as <i>plūs</i> or <i>magis</i> for “more”.`, 'The voice is a computer’s. It blends Italian, Spanish, French and Portuguese voices, more of the nearer ones, and reads the phonetic signs as they come.'],
    }, other: 'Français', skip: 'Skip to the word',
    inn: {
      title: 'The inn', page: 'The inn: where are you, by the way they talk? | Vulgo', about: 'You wake up somewhere in the old Empire, and Latin never died there. Listen to the people and find the place on the map. A new inn every day.',
      wake: 'You wake up somewhere in the old Empire, today, and Latin never died there. Listen to the people. Where are you?', same: d => `The same inn for everyone on ${d}.`, other: 'An inn picked at random. Send its address to a friend to compare.',
      line: n => `Listen to line ${n}`, more: 'Hear another line', map: 'Map of the old Empire. Arrow keys move it, plus and minus zoom, Enter puts your pin in the middle.', touch: 'Touch the map where you think you are.', pinned: 'You can still move the pin.', here: 'I am here',
      heard: ['You heard one line.', 'You heard two lines.', 'You heard three lines.', 'You heard all four lines.'], off: 'You were {km} km away.', near: 'You found it, {km} km away.', clue: 'The best clue was {word}, “{mean}”: {n} towns out of {all} would say it like that.', only: 'The best clue was {word}, “{mean}”: no other town would say it like that.', ink: 'The darker the ink, the closer people there would sound to what you heard.', again: 'Another inn', share: 'Copy my result', copied: 'Copied', mapOf: '{town} on the map', taleOf: 'The tale in {town}', away: 'The voice does not answer. You can still read the lines.', broken: 'That did not load. Try again.',
      shared: 'Vulgo, the inn of {day}: {km} km away. {lines}', sharedOther: 'Vulgo, an inn at random: {km} km away. {lines}',
    },
    ui: UI.en,
    regions: {
      britain: ['British Latin', 'A stone cut in west Wales in the 500s is written in the everyday Latin of its time. By about 700 nobody spoke it any more. Welsh still uses its words, with the hard c they had: *eglwys*, church, from *ecclēsia*.'],
      africa: ['African Latin', 'Augustine wrote that people here did not hear the difference between long and short vowels. In the 1100s the geographer al-Idrisi still found most of Gafsa speaking “the Latin-African tongue”. Scholars put its end anywhere from the 11th century to the late 15th. Its vowels were those of Sardinian.'],
      mauretania: ['The Latin of Mauretania', 'Rome lost Volubilis, in today’s Morocco, around 285. Inscriptions from the 500s and 600s show that people there still had Latin names. When they stopped speaking the language, no source says.'],
      rhine: ['Latin on the Rhine', 'Cologne fell to the Franks in 462. No source says when its people gave up Latin. German took words from them early, while c was still hard: *Keller*, cellar, from *cellārium*, and *Kirsche*, cherry, from *ceresia*.'],
      moselle: ['Moselle Romance', 'Around Trier a language of the French kind outlived the Empire by centuries. Place names show it until the 11th century at least, and one scholar believes that some farmers near Trier still spoke it in the early 1200s.'],
      alemannia: ['Between two Latins', 'Settlers who spoke Alemannic, a kind of German, began to cross the Rhine around 406, and over the centuries the people here took up their language. Latin went on to the west as Francoprovençal, and in the mountains to the east as Romansh.'],
      decumates: ['Beyond the Rhine', 'Rome held this corner of Germany for less than two centuries, and gave it up between about 260 and 300. If Latin lingered in some village, nobody wrote it down.'],
      raetia: ['Alpine Latin', 'In the early Middle Ages the Latin of the Alps was spoken as far north as Lake Constance. By the 12th century German had taken over there. Romansh, in the Swiss valleys, is what remains.'],
      noricum: ['The Latin of Noricum', 'The life of Saint Severinus, written in 511, calls the townspeople here Romans, from Salzburg to the Danube. What they spoke after that, and until when, nobody recorded.'],
      pannonia: ['Latin on the Danube', 'By 401 people were leaving Pannonia in large numbers, and in 433 the Empire gave it up. After the 5th century only scattered groups still spoke Latin here.'],
      dalmatia: ['Dalmatian', 'In 1472 Dubrovnik still allowed its own Romance language in court. A cousin of it was spoken on the island of Krk, and the last man who knew it, Tuone Udaina, died in 1898. The forms here lean on what he remembered.'],
      veglia: ['Dalmatian', 'Tuone Udaina, the last person who could speak the language of Krk, died in 1898. A linguist had written down what he remembered, twenty years after he had last used it.'],
      albania: ['Latin on the Albanian coast', 'The towns on the road from Durrës spoke Latin for centuries. Albanian outlived it and is full of its words. *Luftë*, war, from *lucta*, shows what became of ct here.'],
      moesia: ['Balkan Latin', 'The emperor Justinian, born near Skopje around 482, called Latin his native tongue. It did not last in these towns, and no source says when it went. Romanian and Aromanian are the nearest kin.'],
      malta: ['Malta', 'Nobody is sure what the Maltese spoke before the raid of 870 emptied the island. Today’s Maltese came later, from the Arabic of Sicily. The form here only follows the neighbours.'],
      basque: ['Latin among the Basques', 'Basque was never replaced here. It borrowed Latin words early and kept their old sounds: *bake*, peace, from *pācem*, still has a hard c.'],
      andalus: ['Two Latins, one after the other', 'The south had a Romance language of its own, which faded under Muslim rule and was gone by about 1300. What is spoken here now came down from the north of the peninsula.'],
    },
  },
  fr: {
    title: 'Vulgo, le latin de partout', about: 'Choisissez un mot et regardez le latin parlé se défaire, ville par ville, de l’an 100 à aujourd’hui, jusque dans les lieux où il s’est éteint : York, Carthage, Cologne.',
    wordTitle: (f, m) => `${f}, « ${m} », dans toutes les villes du latin | Vulgo`, wordAbout: (f, m, list) => `Comment ${f}, le mot latin pour « ${m} », a fini par se dire dans 459 villes : ${list}. Et comment il sonnerait à York, à Carthage ou à Cologne.`,
    nav: { tale: 'Le conte', inn: 'L’auberge', how: 'Est-ce juste ?' },
    tale: {
      title: 'La bise et le soleil', page: n => `La bise et le soleil, dans le latin de ${n} | Vulgo`, short: n => `La fable d’Ésope dans le latin de ${n}, écrite et lue à voix haute, comme si on n’avait jamais cessé de le parler.`,
      lost: n => `Comme on la raconterait aujourd’hui à ${n}, si son latin avait vécu.`, living: (n, l) => `Comme les règles seules la raconteraient à ${n}. Le vrai ${l} est différent, et les gens de là-bas peuvent dire où.`,
      listen: 'Écouter la fable', stop: 'Arrêter', line: n => `Écouter la ligne ${n}`, away: 'La voix ne répond pas. Réessayez dans une minute.', map: n => `Voir ${n} sur la carte`,
      elsewhere: 'Là où le latin s’est éteint', elsewhereNote: 'La même fable, dans des latins que plus personne ne parle.', judge: 'Là où l’on peut vérifier', judgeNote: 'Les mêmes règles, dans des lieux qui parlent encore un enfant du latin. Les fautes qu’on y entend sont du genre à attendre plus haut.',
      why: 'D’où vient ce texte', about: small => ['Depuis plus d’un siècle, les phonéticiens comparent les langues avec cette fable d’Ésope. L’<a href="https://atlas.lisn.upsaclay.fr/">atlas sonore des langues régionales de France</a> la donne dans des parlers vivants, à un clic l’un de l’autre sur une carte.', 'Elle est réduite ici à des mots que le latin a laissés presque partout. Chacun passe par les changements du lieu, l’un après l’autre, et prend la couleur qu’il a sur la carte.', `Les tout petits mots, comme <i>le</i> ou <i>avec</i>, s’usent d’une façon qu’aucune règle ne prévoit. Ils sont empruntés à la langue attestée la plus proche, ici : ${small}. Le choix entre deux mots latins aussi, par exemple <i>plūs</i> ou <i>magis</i> pour « plus ».`, 'La voix est celle d’un ordinateur. Elle mélange des voix italiennes, espagnoles, françaises et portugaises, les plus proches comptant davantage, et lit les signes phonétiques tels quels.'],
    }, other: 'English', skip: 'Aller au mot',
    inn: {
      title: 'L’auberge', page: 'L’auberge : où êtes-vous, à les entendre parler ? | Vulgo', about: 'Vous vous réveillez quelque part dans l’ancien Empire, où le latin n’est jamais mort. Écoutez les gens et trouvez l’endroit sur la carte. Une nouvelle auberge chaque jour.',
      wake: 'Vous vous réveillez quelque part dans l’ancien Empire, de nos jours, et le latin n’y est jamais mort. Écoutez les gens. Où êtes-vous ?', same: d => `La même auberge pour tout le monde, le ${d}.`, other: 'Une auberge tirée au hasard. Envoyez son adresse à quelqu’un pour comparer.',
      line: n => `Écouter la phrase ${n}`, more: 'Écouter une autre phrase', map: 'Carte de l’ancien Empire. Les flèches la déplacent, plus et moins changent l’échelle, Entrée pose votre épingle au milieu.', touch: 'Touchez la carte là où vous pensez être.', pinned: 'Vous pouvez encore déplacer l’épingle.', here: 'Je suis ici',
      heard: ['Vous avez écouté une phrase.', 'Vous avez écouté deux phrases.', 'Vous avez écouté trois phrases.', 'Vous avez écouté les quatre phrases.'], off: 'Vous étiez à {km} km.', near: 'Vous l’avez trouvée, à {km} km près.', clue: 'Le meilleur indice était {word}, « {mean} » : {n} villes sur {all} le diraient ainsi.', only: 'Le meilleur indice était {word}, « {mean} » : aucune autre ville ne le dirait ainsi.', ink: 'Plus l’encre est foncée, plus on y parlerait comme ce que vous avez entendu.', again: 'Une autre auberge', share: 'Copier mon résultat', copied: 'Copié', mapOf: '{town} sur la carte', taleOf: 'La fable à {town}', away: 'La voix ne répond pas. Vous pouvez toujours lire les phrases.', broken: 'Le chargement a échoué. Réessayez.',
      shared: 'Vulgo, l’auberge du {day} : à {km} km. {lines}', sharedOther: 'Vulgo, une auberge au hasard : à {km} km. {lines}',
    },
    ui: UI.fr,
    regions: {
      britain: ['Le latin de Bretagne', 'Une pierre gravée dans l’ouest du pays de Galles au VIᵉ siècle est écrite dans le latin de tous les jours. Vers 700, plus personne ne le parlait. Le gallois emploie encore ses mots, avec leur c dur : *eglwys*, l’église, vient d’*ecclēsia*.'],
      africa: ['Le latin d’Afrique', 'Augustin écrit que les gens d’ici n’entendaient pas la différence entre voyelles longues et brèves. Au XIIᵉ siècle, le géographe al-Idrissi trouve encore la plupart des habitants de Gafsa parlant « la langue latine d’Afrique ». Les savants placent sa fin entre le XIᵉ siècle et la fin du XVᵉ. Ses voyelles étaient celles du sarde.'],
      mauretania: ['Le latin de Maurétanie', 'Rome a perdu Volubilis, dans l’actuel Maroc, vers 285. Des inscriptions des VIᵉ et VIIᵉ siècles montrent que des habitants y portaient toujours des noms latins. Quand ont-ils cessé de parler la langue ? Aucune source ne le dit.'],
      rhine: ['Le latin du Rhin', 'Cologne est tombée aux mains des Francs en 462. Aucune source ne dit quand ses habitants ont abandonné le latin. L’allemand leur a pris des mots très tôt, quand le c était encore dur : *Keller*, la cave, de *cellārium*, et *Kirsche*, la cerise, de *ceresia*.'],
      moselle: ['Le roman de Moselle', 'Autour de Trèves, une langue du genre du français a survécu à l’Empire pendant des siècles. Les noms de lieux l’attestent au moins jusqu’au XIᵉ siècle, et un savant pense que quelques paysans la parlaient encore près de Trèves au début du XIIIᵉ.'],
      alemannia: ['Entre deux latins', 'Des colons qui parlaient l’alémanique, une sorte d’allemand, ont commencé à passer le Rhin vers 406, et au fil des siècles les gens d’ici ont pris leur langue. Le latin a continué à l’ouest, où il est devenu le francoprovençal, et dans les montagnes de l’est, où c’est le romanche.'],
      decumates: ['Au-delà du Rhin', 'Rome a tenu ce coin d’Allemagne moins de deux siècles et l’a abandonné entre 260 et 300 environ. Si le latin a traîné dans quelque village, personne ne l’a noté.'],
      raetia: ['Le latin des Alpes', 'Au début du Moyen Âge, le latin des Alpes se parlait jusqu’au lac de Constance. Au XIIᵉ siècle, l’allemand l’y avait remplacé. Le romanche, dans les vallées suisses, est ce qu’il en reste.'],
      noricum: ['Le latin du Norique', 'La vie de saint Séverin, écrite en 511, appelle Romains les habitants des villes d’ici, de Salzbourg au Danube. Ce qu’ils ont parlé ensuite, et jusqu’à quand, personne ne l’a noté.'],
      pannonia: ['Le latin du Danube', 'En 401, on quittait déjà la Pannonie en masse, et l’Empire l’a cédée en 433. Après le Vᵉ siècle, seuls des groupes épars y parlaient encore latin.'],
      dalmatia: ['Le dalmate', 'En 1472, Dubrovnik admettait encore sa propre langue romane devant ses tribunaux. Une langue cousine se parlait sur l’île de Krk, et le dernier homme à la connaître, Tuone Udaina, est mort en 1898. Les formes d’ici s’appuient sur ses souvenirs.'],
      veglia: ['Le dalmate', 'Tuone Udaina, la dernière personne à parler la langue de Krk, est mort en 1898. Un linguiste avait noté ce dont il se souvenait, vingt ans après qu’il eut cessé de s’en servir.'],
      albania: ['Le latin de la côte albanaise', 'Les villes de la route de Durrës ont parlé latin pendant des siècles. L’albanais lui a survécu et il est plein de ses mots. *Luftë*, la guerre, de *lucta*, montre ce que ct est devenu ici.'],
      moesia: ['Le latin des Balkans', 'L’empereur Justinien, né près de Skopje vers 482, disait du latin que c’était sa langue maternelle. Il n’a pas duré dans ces villes, et aucune source ne dit quand il a disparu. Le roumain et l’aroumain sont ses plus proches parents.'],
      malta: ['Malte', 'On ne sait pas au juste ce que parlaient les Maltais avant le raid de 870, qui a vidé l’île. Le maltais d’aujourd’hui est venu plus tard, de l’arabe de Sicile. La forme donnée ici suit seulement les voisins.'],
      basque: ['Le latin chez les Basques', 'Ici, le basque n’a jamais été remplacé. Il a emprunté très tôt des mots latins et leur a gardé leurs sons anciens : *bake*, la paix, de *pācem*, a toujours son c dur.'],
      andalus: ['Deux latins l’un après l’autre', 'Le sud avait sa propre langue romane. Elle s’est effacée sous le pouvoir musulman et avait disparu vers 1300. Ce qu’on parle ici aujourd’hui est descendu du nord de la péninsule.'],
    },
  },
};
TEXTS.fr = french(TEXTS.fr);
/** The towns that stand for each lost Latin in the list beside the map. */
export const LOST = ['York', 'Carthage', 'Volubilis', 'Cologne', 'Trier', 'Augsburg', 'Salzburg', 'Budapest', 'Split', 'Durrës', 'Skopje', 'Malta'];
export const TRY = ['nox', 'oculus', 'caballus', 'aqua', 'luna', 'castellum', 'lactis', 'octo', 'folia', 'vetulus'];
