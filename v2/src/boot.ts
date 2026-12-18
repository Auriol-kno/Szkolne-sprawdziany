/* Start aplikacji V3: najpierw migracje danych (snapshot w IndexedDB, wersja schematu – ADR 0002),
   potem właściwa aplikacja. Migracja musi skończyć się przed pierwszym odczytem danych (store.ts czyta przy imporcie).
   Gdy IndexedDB nie odpowiada, aplikacja startuje bez migracji (dane V2 działają bez zmian), najpóźniej po 2,5 s. */
import { runMigrations, withTimeout } from './infra/migrate';
import { markInstall, emptyProfile } from './infra/install';
import {browserKV,scopedKV,setKV} from './infra/storage';
import {DEMO} from './infra/flags';
import {startWebTime} from './infra/webTime';
startWebTime(()=>{
if(DEMO)setKV(scopedKV(browserKV(),'ku-demo:'));
try {
  if(emptyProfile()&&!location.search&&!location.hash)sessionStorage.setItem('ku-welcome','1');
} catch {}
markInstall();
const w = window as any;
(DEMO?Promise.resolve({ok:true,error:undefined}):withTimeout(runMigrations(), 2500))
  .then(r => { w.__klasaupMigration = r; if (!r.ok) console.warn('KlasaUp migracja:', r.error); })
  .catch(e => { w.__klasaupMigration = { ok: false, error: String(e?.message || e) }; console.warn('KlasaUp migracja:', e); })
  .finally(() => import('./main'));
});
