// The sound changes that made the Romance languages, in the order they apply.
// Each is a switch: a name, the year it was well under way, what happened (English, French), then its known outcomes. A place is
// one outcome per switch; an outcome without a rule means that nothing happened there.
// A rule is « pattern > replacement », several rules are separated by « ; ». Signs and capital letters (V, A, P, F, Q): latin.mjs.
// A rule that starts with « ! » also moves the stress to where its replacement says.
import { pattern } from './latin.mjs';

const TABLE = String.raw`
b 200 | Between vowels, b softens and joins v | Entre voyelles, b s’adoucit et rejoint v
  v  (?<=V)b(?='?V) > B
  b
infinitive 350 | The ending of the verb wears down | La fin du verbe s’use
  keep     =$ >
  er       ! ere=$ > 'ere ; =$ >
  short    'ere=$ > e'a ; ([aeEiI])re=$ > $1 ; =$ >
  shortar  '([aiI])re=$ > '$1 ; =$ >
vowels 300 | Ten vowels become seven, six or five | Dix voyelles n’en font plus que sept, six ou cinq
  west  'I > 'e ; 'U > 'o ; (?<!')I > e ; (?<!')U(?!s?$) > o
  sard  'I > 'i ; 'e > 'E ; 'U > 'u ; 'o > 'O ; (?<!')I > i ; (?<!')U(?!s?$) > u
  east  'I > 'e ; 'U > 'u ; 'O > 'o ; (?<!')I > e ; (?<!')U(?!s?$) > u
  sic   '[Ie] > 'i ; '[Uo] > 'u ; (?<!')[Ie] > i ; (?<!')[Uo](?!s?$) > u
hiatus 300 | e before another vowel closes to i | e devant une autre voyelle se ferme en i
  no
  i   'e(?=[aou]$) > 'i ; 'E(?=[aou]s?$) > 'i
  j   'E(?=U|o|a) > j'E ; 'i(?=a|o|U) > 'i
prosthesis 350 | A small vowel leans in before st, sp and sc | Une petite voyelle vient soutenir st, sp et sc
  no
  e   ^s(?=[ptk]) > es
  i   ^s(?=[ptk]) > is
skF 450 | sc before e and i softens | sc devant e et i s’adoucit
  sk
  SS  s[kt]j > SS ; sk(?=F) > SS
  js  s[kt]j > jss ; sk(?=F) > jss
  jS  s[kt]j > jS ; sk(?=F) > jS
  sc  s[kt]j > S ; sk(?=F) > c
  St  s[kt]j > S ; sk(?=F) > St
  ss  s[kt]j > ss ; sk(?=F) > ss
  S   s[kt]j > S ; sk(?=F) > S
  sC  s[kt]j > sC ; sk(?=F) > sC
kj 300 | ci before a vowel fuses into a hiss | ci devant une voyelle se fond en un sifflement
  CC  [kpt]?[ktp](?<=[kpt][kt]|k)j > CC
  cc  [kpt]?[ktp](?<=[kpt][kt]|k)j > cc
  tt  [kpt]?[ktp](?<=[kpt][kt]|k)j > tt
tjC 300 | After a consonant, ti before a vowel starts to hiss | Après une consonne, ti devant une voyelle se met à siffler
  c   (?<=A)tj > c
  C   (?<=A)tj > C
  tt  (?<=A)tj > t
  T   (?<=A)tj > T
tj 300 | ti before a vowel starts to hiss | ti devant une voyelle se met à siffler
  cc  tj > cc
  q   tj > q
  jq  tj > jq
  JJ  tj > JJ
  tt  tj > tt
  T   tj > T
  c   tj > c
gd 300 | g and d meet and merge | g et d se rencontrent et se confondent
  dd    g[ie]?d(?=V) > dd
  jd    ('?V)g[ie]?d(?=V) > $1jd
  d     g[ie]?d(?=V) > d
  none  g[ie]?d(?=V) >
kF 450 | c before e and i leaves the back of the mouth | c devant e et i quitte le fond de la bouche
  C  k(?=F) > C
  c  k(?=F) > c
  k
  S  k(?=F) > S
  K  k(?=F) > K
ngF 450 | ng before e and i softens | ng devant e et i s’adoucit
  nJ  ng(?=F) > nJ
  N   ng(?=F) > N
  NN  ng(?=F) > NN
  nq  ng(?=F) > nq
  ng
gF 400 | g before e and i softens | g devant e et i s’adoucit
  J     (?<=^|[lrn])g(?=F) > J
  j     (?<=^|[lrn])g(?=F) > j
  none  ^g(?=F) >  ; (?<=[lrn])g(?=F) > j
  q     (?<=^|[lrn])g(?=F) > q
  g
  Y     (?<=^|[lrn])g(?=F) > Y
gFV 350 | Between vowels, g before e and i softens or vanishes | Entre voyelles, g devant e et i s’adoucit ou disparaît
  none  (?<=V)g(?=F) >
  JJ    (?<=V)gg?(?=F) > JJ
  J     (?<=V)gg?(?=F) > J
  j     (?<=V)g(?=F) > j
  q     (?<=V)g(?=F) > q
  g
j0 400 | The first i of a word hardens | Le premier i d’un mot durcit
  J     ^d?j > J
  j
  q     ^d?j > q
  Y     ^d?j > Y
  Z     ^dj > q ; ^j > Z
  jz    ^dj > q
  Jz    ^dj > q ; ^j > J
  none  ^d?j(?='?[eiE]) >  ; ^d?j > J
ndj 400 | ndi and rdi before a vowel fuse | ndi et rdi devant une voyelle se fondent
  N   ndj > NN ; rdj > rJ
  nq  ndj > nq ; rdj > rq
  nc  ndj > nc ; rdj > rc
  nJ  ndj > nJ ; rdj > rJ
  nz  ndj > nz ; rdj > rz
dj 400 | di before a vowel fuses into one sound | di devant une voyelle se fond en un seul son
  JJ  (?<=V)dj > JJ
  qq  (?<=V)dj > qq
  j   (?<=V)dj > j
  jj  (?<=V)dj > jj
  J   (?<=V)dj > J
  q   (?<=V)dj > q
jV 400 | i between two vowels hardens | i entre deux voyelles durcit
  JJ  (?<=V)(jj|gj) > JJ
  j   (?<=V)(jj|gj) > j
  jj  (?<=V)(jj|gj) > jj
  J   (?<=V)(jj|gj) > J
bj 500 | bi and vi before a vowel fuse | bi et vi devant une voyelle se fondent
  bbj  (?<=V)[bB]j > bbj ; mbj > mbj
  J    (?<=[Vm])[bB]j > J ; mJ > nJ
  JJ   (?<=[Vm])[bB]j > JJ ; mJJ > nJ
  Bj   (?<=V)[bB]j > Bj
  jB   ('?V)[bB]j > $1jB ; mbj > jmb
  j    (?<=V)[bB]j > j
pj 500 | pi before a vowel fuses | pi devant une voyelle se fond
  ppj  (?<=V)pj > ppj
  C    (?<=V)pp?j > C
  CC   (?<=V)pp?j > CC
  jp   ('?V)pp?j > $1jpp
  pj
mj 500 | mi before a vowel fuses | mi devant une voyelle se fond
  mmj  (?<=V)mm?j > mmj
  nJ   (?<=V)mm?j > nJ
  NN   (?<=V)mm?j > NN
  mj
  N    (?<=V)mm?j > N
nj 350 | ni before a vowel melts into one sound | ni devant une voyelle se fond en un seul son
  N   nn?j > N
  NN  nn?j > NN
  j   nn?j > j
  nq  nn?j > nq
  nJ  nn?j > nJ
lj 350 | li before a vowel melts into one sound | li devant une voyelle se fond en un seul son
  L   ll?j > L
  LL  ll?j > LL
  Z   ll?j > Z
  j   ll?j > j
  YY  ll?j > YY
  JJ  ll?j > JJ
  J   ll?j > J
  q   ll?j > q
  ll  ll?j > ll
rj 450 | ri before a vowel lets go of its i | ri devant une voyelle lâche son i
  rj
  j    (?<=V)rj > j
  jr   ('?V)rj > $1jr
  r    (?<=V)rj > r
  rq   (?<=V)rj > rq
  ejr  'arj > j'Er ; ('?V)rj > $1jr
sj 400 | si before a vowel fuses | si devant une voyelle se fond
  CC  (?<=V)sj > C
  jz  ('?V)sj > $1jz ; ('?V)ssj > $1jss
  jZ  ('?V)sj > $1jZ ; ('?V)ssj > $1jS
  S   ss?j > S
  s   ss?j > s
  z   (?<=V)sj > z
  js  ('?V)sj > $1js ; ('?V)ssj > $1jS
nkt 500 | nct loses its c | nct perd son c
  nt   nkt > nt ; nks > ns
  jnt  ('?V)nkt > $1jnt
  nC   nkt > nC
  mt   nkt > mt
kt 400 | c before t gives way | c devant t cède
  tt  kt > tt
  jt  ('?V)kt > $1jt
  pt  kt > pt
  t   kt > t
  kt
  ft  kt > ft
ks 450 | x gives way | x cède
  ss  ks > ss
  js  ('?V)ks > $1jss
  jS  ('?V)ks > $1jS
  SS  ks > SS
  S   ks > S
  ps  ks > ps
  ks
  fS  ks > fS
gn 400 | g before n gives way | g devant n cède
  N   gn > N
  NN  gn > NN
  mn  gn > mn
  nn  gn > nn
  jn  ('?V)gn > $1jn
pt 300 | p before t gives way | p devant t cède
  tt  pt > tt ; ps > ss
  pt
  ft  pt > ft
mn 500 | m and n side by side merge | m et n côte à côte se confondent
  nn  m[ne]?n(?=V) > nn
  mm  mn > mm
  N   mn > N
  n   mn > n
  mn
  wn  mn > wn
mb 700 | mb softens to mm | mb s’adoucit en mm
  mb
  mm  mb > mm
nd 700 | nd softens to nn | nd s’adoucit en nn
  nd
  nn  nd > nn
  n   nd > n
ld 700 | ld softens to ll | ld s’adoucit en ll
  ld
  ll   ld > ll
  ld2  ld > d
gr 450 | Between vowels, g before r fades | Entre voyelles, g devant r s’efface
  gr
  jr  ('?V)gr > $1jr
  r   (?<=V)gr > r
l0 700 | The first l of a word spreads the tongue | Le premier l d’un mot étale la langue
  l
  L  ^l > L
pl 600 | The first pl of a word changes | pl en début de mot change
  pl
  pj  ^pl > pj
  kj  ^pl > kj
  L   ^pl > L
  C   ^pl > C
  pr  ^pl > pr
  pL  ^pl > pL
Cpl 600 | After a consonant, pl and fl change | Après une consonne, pl et fl changent
  pl
  pj  (?<=A)[pf]l > pj
  C   (?<=A)[pf]l > C
  kj  (?<=A)[pf]l > kj
  pr  (?<=A)[pf]l > pr
kl 600 | cl and gl at the start of a word change | cl et gl en début de mot changent
  kl
  kj  ^kl > kj ; ^gl > gj
  C   ^kl > C ; ^gl > J
  L   ^[kg]l > L
  Cl  ^kl > C ; ^gl > l
  kr  ^kl > kr ; ^gl > gr
  kL  ^kl > kL ; ^gl > gL
fl 600 | fl and bl at the start of a word change | fl et bl en début de mot changent
  fl
  fj  ^fl > fj ; ^bl > bj
  S   ^fl > S ; ^bl > J
  C   ^fl > C ; ^bl > br
  Sj  ^fl > S ; ^bl > j
  fr  ^fl > fr ; ^bl > br
  L   ^fl > L
  fL  ^fl > fL ; ^bl > bL
  X   ^fl > X ; ^bl > j
skl 550 | scl simplifies | scl se simplifie
  skj  skl > skj
  sl   skl > sl
  C    skl > C
  skl
  sC   skl > sC
  SL   skl > SL
  S    skl > S
  skr  skl > skr
ngl 550 | ngl simplifies | ngl se simplifie
  ngj  ngl > ngj
  ngl
  N    ngl > N
  nJ   ngl > nJ
  ngr  ngl > ngr
klV 550 | Between vowels, cl and gl melt | Entre voyelles, cl et gl se fondent
  kkj  (?<=V)k?kl > kkj ; (?<=V)gl > LL
  L    (?<=V)k?[kg]l > L
  CC   (?<=V)k?kl > CC ; (?<=V)gl > J
  J    (?<=V)k?[kg]l > J
  Z    (?<=V)k?[kg]l > Z
  j    (?<=V)k?[kg]l > j
  kl
  kL   (?<=V)k?kl > kL ; (?<=V)gl > gL
  dl   (?<=V)k?[kg]l > dl
  kr   (?<=V)k?kl > kr ; (?<=V)gl > gr
  l    (?<=V)k?[kg]l > l
blV 600 | Between vowels, bl changes | Entre voyelles, bl change
  bl
  bbj  (?<=V)b[Uo]?l(?=V) > bbj ; (?<=V)p[Uo]?l(?=V) > ppj
  gl   (?<=V)bl > gl
  wl   (?<=V)bl > wl
  br   (?<=V)bl > br ; (?<=V)pl > pr
kw 400 | qu loses its u, or its q | qu perd son u, ou son q
  kw
  k    k?kw > k
  kwa  kw(?='?[eiE]) > k ; (?<=A)kw > k
  p    k?kw(?='?a) > p ; gw(?='?a) > b ; kw(?='?[eiE]) > C ; gw > g
  bb   k?kw(?='?a) > bb ; gw(?='?a) > bb ; ^bb > b ; kw > k
  kwk  kw(?='?[eiE]) > k ; gw > g ; (?<!^)k?kw > gw
  Kg   kw > k ; gw > g
metaphony 700 | The last vowel rubs off on the stressed one | La dernière voyelle déteint sur la voyelle accentuée
  no
  south     'E(?=[^']*[iU]s?$) > j'E ; 'O(?=[^']*[iU]s?$) > w'O ; 'e(?=[^']*[iU]s?$) > 'i ; 'o(?=[^']*[iU]s?$) > 'u
  north     'e(?=[^']*i$) > 'i ; 'o(?=[^']*i$) > 'u
  breaking  'E > j'E ; j'E(?=A+a) > j'a ; 'e(?=A+a) > e'a ; '[oO](?=A+[ae]) > w'a ; (?<=[pbfvmB])e'a > 'a ; (?<=[pbfvmB])('?)e(?=A+[uUa]) > $1@
E 500 | Short e under stress breaks in two | e bref accentué se brise en deux
  E
  open     (?<!j)'EQ > j'E
  openpal  (?<!j)'E(?=j|L|N|C|JJ?|c) > j'E ; (?<!j)'EQ > j'E
  all      (?<!j)'E > j'E
  allpal   (?<!j)'E(?!j|L|N|C|J) > j'E ; 'E(?=j|L|N|C|J) > 'e
  pal      (?<!j)'E(?=j|L|N|C|JJ?|S|U|[BG]U) > j'E
  e        'E > 'e
O 500 | Short o under stress breaks in two | o bref accentué se brise en deux
  O
  open     (?<!w)'OQ > w'O
  openpal  (?<!w)'O(?=j|L|C|JJ?) > w'O ; (?<!w)'O(?![mnN])Q > w'O
  all      (?<!w)'O > w'O
  allpal   (?<!w)'O(?!j|L|N|Z|C|J) > w'O ; 'O(?=j|L|N|Z|C|J) > 'o
  pal      (?<!w)'O(?=j|L|N|C|JJ?|S|k+U|[gBG]U) > w'O
  o        'O > 'o
eo 600 | Long e and o under stress break in two | e et o longs accentués se brisent en deux
  no
  ei   'eQ > 'ej ; 'oQ > 'ow
  ei0  'eQ > 'ej
  aj   'eQ > 'aj ; 'oQ > 'aw
syncope 600 | The vowel after the stress drops out | La voyelle qui suit l’accent tombe
  no
  gall  (?<='VA+[eoia]A+)[eoU](?=s?$) > 3 ; (?<='V[^']*)[eoi](?=[pbtdkgBTDszSZcqCJmnlrfG]V) >  ; (?<='V[^']*)([mn])a(?=[mnlr]V) > $1
  late
  some  (?<='V[^']*)(?<=[lrns])[eoi](?=[tdkgcC]V) >  ; (?<='V[^']*)(?<=m)[eoi](?=[nt]V) >
intertonic 550 | The vowel before the stress drops out | La voyelle qui précède l’accent tombe
  no
  drop  (?<=V[^']*V?A)(?<=V.*)[eoi](?=[pbtdkgBTDszSZcqCJmnlrfG]+w?'V) >
  some  (?<=V[^']*[lrnms])[eoi](?=[tdkgcC]w?'V) >  ; (?<=V[^']*B)[eoi](?=[tk]'V) >
lenB 500 | Between vowels, v fades | Entre voyelles, v s’efface
  B
  none  (?<=V)B(?='?[ouU]) >
  bb    (?<=V)B(?='?V) > bb
lenG 650 | Between vowels, g fades | Entre voyelles, g s’efface
  g
  none  (?<=V)g(?='?V) >
  j     (?<=V)g(?='?[aeEi]) > j ; (?<=V)g(?='?V) >
  G     (?<=V)g(?='?V) > G
  v     (?<=V)g(?='?[ouU]) > B
lenK 600 | Between vowels, c weakens | Entre voyelles, c s’affaiblit
  k
  g     (?<=V)k(?=r?w?'?V) > g
  G     (?<=V)k(?=r?w?'?V) > G
  j     (?<=['][aeEi]|(?<!')[aeEi])k(?='?[aU]) > j ; (?<=V)k(?=r) > j ; (?<=V)k(?='?V) >
  none  (?<=V)k(?='?V) >
Uw 700 | The last u clings to the stressed vowel | Le dernier u s’accroche à la voyelle accentuée
  no
  w   (?<='V)[Uo](?=s?$) > w
lenD 650 | Between vowels, d weakens | Entre voyelles, d s’affaiblit
  d
  D     (?<=V)d(?='?V)(?<!'V[td]) > D ; (?<=V)d(?='?V) > D
  none  (?<=V)d(?='?V) >
  z     (?<=V)d(?='?V) > z
  r     (?<=V)d(?='?V) > r
lenP 600 | Between vowels, p weakens | Entre voyelles, p s’affaiblit
  p
  b  (?<=V)p(?=[rl]?'?V) > b
  B  (?<=V)p(?=[r]?'?V) > B ; (?<=V)p(?=l) > b
lenT 600 | Between vowels, t weakens | Entre voyelles, t s’affaiblit
  t
  d     (?<=V)t(?='?V) > d
  D     (?<=V)t(?='?V) > D
  none  (?<=V)t(?='?V) >
lenTr 600 | Between vowels, t and d before r weaken | Entre voyelles, t et d devant r s’affaiblissent
  tr
  dr  (?<=V)[td]r(?='?V) > dr
  jr  (?<=V)[td]r(?='?V) > jr
  r   (?<=V)[td]r(?='?V) > r
  rr  (?<=V)[td]r(?='?V) > rr
  dT  (?<=V)tr(?='?V) > dr ; (?<=V)dr(?='?V) > r
lenKF 600 | Between vowels, the hiss starts to buzz | Entre voyelles, le sifflement se met à vibrer
  same
  soft  (?<=V)C(?='?V) > J ; (?<=V)c(?='?V) > q
  jq    ('?V)c(?='?V) > $1jq ; (?<=V)C(?='?V) > J
  z     (?<=V)[cC](?='?V) > z
lenS 650 | Between vowels, s starts to buzz | Entre voyelles, s se met à vibrer
  s
  z  (?<=V)s(?='?V) > z
intertonic2 750 | One more vowel before the stress drops out | Encore une voyelle tombe avant l’accent
  no
  drop  (?<=V[^']*V?A)(?<=V.*)[eoi](?=[pbtdkgBTDszSZcqCJmnlrfG]+w?'V) >
  some  (?<=V[^']*[lrnms])[eoi](?=[tdkgcC]w?'V) >  ; (?<=V[^']*B)[eoi](?=[tk]'V) >
syncope2 750 | One more vowel after the stress drops out | Encore une voyelle tombe après l’accent
  no
  late  (?<='V[^']*)[eoi](?=[pbtdkgBTDszSZcqCJmnlrfG]V) >
clusters 800 | Consonants thrown together come to terms | Les consonnes mises côte à côte s’arrangent
  plain       mpt > nt ; Bt > t
  epenthesis  mpt > nt ; Bt > t ; B(?=[dt]) > w ; (?<=n)gn(?=V) > gr ; m[nr](?=V) > mbr ; nr > ndr ; ml > mbl ; lr > ldr
  mn          mpt > nt ; Bt > t ; mr > mbr ; nr > ndr ; ml > mbl ; mn > m ; lr > ldr ; zn > n ; j?ss?r > jstr ; zr > zdr ; j?Nr > jndr ; Lr > ldr ; [bBdp](?=[tdszcqC]) >
  assim       mpt > nt ; Bt > t ; bd > d ; nr > rr
  wr          mpt > nt ; Bt > t ; mr > mbr ; nr > ndr ; ml > mbl ; mn > m ; lr > ldr ; ss?r > Ser ; (?<=V)[dDqczBvgJ]r > wr ; [bBdp](?=[tdszcqC]) >
ka 600 | c and g before a soften | c et g devant a s’adoucissent
  k
  C  (?<!V)k(?='?a) > C ; (?<!V)g(?='?a) > J ; kC > C
  K  (?<!V)k(?='?a) > K ; (?<!V)g(?='?a) > Y ; kK > K
  c  (?<!V)k(?='?a) > c ; (?<!V)g(?='?a) > q ; kc > c
a1 750 | a before the stress fades | a s’affaiblit avant l’accent
  a
  @     (?<=V[^']*V?A)a(?=A*'V) > @
  none  (?<=V[^']*V?A)a(?=A*'V) >
bartsch 650 | a after a soft consonant closes | a se ferme après une consonne douce
  no
  je  (?<=[CJKYjqcLN]|[CJjcq][rs]?|j[tdszr])'aQ > j'e
  i   (?<=[CJKYjqcLN]|j[tdszr])'aQ > j'e ; (?<=[CJKYjqcLN])a$ > i
a 700 | Stressed a changes colour | a accentué change de couleur
  a
  E    (?<!j)'a(?=[mn]'?V) > 'aj ; (?<!j)'aQ > 'E
  e    'aQ > 'e
  En   'aQ > 'E ; 'a(?=[mn]'?V) > 'E
  ar   'a(?=r[eo]?$) > 'e
  all  'a > 'E
  O    'aQ > 'O
  o    'a > 'o
aw 700 | au changes colour | au change de couleur
  aw
  O   'aw > 'O ; (?<!')aw > o
  ow  'aw > 'ow ; (?<!')aw > ow
  o   ('?)aw > $1o
  av  ('?)aw(?=V) > $1aB
aj 800 | ai closes up | ai se referme
  aj
  ej  'aj > 'ej ; (?<!')aj > ej
  e   '[ae]j > 'e ; (?<!')[ae]j > e
  E   'aj(?![mnN]) > 'E ; (?<!')aj(?![mnN]) > E
  a   ('?)aj > $1a
oj 800 | oi and ui close up | oi et ui se referment
  oj
  uj   w'[OE]j > 'yj
  u    w?'[Oo]j > 'u ; (?<!')oj > u
  i    j'Ej > 'i ; w'Oj > 'i
  iu   j'Ej > 'i ; w'Oj > 'yj
  ui   'uj > 'u
  iui  j'Ej > 'i ; w'Oj > 'uj
  hi   j'Ej > 'i ; w'Oj > H'i
jt 1000 | i melts into the t that follows | i se fond dans le t qui suit
  jt
  C   jt > C
  t   jt > t
  K   jt > K
ij 800 | Two i’s become one | Deux i n’en font plus qu’un
  no
  i   ('?i)j(?=A|$) > $1
ti 700 | t, d, s and l soften before i | t, d, s et l s’adoucissent devant i
  no
  yes  t(?='?i|j) > c ; d(?='?i|j) > q ; s(?='?i|j) > S ; (?<![pbkgf])l+(?='?i|j) > L ; (?<=[ScqL])j(?=') >
  tj   tj > c ; dj > q
ll 800 | Double l changes | Le double l change
  ll
  dd    ll > dd
  none  (?<='[aeE])ll?(?=a$) >  ; ll > l
  r     (?<='V)ll?(?=V.) > r ; ll > r
  gh    ll > YY
ellu 750 | Before the last u, double l dissolves | Devant le dernier u, le double l se dissout
  no
  w   (?<='[EeOo])ll(?=[eoU]?$) > w
degeminate 800 | Double consonants become single | Les consonnes doubles se simplifient
  no
  yes  ([pbtdkgfvBszSZcqCJmnNlLYjKTDG])\1 > $1
  ll   ll > L ; nn > N ; ([pbtdkgfvBszSZcqCJmNLYjKTDG])\1 > $1
  l    ll > L ; ([pbtdkgfvBszSZcqCJmnNLYjKTDG])\1 > $1
  n    nn > N ; ([pbtdkgfvBszSZcqCJmNlLYjKTDG])\1 > $1
supporting 700 | The last vowel stays to hold the consonants | La dernière voyelle reste pour porter les consonnes
  no
  e   (?<=[pbtdkgfvBGD][rl]|jr|rn|rm|lm|sm|sn|[bd]j|ngl|mbl|mpl|str|ldr|ndr|mbr|sn|zn|rr[ml])[eoUi]$ > 3
  o   (?<=[pbtdkgfvBGD][rl]|jr|rn|rm|lm|sm|sn|ngl|mbl|mpl|str|ldr|ndr|mbr)[eoUi]$ > 4
  i   (?<=[pbtdkgfvBGD][rl]|jr|rn|rm|lm|sm|sn|ngl|mbl|mpl|str|ldr|ndr|mbr)[eoUi]$ > 5
  er  (?<=[pbtdkgfvBGD]|st|n[dt]|mb)([rl])[eoUi]$ > e$1
e# 750 | The last e weakens | Le dernier e s’affaiblit
  e
  i     (?<!')e$ > i
  none  (?<!')e$ >
  iber  (?<=V)([lnrszqcTdD])e$ > $1
  n     (?<=V)([nr])e$ > $1
  @     (?<!')e$ > @
  l     (?<=V)([lnr])e$ > $1
o# 750 | The last o weakens | Le dernier o s’affaiblit
  o     (?<!')U(?=s?$) > o
  u     (?<!')[Uo](?=s?$) > u
  uo    (?<!')U(?=s?$) > u
  none  (?<!')[Uo](?=s?$) >
  @     (?<!')[Uo](?=s?$) > @
  n     (?<=V)n[Uo]$ > n ; (?<!')U(?=s?$) > o
  cl    (?<=[pbtdkgfvB][lr]|m[bpnt]|st|jA)(?<!')[Uo]$ > u ; (?<!')[Uo](?=s?$) >
i# 750 | The last i weakens | Le dernier i s’affaiblit
  i
  none  (?<!')i(?=s?$) >
  @     (?<!')i(?=s?$) > @
a# 750 | The last a weakens | Le dernier a s’affaiblit
  a
  @     (?<!')a(?=s?$) > @
  O     (?<!')a(?=s?$) > O
  e     (?<!')a(?=s?$) > e
  o     (?<!')a(?=s?$) > o
  none  (?<!')a(?=s?$) >
lV 800 | Between vowels, l changes | Entre voyelles, l change
  l
  r     (?<=V)l(?='?V) > r
  none  (?<=V)l(?='?V) >
nV 950 | Between vowels, n changes | Entre voyelles, n change
  n
  none  (?<=V)n(?='?V) >
  r     (?<=V)n(?='?V) > r
  port  'in(?=[aoU]) > 'iN ; '([uo])n[oU]$ > '$1n ; 'una$ > 'uma ; 'an(?=[oU]s?$) > 'a~w ; (?<='a~w)[oU] >  ; 'ana$ > 'a~ ; 'en(?=[aoU]) > 'ej ; (?<=V)n(?='?V) >
Uw2 1000 | The last u clings to the stressed vowel | Le dernier u s’accroche à la voyelle accentuée
  no
  w   (?<='[aeEiI])[Uou](?=s?$) > w
support 760 | The vowel that holds the consonants settles | La voyelle qui porte les consonnes se fixe
  e     [345]$ > e
  @     [345]$ > @
  o     [345]$ > o
  i     [345]$ > i
  u     [345]$ > u
  O     [345]$ > O
  none  [345]$ >
s# 600 | The last s falls silent | Le dernier s se tait
  s
  none  s$ >
  j     (?<='V)s$ > j ; s$ >
u 900 | u moves to the front of the mouth | u avance dans la bouche
  u
  y   u > y
  i   u > i
  y0  'u > 'y
o 1000 | o closes to u | o se ferme en ou
  o
  u   (?<![wj])('?)o(?!w) > $1u ; (?<!')O(?!$) > u
  u0  (?<!')[oO](?!$) > u
  uc  (?<![wj])'o(?![wjmnN])(?!Q) > 'u ; (?<![wj'])[oO](?![mnN])(?=A'?V) > u
  u'  'o > 'u
e 1000 | e changes where it is weak | e change là où il est faible
  e
  @     (?<!')e(?!$|[jw]) > @
  i     (?<!')e(?!$) > i
  pre   (?<!')e(?=.*') > i
  a     (?<!')e(?!$) > a
  none  (?<=^[pbtdkgfvBszcqCJ])e(?=[rlnmBvsz]'V) >
  E     'e(?!j) > 'E
a0 1000 | a changes where it is weak | a change là où il est faible
  a
  @   (?<!')a(?!$|[jw]) > @
  e   (?<!')a(?!$|[jw]) > e
  an  'a(?=n(?:'?V|[dtscq])|m[bp]) > '1 ; (?<!')a > @
  o   (?<!')a(?!$|[jw]) > o
nasalV 700 | Vowels close before m and n | Les voyelles se ferment devant m et n
  no
  raise   '[eE](?=n(?!n)|m[bp]) > 'i ; '[oO](?=n(?!n)|m[bp]) > 'u
  tuscan  'e(?=n[gkJC]|LL|NN) > 'i ; 'o(?=n[gkJC]|NN) > 'u
  all     '[eE](?=[nm]) > 'i ; '[oO](?=[nm]) > 'u
kw2 1250 | qu loses its u | qu perd son u
  no
  k   kw(?!'?[oO2]) > k ; gw(?!'?[oO2]) > g
  ke  kw(?='?[eiE]) > k ; gw(?='?[eiE]) > g
ej 1150 | The double vowel ei moves on | La double voyelle ei poursuit sa route
  ej
  oj  'ej(?![mnN]) > 'oj
  aj  'ej > 'aj
  E   'ej > 'E
  e   'ej > 'e
  i   'ej > 'i
  y   'ej > '@
wE 1250 | The double vowel oi moves on | La double voyelle oi poursuit sa route
  no
  wE  'oj > w'E ; (?<!')oj > wE
  wa  'oj > w'a ; (?<!')oj > wa
  we  'oj > w'e
  O   'oj > 'O
  u   'oj > 'u
ow 1200 | The double vowel ou moves on | La double voyelle ou poursuit sa route
  2   'ow > '2
  ow
  ew  'ow > 'ew
  o   ('?)ow > $1o
  u   'ow > 'u ; (?<!')ow > u
  aw  'ow > 'aw
wO 1100 | The double vowel uo moves on | La double voyelle uo poursuit sa route
  2   w'[OE] > '2
  9   w'[OE] > '9
  wO
  wE  w'O > w'E
  O   w'O > 'O
  u   w'O > 'u
  wa  w'O > w'a
  e   w'O > 'E
  o   w'O > 'o
  y   w'O > 'y
  jO  w'O > j'O
  y9  w'O > j'9
  ue  w'O > 'uE
ie 1350 | The double vowel ie closes to i | La double voyelle ie se ferme en i
  no
  i   j'E(?=LL?|s[ptk]) > 'i
jE 1200 | The double vowel ie moves on | La double voyelle ie poursuit sa route
  jE
  E   j'E > 'E
  i   j'E > 'i
  ja  j'E > j'a
  je  j'E > j'e
  ia  j'E > 'ia
palj 1350 | The small y is swallowed by the consonant before it | Le petit y est avalé par la consonne qui le précède
  keep
  j     (?<=[SZCJLNcqjxY])j >
  drop  j'e > 'e ; (?<=[SZCJLNjxY])j >
contract 1350 | Two vowels that touch become one | Deux voyelles qui se touchent n’en font plus qu’une
  no
  yes   ('?)([aeEoOui])'?\2 > $1$2 ; [e@a](?='[yOoaeEwi2u]) >  ; @(?=[yOoaeEi2u]) >
  same  ('?)([aeEoOui])'?\2 > $1$2
c 1250 | The sound ts simplifies | Le son ts se simplifie
  c
  s  c > s
  T  c > T
  S  c > S
  C  c > C
  t  c > t
q 1250 | The sound dz simplifies | Le son dz se simplifie
  q
  z     q > z
  T     q > T
  none  (?<=V)q(?=V) >  ; q > z
  d     q > d
  Z     q > Z
  D     q > D
  c     q > c
  s     q > s
  w     (?<=V)q$ > w ; (?<=V)q(?=V) >  ; q > z
C 1250 | The sound ch moves on | Le son tch poursuit sa route
  C
  S  C > S
  c  C > c
  s  C > s
  K  C > K
  t  C$ > t ; C > S
J 1250 | The sound j moves on | Le son dj poursuit sa route
  J
  Z  J > Z
  z  J > z
  x  J > x
  j  J > j
  q  J > q
  S  J > S
  Y  J > Y
  D  J > D
S 1550 | The sound sh moves on | Le son ch poursuit sa route
  S
  x   [SZ] > x
  s   S > s
  js  S > s
  Z   (?<=V)S(?=V) > Z
s 1550 | s and z change | s et z changent
  s
  s2  z > s
  S   s(?=A|$) > S
f 1100 | f fades | f s’efface
  f
  h     f(?='?V) > h
  none  f(?=j?'?[aeEiou]) >
  v     (?<=V)f(?='?V) > v
B 600 | The softened b settles as b, v or w | Le b adouci se fixe en b, v ou w
  v     B > v
  b     B > b
  vb    ^B > v ; (?<=A)B > b ; B > v
  bv    ^B > b ; B > v
  w     (?<=V)B$ > w ; (?<=V)B(?=A) > w ; B > v
  wb    (?<=V)B$ > w ; (?<=V)B(?=A) > w ; B > b
  none  ^B > v ; (?<=V)B(?=V) >  ; B > b
  uw    ^B > v ; (?<=V)B > w ; B > v
  ww    B > w
lC 1000 | l before a consonant gives way | l devant une consonne cède
  l
  w     l(?=[pbtdkgfvszSZcqCJmn]) > w
  r     l(?=[pbtdkgfvszSZcqCJmn]) > r
  wt    l(?=[tdszcq]) > w
  none  l(?=[pbtdkgfvszSZcqCJmn]) >
  wf    l(?=[pbtdkgfvszSZcqCJmn]|$) > w
  j     l(?=[pbtdkgfvszSZcqCJmn]) > j
aw2 1550 | au closes to o | au se ferme en o
  aw
  o   '2w > '2 ; ('?)aw > $1o ; j'[eE]w > j'2 ; 'Ew > 'o ; 'ew > '2 ; ('?)[oOu]w > $1u
  O   ('?)aw > $1O
devoice 850 | The last consonant hardens | La dernière consonne durcit
  no
  yes  b$ > p ; d$ > t ; g$ > k ; v$ > f ; z$ > s ; q$ > c ; J$ > C ; Z$ > S
  f    [vB]$ > f
d# 900 | The last d or t drops | Le dernier d ou t tombe
  d
  none  [dtD]$ >
  dn    (?<=V)[dD]$ >  ; (?<=n)[td]$ >
  n     (?<=[nl])[td]$ >
n# 900 | The last n changes | Le dernier n change
  n
  M     n$ > M
  none  n$ >
  m     n$ > m
m# 900 | The last m changes | Le dernier m change
  m
  n  m$ > n
  M  m$ > M
rn# 1000 | rn and rm at the end simplify | rn et rm en fin de mot se simplifient
  rn
  r   r[nm]$ > r ; l[mp]$ > l
  n   r[n]$ > n
r# 1500 | The last r falls silent | Le dernier r se tait
  r
  er    (?<=V.*'[eE])r$ >
  none  (?<='V)r$ >
  all   r$ >
  l     r$ > l
sC 1150 | s before a consonant changes | s devant une consonne change
  s
  none  [sz](?=[pbtdkgfvmnlr]) >
  S     s(?=[ptkfcC]) > S
  h     [sz](?=[pbtdkgfvmnlr]) > h
LJ 1700 | The sound ly loosens | Le son ly se relâche
  L
  j   LL? > j
  YY  LL? > YY
  l   LL? > l
  J   LL? > J
  l0  ^L > l ; L$ > l
nasal 1050 | Vowels start to go through the nose | Les voyelles se mettent à passer par le nez
  no
  french  '?[aeE]j[nmN](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > E~ ; ('?)[aeE]j(?=[nmN]) > $1E ; ('?)oj[nmN](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > wE~ ; j'?[eE][nm](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > jE~ ; ([aeE])[nm](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > a~ ; ([oO])[nm](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > o~ ; i[nm](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > E~ ; [yu][nm](?=[pbtdkgfvszSZcqCJrlLmnN]|$) > 9~ ; j?N$ > E~
  port    '?[ao]n$ > a~w
  lomb    (V)n$ > $1~
final 1450 | The last consonants fall silent | Les dernières consonnes se taisent
  full
  silent  (?<=[lrwj])[ptkbdgszcCSJ]$ >  ; (?<=V~?)[ptkbdgszScqCJ]$ >  ; (?<=V~?)[ptkbdgszScqCJ]$ >  ; @s?$ >
  @       @$ >
  s       s$ >
  e       (?<!')[@e]$ >
  t       (?<=V)[tdkg]$ >
position 1600 | The last vowel fits its syllable | La dernière voyelle s’ajuste à sa syllabe
  no
  yes  'E$ > 'e ; 'e(?=A@?$) > 'E ; 'O$ > 'o
r 1700 | r slides down the throat | r descend dans la gorge
  r
  R    rr? > R
  one  rr > r
`;

const rule = text => { const move = text.startsWith('! '), [from, to = ''] = (move ? text.slice(2) : text).split(/ >(?: |$)/); return move ? [pattern(`^([^']*)'(.*)${from}`), (_, before, after) => before + after.replace(/E/g, 'e').replace(/O/g, 'o') + to] : [pattern(from), to]; };
/** [{ name, year, en, fr, outcomes: { name: [[pattern, replacement]…] }, keys: [names], calm: the outcome that changes nothing, if any }] */
export const CHANGES = []; for (const line of TABLE.trim().split('\n')) {
  if (!line.startsWith(' ')) { const [head, en, fr] = line.split(' | '), [name, year] = head.split(' '); CHANGES.push({ name, year: +year, en, fr, outcomes: {}, keys: [] }); continue; }
  const [, key, rules] = /^ +(\S+) *(.*)$/.exec(line), c = CHANGES.at(-1); c.outcomes[key] = rules ? rules.split(' ; ').map(rule) : []; c.keys.push(key); if (!rules) c.calm ??= key;
}
export const AT = Object.fromEntries(CHANGES.map((c, i) => [c.name, i]));
