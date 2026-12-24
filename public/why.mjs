// What happened, outcome by outcome: « change:outcome | English | French ». Where a line is missing, the change's own name in changes.mjs is right for every outcome.
import { CHANGES, AT } from './changes.mjs';
const LINES = `vowels:west|Long and short vowels merge two by two: seven are left|Longues et brèves se confondent deux à deux : il en reste sept
vowels:sard|Every long vowel merges with its short one: five are left|Chaque voyelle longue rejoint sa brève : il en reste cinq
vowels:east|Long and short vowels merge: six are left|Longues et brèves se confondent : il en reste six
vowels:sic|Long e joins i, long o joins u: five vowels are left|E long rejoint i, o long rejoint u : il reste cinq voyelles
hiatus:i|e before another vowel closes to i|e devant une autre voyelle se ferme en i
hiatus:j|e before another vowel becomes y|e devant une autre voyelle devient y
prosthesis:e|A small e leans in before st, sp and sc|Un petit e s’appuie devant st, sp et sc
prosthesis:i|A small i leans in before st, sp and sc|Un petit i s’appuie devant st, sp et sc
infinitive:er|The ending of the verb loses its last e|La fin du verbe perd son dernier e
infinitive:short|The ending of the verb loses its r|La fin du verbe perd son r
infinitive:shortar|The ending of the verb loses its r|La fin du verbe perd son r
kF:C|c before e and i becomes ch|c devant e et i devient tch
kF:c|c before e and i becomes ts|c devant e et i devient ts
kF:S|c before e and i becomes sh|c devant e et i devient ch
kF:K|c before e and i moves forward in the mouth|c devant e et i avance dans la bouche
gF:J|g before e and i becomes j, as in jam|g devant e et i devient dj
gF:j|g before e and i becomes y|g devant e et i devient y
gF:none|g before e and i vanishes|g devant e et i disparaît
gF:q|g before e and i becomes dz|g devant e et i devient dz
gFV:none|Between vowels, g before e and i vanishes|Entre voyelles, g devant e et i disparaît
gFV:JJ|Between vowels, g before e and i becomes a long j, as in jam|Entre voyelles, g devant e et i devient un dj long
gFV:J|Between vowels, g before e and i becomes j, as in jam|Entre voyelles, g devant e et i devient dj
gFV:j|Between vowels, g before e and i becomes y|Entre voyelles, g devant e et i devient y
gFV:q|Between vowels, g before e and i becomes dz|Entre voyelles, g devant e et i devient dz
j0:J|The first i of a word becomes j, as in jam|Le premier i du mot devient dj
j0:q|The first i of a word becomes dz|Le premier i du mot devient dz
j0:Z|The first i of a word becomes zh|Le premier i du mot devient j
j0:none|The first i of a word vanishes|Le premier i du mot disparaît
nkt:nt|nct loses its c|nct perd son c
nkt:jnt|The c of nct melts into i|Le c de nct se fond en i
nkt:nC|nct melts into nch|nct se fond en ntch
nkt:mt|nct becomes mt|nct devient mt
kt:tt|ct becomes tt|ct devient tt
kt:jt|c before t melts into i|c devant t se fond en i
kt:pt|ct becomes pt|ct devient pt
kt:t|c before t drops out|c devant t tombe
kt:ft|ct becomes ft|ct devient ft
ks:ss|x becomes ss|x devient ss
ks:js|x becomes is|x devient is
ks:jS|x becomes ish|x devient ich
ks:S|x becomes sh|x devient ch
ks:SS|x becomes a long sh|x devient un ch long
ks:ps|x becomes ps|x devient ps
ks:fS|x becomes fsh|x devient fch
gn:N|gn melts into one sound, ny|gn se fond en un seul son, comme dans agneau
gn:NN|gn melts into one long sound, ny|gn se fond en un seul son long, comme dans agneau
gn:mn|gn becomes mn|gn devient mn
gn:nn|gn becomes nn|gn devient nn
gn:jn|g before n melts into i|g devant n se fond en i
pt:tt|pt becomes tt|pt devient tt
pt:ft|pt becomes ft|pt devient ft
mn:nn|mn becomes nn|mn devient nn
mn:n|mn becomes n|mn devient n
mn:mm|mn becomes mm|mn devient mm
mn:N|mn melts into one sound, ny|mn se fond en un seul son, comme dans agneau
mn:wn|m before n becomes u|m devant n devient ou
nd:n|nd softens to n|nd s’adoucit en n
gr:jr|Between vowels, g before r melts into i|Entre voyelles, g devant r se fond en i
gr:r|Between vowels, g before r vanishes|Entre voyelles, g devant r disparaît
klV:L|Between vowels, cl melts into ly|Entre voyelles, cl se fond en un l mouillé
klV:kkj|Between vowels, cl becomes a long k and y|Entre voyelles, cl devient un k long et un y
klV:CC|Between vowels, cl becomes a long ch|Entre voyelles, cl devient un tch long
klV:J|Between vowels, cl becomes j, as in jam|Entre voyelles, cl devient dj
klV:Z|Between vowels, cl becomes zh|Entre voyelles, cl devient j
klV:j|Between vowels, cl becomes y|Entre voyelles, cl devient y
kw:k|qu loses its u|qu perd son u
kw:kwa|qu loses its u, except before a|qu perd son u, sauf devant a
kw:p|qu becomes p before a|qu devient p devant a
kw:bb|qu becomes a long b|qu devient un b long
E:open|Short e under stress breaks in two when nothing closes its syllable|e bref accentué se brise en deux quand rien ne ferme sa syllabe
E:openpal|Short e under stress breaks in two when its syllable is open, or before a soft consonant|e bref accentué se brise en deux en syllabe ouverte, ou devant une consonne mouillée
E:pal|Short e under stress breaks in two before a soft consonant|e bref accentué se brise en deux devant une consonne mouillée
E:e|Short e under stress closes and joins long e|e bref accentué se ferme et rejoint e long
O:open|Short o under stress breaks in two when nothing closes its syllable|o bref accentué se brise en deux quand rien ne ferme sa syllabe
O:openpal|Short o under stress breaks in two when its syllable is open, or before a soft consonant|o bref accentué se brise en deux en syllabe ouverte, ou devant une consonne mouillée
O:pal|Short o under stress breaks in two before a soft consonant|o bref accentué se brise en deux devant une consonne mouillée
O:o|Short o under stress closes and joins long o|o bref accentué se ferme et rejoint o long
eo:ei|Long e and o under stress become ei and ou|e et o longs accentués deviennent éï et oou
eo:ei0|Long e and o under stress become ei and ou|e et o longs accentués deviennent éï et oou
eo:aj|Long e and o under stress become ai and au|e et o longs accentués deviennent aï et aou
lenB:none|Between vowels, v vanishes|Entre voyelles, v disparaît
lenB:bb|Between vowels, v hardens to a long b|Entre voyelles, v durcit en un b long
lenG:none|Between vowels, g vanishes|Entre voyelles, g disparaît
lenG:j|Between vowels, g melts into i|Entre voyelles, g se fond en i
lenG:G|Between vowels, g softens|Entre voyelles, g s’adoucit
lenG:v|Between vowels, g becomes v|Entre voyelles, g devient v
lenK:g|Between vowels, c becomes g|Entre voyelles, c devient g
lenK:G|Between vowels, c becomes a soft g|Entre voyelles, c devient un g adouci
lenK:j|Between vowels, c melts into i|Entre voyelles, c se fond en i
lenK:none|Between vowels, c weakens and vanishes|Entre voyelles, c s’affaiblit et disparaît
lenD:D|Between vowels, d softens to the th of this|Entre voyelles, d s’adoucit, comme le th anglais de this
lenD:none|Between vowels, d vanishes|Entre voyelles, d disparaît
lenD:z|Between vowels, d becomes z|Entre voyelles, d devient z
lenD:r|Between vowels, d becomes r|Entre voyelles, d devient r
lenP:b|Between vowels, p becomes b|Entre voyelles, p devient b
lenP:B|Between vowels, p becomes b, then v|Entre voyelles, p devient b, puis v
lenT:d|Between vowels, t becomes d|Entre voyelles, t devient d
lenT:D|Between vowels, t becomes a soft d|Entre voyelles, t devient un d adouci
lenT:none|Between vowels, t becomes d, then vanishes|Entre voyelles, t devient d, puis disparaît
lenS:z|Between vowels, s becomes z|Entre voyelles, s devient z
ka:C|c and g before a become ch and j|c et g devant a deviennent tch et dj
ka:c|c and g before a become ts and dz|c et g devant a deviennent ts et dz
ka:K|c and g before a move forward in the mouth|c et g devant a avancent dans la bouche
a:E|Stressed a becomes e|a accentué devient è
a:e|Stressed a becomes e|a accentué devient é
a:all|Stressed a becomes e|a accentué devient è
a:ar|Stressed a becomes e before r|a accentué devient è devant r
a:O|Stressed a becomes o|a accentué devient o
a:o|Stressed a becomes o|a accentué devient o
aw:O|au closes to o|au se ferme en o
aw:o|au closes to o|au se ferme en o
aw:ow|au becomes ou|au devient oou
aw:av|au becomes av|au devient av
aj:ej|ai becomes ei|aï devient éï
aj:e|ai closes to e|aï se ferme en é
aj:E|ai closes to e|aï se ferme en è
aj:a|ai loses its i|aï perd son i
oj:uj|oi becomes ui|oï devient ouï
oj:u|oi closes to u|oï se ferme en ou
oj:i|oi and ei close to i|oï et éï se ferment en i
oj:hi|oi becomes the ui of French nuit|oï devient ui
jt:C|it melts into ch|it se fond en tch
jt:t|i before t vanishes|i devant t disparaît
ll:dd|Double l becomes double d, tongue curled back|Le double l devient un double d, langue retournée
ll:r|Double l becomes r|Le double l devient r
e#:none|The last e falls silent|Le dernier e s’éteint
e#:i|The last e closes to i|Le dernier e se ferme en i
e#:iber|The last e falls silent after l, n, r, s and d|Le dernier e s’éteint après l, n, r, s et d
e#:@|The last e is half swallowed|Le dernier e est à demi avalé
o#:o|The last u opens to o|Le dernier u s’ouvre en o
o#:u|The last o closes to u|Le dernier o se ferme en ou
o#:none|The last o falls silent|Le dernier o s’éteint
o#:@|The last o is half swallowed|Le dernier o est à demi avalé
i#:none|The last i falls silent|Le dernier i s’éteint
i#:@|The last i is half swallowed|Le dernier i est à demi avalé
a#:@|The last a is half swallowed|Le dernier a est à demi avalé
a#:O|The last a rounds to o|Le dernier a s’arrondit en o
a#:o|The last a rounds to o|Le dernier a s’arrondit en o
a#:e|The last a becomes e|Le dernier a devient é
a#:none|The last a falls silent|Le dernier a s’éteint
lV:r|Between vowels, l becomes r|Entre voyelles, l devient r
lV:none|Between vowels, l vanishes|Entre voyelles, l disparaît
nV:none|Between vowels, n vanishes|Entre voyelles, n disparaît
nV:r|Between vowels, n becomes r|Entre voyelles, n devient r
nV:port|Between vowels, n passes into the vowel and vanishes|Entre voyelles, n passe dans la voyelle et disparaît
s#:none|The last s falls silent|Le dernier s s’éteint
s#:j|The last s becomes i|Le dernier s devient i
u:y|u moves to the front of the mouth, as in French lune|ou avance dans la bouche : c’est le u de lune
u:y0|u moves to the front of the mouth, as in French lune|ou avance dans la bouche : c’est le u de lune
u:i|u moves forward until it is an i|ou avance dans la bouche jusqu’à devenir i
ej:oj|The double vowel ei becomes oi|La diphtongue éï devient oï
ej:aj|The double vowel ei becomes ai|La diphtongue éï devient aï
ej:e|The double vowel ei closes to e|La diphtongue éï se ferme en é
ej:E|The double vowel ei closes to e|La diphtongue éï se ferme en è
ej:i|The double vowel ei closes to i|La diphtongue éï se ferme en i
wE:wa|The double vowel oi ends as wa|La diphtongue oi finit en oua
ow:2|The double vowel ou becomes the eu of French feu|La diphtongue oou devient eu
ow:o|The double vowel ou closes to o|La diphtongue oou se ferme en o
ow:u|The double vowel ou closes to u|La diphtongue oou se ferme en ou
wO:2|uo becomes the eu of French feu|ouo devient eu
wO:9|uo becomes the eu of French neuf|ouo devient eu, comme dans neuf
wO:wE|uo becomes ue|ouo devient oué
wO:wa|uo becomes ua|ouo devient oua
wO:O|uo closes to o|ouo se ferme en o
wO:o|uo closes to o|ouo se ferme en o
wO:u|uo closes to u|ouo se ferme en ou
jE:E|ie closes to e|ié se ferme en è
jE:i|ie closes to i|ié se ferme en i
jE:ja|ie becomes ia|ié devient ia
c:s|ts simplifies to s|ts se simplifie en s
c:T|ts becomes the th of think|ts devient le th anglais de think
c:S|ts becomes sh|ts devient ch
q:z|dz simplifies to z|dz se simplifie en z
q:T|dz becomes the th of think|dz devient le th anglais de think
q:d|dz simplifies to d|dz se simplifie en d
C:S|ch becomes sh|tch devient ch
C:s|ch becomes s|tch devient s
C:c|ch becomes ts|tch devient ts
J:Z|The j of jam becomes zh, as in French jour|dj devient j
J:z|The j of jam becomes z|dj devient z
J:x|The j of jam moves to the back of the mouth: the Spanish j|dj recule jusqu’au fond de la bouche : c’est la jota
J:S|The j of jam becomes sh|dj devient ch
S:x|sh moves to the back of the mouth: the Spanish j|ch recule jusqu’au fond de la bouche : c’est la jota
f:h|f fades to a breath|f n’est plus qu’un souffle
f:none|f fades away|f disparaît
B:v|The softened b settles as v|Le b adouci se fixe en v
B:b|The softened b settles as b|Le b adouci se fixe en b
B:w|v keeps its Roman sound, w|v garde sa valeur romaine, ou
B:ww|v keeps its Roman sound, w|v garde sa valeur romaine, ou
lC:w|l before a consonant becomes u|l devant une consonne devient ou
lC:r|l before a consonant becomes r|l devant une consonne devient r
lC:none|l before a consonant vanishes|l devant une consonne disparaît
lC:j|l before a consonant becomes i|l devant une consonne devient i
n#:none|The last n falls silent|Le dernier n s’éteint
d#:none|The last d or t falls silent|Le dernier d ou t s’éteint
r#:none|The last r falls silent|Le dernier r s’éteint
sC:none|s before a consonant falls silent|s devant une consonne s’éteint
sC:S|s before a consonant becomes sh|s devant une consonne devient ch
sC:h|s before a consonant fades to a breath|s devant une consonne n’est plus qu’un souffle
LJ:j|ly loosens to y|Le l mouillé se relâche en y
LJ:l|ly becomes a plain l|Le l mouillé redevient un simple l
LJ:J|ly becomes j, as in jam|Le l mouillé devient dj
nasal:french|Vowels before n go through the nose, and n vanishes|Les voyelles devant n passent par le nez, et n disparaît
nasal:port|Vowels before n go through the nose, and n vanishes|Les voyelles devant n passent par le nez, et n disparaît
o#:n|The last u opens to o|Le dernier u s’ouvre en o
e#:l|The last e falls silent after l, n and r|Le dernier e s’éteint après l, n et r
final:e|The last e falls silent|Le dernier e s’éteint
final:@|The last vowel falls silent|La dernière voyelle s’éteint
B:vb|The softened b settles as v, or b after a consonant|Le b adouci se fixe en v, ou en b après une consonne
B:bv|The softened b settles as b, or v between vowels|Le b adouci se fixe en b, ou en v entre voyelles
kw:kwk|qu loses its u before e and i, and softens to gu between vowels|qu perd son u devant e et i, et s’adoucit en gu entre voyelles
J:j|The j of jam loosens to y|dj se relâche en y
r#:er|The last r falls silent after e|Le dernier r s’éteint après e
r#:all|The last r falls silent|Le dernier r s’éteint
pl:pj|The first pl of a word becomes py|Le premier pl du mot devient pi
pl:kj|The first pl of a word becomes ky|Le premier pl du mot devient ki
pl:L|The first pl of a word melts into ly|Le premier pl du mot se fond en l mouillé
pl:C|The first pl of a word becomes ch|Le premier pl du mot devient tch
pl:pr|The first pl of a word becomes pr|Le premier pl du mot devient pr
kl:kj|cl and gl at the start of a word become ky and gy|cl et gl au début du mot deviennent ki et gui
kl:C|cl and gl at the start of a word become ch and j|cl et gl au début du mot deviennent tch et dj
kl:L|cl at the start of a word melts into ly|cl au début du mot se fond en l mouillé
fl:fj|fl at the start of a word becomes fy|fl au début du mot devient fi
fl:S|fl at the start of a word becomes sh|fl au début du mot devient ch
fl:C|fl at the start of a word becomes ch|fl au début du mot devient tch
r:R|r slides down to the throat|r descend dans la gorge`;
const MAP = new Map(LINES.split('\n').map(l => { const [id, en, fr] = l.split('|'); return [id, { en, fr }]; }));
/** The reason for a step: { change, key } → « ct becomes tt ». */
export const why = (change, key, lang) => (MAP.get(CHANGES[change].name + ':' + key) ?? CHANGES[change])[lang];
/** For the tests: lines about a change or an outcome that does not exist. */
export const strays = () => [...MAP.keys()].filter(id => { const at = id.lastIndexOf(':'), i = AT[id.slice(0, at)]; return i === undefined || !CHANGES[i].outcomes[id.slice(at + 1)]; });
