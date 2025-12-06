import AsyncStorage from '@react-native-async-storage/async-storage';


const KEY_HISTORY = 'conv_history_v1';
const KEY_FAV = 'conv_fav_v1';


export async function saveHistory(arr = []) {
try { await AsyncStorage.setItem(KEY_HISTORY, JSON.stringify(arr)); } catch {}
}
export async function loadHistory() {
try { const raw = await AsyncStorage.getItem(KEY_HISTORY); return raw ? JSON.parse(raw) : []; } catch { return []; }
}


export async function saveFavorites(arr = []) { try { await AsyncStorage.setItem(KEY_FAV, JSON.stringify(arr)); } catch {} }
export async function loadFavorites() { try { const raw = await AsyncStorage.getItem(KEY_FAV); return raw ? JSON.parse(raw) : []; } catch { return []; } }