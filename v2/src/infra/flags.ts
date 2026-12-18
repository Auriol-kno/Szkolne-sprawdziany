/* Flagi kompilacji: build.ts podstawia __PREVIEW__ (true tylko w `bun run build.ts --preview`). */
declare const __PREVIEW__: boolean | undefined;
/** podgląd V3: tryb testowy – bez synchronizacji z chmurą i bez service workera, inny adres niż produkcja */
export const PREVIEW: boolean = typeof __PREVIEW__ !== 'undefined' && !!__PREVIEW__;

export const DEMO=typeof location!=='undefined' && new URLSearchParams(location.search).get('demo')==='1';
export const WEB_URL='https://auriol-kno.github.io/Szkolne-sprawdziany/app/';
