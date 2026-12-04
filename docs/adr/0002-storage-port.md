# ADR 0002 – StoragePort i migracje bez „Big Bang”

Status: przyjęty (V3, 2026-12-04).

## Decyzja
- Cały kod aplikacji używa `kv` z `v2/src/infra/storage.ts` (interfejs Web Storage). Domyślny adapter: localStorage – **format i klucze V2 bez zmian**, więc V2 nadal czyta dane po powrocie.
- Migracje schematu: `v2/src/infra/migrate.ts`. Wersja w kluczu `klasaup-v3-schema` (prefiks spoza kopii i synchronizacji). Przed każdą migracją snapshot wszystkich kluczy do IndexedDB (`klasaup-v3-snapshots`), suma kontrolna kanoniczna (posortowane klucze), kroki idempotentne, dziennik w `klasaup-v3-migration`; przerwana migracja jest ponawiana od snapshotu; błąd = przywrócenie snapshotu, stare klucze nigdy nie są kasowane.
- IndexedDB jako główny magazyn i SQLite na iOS **nie** są włączane w tej migracji: brak potrzeby (dane < limitu), a zmiana magazynu wymaga testów na urządzeniu i decyzji o jednej „prawdzie”. Port umożliwia to w osobnym etapie.
- Tokeny synchronizacji zostają w `klasaup-sync-auth` (poza kopią). Przeniesienie do Keychain – osobny etap z testem na iPhonie.

## Ograniczenia powrotu
Rollback aplikacji nie cofa danych. Po migracji V3 schema=1 dane są nadal w formacie V2 (migracja 1 tylko rejestruje snapshot i sumę), więc powrót do V2 jest bezpieczny. Kolejne migracje zmieniające format muszą dodać eksport zgodny z V2.
