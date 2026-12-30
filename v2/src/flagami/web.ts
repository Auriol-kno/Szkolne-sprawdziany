import {webOnly} from '../infra/webTime'
/** Flagami są tylko w wersji web. Aplikacje iOS i Android dostają ten sam bundel, więc decyduje platforma w chwili startu. */
export const flagamiOn = typeof location !== 'undefined' && webOnly(location.protocol, (globalThis as any).Capacitor)
