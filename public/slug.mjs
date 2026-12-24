/** « Aix-en-Provence » → « aix-en-provence »: a town in an address. */
export const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*/, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
