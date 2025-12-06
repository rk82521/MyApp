import AsyncStorage from '@react-native-async-storage/async-storage';


const CACHE_KEY = (from, to) => `rate_${from}_${to}`;


export async function getBestRate(from, to) {
if (from === to) return { rate: 1, source: 'local' };


// 1) try ER-API
try {
const r = await fetch(`https://open.er-api.com/v6/latest/${from}`);
if (r.ok) {
const j = await r.json();
const rate = j?.rates?.[to];
if (rate) {
await AsyncStorage.setItem(CACHE_KEY(from, to), JSON.stringify({ rate, ts: Date.now() }));
return { rate, source: 'ER-API' };
}
}
} catch (e) {
// continue to fallback
}


// 2) Frankfurter
try {
const r2 = await fetch(`https://api.frankfurter.app/latest?from=${from}&to=${to}`);
if (r2.ok) {
const j2 = await r2.json();
const rate = j2?.rates?.[to];
if (rate) {
await AsyncStorage.setItem(CACHE_KEY(from, to), JSON.stringify({ rate, ts: Date.now() }));
return { rate, source: 'Frankfurter' };
}
}
} catch (e) {}


// 3) cached
try {
const raw = await AsyncStorage.getItem(CACHE_KEY(from, to));
if (raw) {
const obj = JSON.parse(raw);
return { rate: obj.rate, source: 'cache', ts: obj.ts };
}
} catch (e) {}


return null;
}