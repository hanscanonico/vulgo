// How each part of the Latin-speaking world is guessed: what overrules the neighbours, and when its own Latin was last heard.
//   proof    what borrowed words, inscriptions or old writers show; « change=outcome », see changes.mjs
//   apart    the year it lost touch with the other Latins; pull: how much more support a change then needs; reach: how far it listens, in km
//   last     the year its ink dries: when it was last heard, as far as anyone can tell; none where a Romance language is still spoken
//   kin      the recorded languages that borrowed words and old writers show to be the closest
//   land     lost towns of the same land listen to one another
//   guess    no source gives a date, and `last` is only our supposition
export const REGIONS = {
  britain: { land: 'B', proof: 'b=b B=ww kF=k gF=g gFV=g kt=kt ks=ks prosthesis=e', apart: 450, reach: 400, pull: .15, last: 700 },
  rhine: { apart: 750, last: 800, guess: true }, moselle: { apart: 1000, last: 1200 }, alemannia: { apart: 700, reach: 250, last: 800, guess: true }, decumates: { apart: 350, reach: 250, last: 400, guess: true },
  raetia: { apart: 800, reach: 250, pull: .1, last: 1000, guess: true }, noricum: { apart: 600, reach: 250, pull: .1, last: 800, guess: true }, pannonia: { apart: 600, reach: 300, pull: .1, last: 600, guess: true },
  dalmatia: { proof: 'kF=k gF=g', last: 1500 }, veglia: { last: 1898 }, albania: { proof: 'kt=ft pt=ft ks=fS', apart: 600, reach: 250, pull: .1, last: 600, guess: true }, moesia: { apart: 600, reach: 250, pull: .1, last: 650, guess: true },
  africa: { land: 'A', kin: 'sc', proof: 'vowels=sard kF=k s#=s prosthesis=i B=b ll=ll kt=kt pt=pt', apart: 700, reach: 300, pull: .1, last: 1150 }, mauretania: { land: 'A', kin: 'sc', proof: 'kF=k s#=s', apart: 700, reach: 300, pull: .1, last: 700, guess: true },
  malta: { land: 'M', apart: 870, last: 870, guess: true }, basque: { proof: 'kF=k gF=g aw=aw', apart: 500, last: 500, guess: true }, gaul: {}, iberia: {}, andalus: {}, italy: {}, alps: {}, dacia: {}, macedonia: {},
};
/** Which recorded language's rules a town follows when its own way of speaking has none here. */
export const RULES = { nrf: 'fr', pcd: 'fr', wa: 'fr', 'roa-gal': 'fr', 'roa-lor': 'fr', 'roa-cha': 'fr', 'roa-brg': 'fr', 'roa-fcm': 'fr', 'roa-poi': 'fr', 'oc-lim': 'oc', 'oc-auv': 'oc', 'oc-lan': 'oc', 'oc-pro': 'oc', 'oc-viv': 'oc', 'roa-leo': 'ast', ext: 'es', 'roa-tar': 'nap', 'sc-src': 'sc', 'sc-sro': 'sc', 'sc-nuo': 'sc' };
