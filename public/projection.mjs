// The map's plane: Lambert's conformal cone, in kilometres, x to the east and y to the south of 43° N 10° E.
const RAD = Math.PI / 180, R = 6371, LAT1 = 33 * RAD, LAT2 = 52 * RAD, LAT0 = 43 * RAD, LON0 = 10, t = lat => Math.tan(Math.PI / 4 + lat / 2);
const N = Math.log(Math.cos(LAT1) / Math.cos(LAT2)) / Math.log(t(LAT2) / t(LAT1)), F = Math.cos(LAT1) * t(LAT1) ** N / N, RHO0 = R * F / t(LAT0) ** N;
/** What the pictures of the map cover. */
export const FRAME = { left: -2700, top: -1600, width: 5200, height: 3100 };
export const project = (lat, lon) => { const rho = R * F / t(lat * RAD) ** N, a = N * (lon - LON0) * RAD; return [rho * Math.sin(a), rho * Math.cos(a) - RHO0]; };
export const unproject = (x, y) => { const rho = Math.hypot(x, RHO0 + y); return { lat: (2 * Math.atan((R * F / rho) ** (1 / N)) - Math.PI / 2) / RAD, lon: LON0 + Math.atan2(x, RHO0 + y) / N / RAD }; };
