/* Nowa instalacja czy istniejące urządzenie?
   Nowe urządzenie (pusty magazyn przy pierwszym starcie) dostaje neutralne ustawienia startowe: pusty plan lekcji
   i imię „Uczeń”. Urządzenia, które już miały dane (np. telefon Franka), zachowują dotychczasowe wartości domyślne,
   więc nic im nie znika. Znacznik zostaje tylko na tym urządzeniu (nie trafia do chmury ani do kopii). */
import { kv } from './storage';
export const INSTALL_KEY = 'klasaup-install-v1';
/** wywoływane raz, na samym początku startu (przed migracjami i przed pierwszym zapisem danych) */
export function markInstall() {
  try { if (kv.getItem(INSTALL_KEY) == null) kv.setItem(INSTALL_KEY, emptyProfile() ? 'new' : 'old'); } catch { /* tryb prywatny */ }
}
/** true = urządzenie zaczynało od zera (neutralne ustawienia startowe) */
export function isNewInstall(): boolean { try { return kv.getItem(INSTALL_KEY) === 'new'; } catch { return false; } }
/** imię ucznia, gdy nie wpisano własnego */
export const defaultName = () => isNewInstall() ? 'Uczeń' : 'Franek';

// Demo data and the shared timer are not evidence of a previous student profile.
export function emptyProfile(){
  for(let i=0;i<kv.length;i++){
    const key=kv.key(i);
    if(key && key!=='ku-web-minutes-v1' && key!=='ku-web-open-v1' && !key.startsWith('ku-demo:'))return false;
  }
  return true;
}
