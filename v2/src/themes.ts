/* Wygląd: 5 wariantów kolorystyczne × 3 tryby (jasny, ciemny, jak w systemie).
   Wariant → <html data-look="...">, tryb → <html data-scheme="light|dark"> (dla „systemowego” liczony z prefers-color-scheme). */
import { kv } from './infra/storage';
import { setMathLook } from './mathHost';

type Subj = 'math' | 'english' | 'hist' | 'przyroda' | 'polski';
/** [kolor przedmiotu, tło jasne, (opcjonalnie) kolor paska] */
type Ink = [string, string, string?];
interface Palette { vars: Record<string, string>; hub: Ink; subj: Record<Subj, Ink> }
/** kolory Math Adventure w danym wariancie: tło (deep, mid), akcent, tekst, opis */
interface Adv { deep: string; mid: string; cy: string; ink: string; mut: string }
export interface Look { id: string; name: string; desc: string; light: Palette; dark: Palette; css?: string; adv?: Adv }

export const LIGHT_STATUS = { '--red': '#B8372D', '--red-soft': '#FBE8E5', '--green': '#1D7A4C', '--green-soft': '#E0F2E7', '--amber': '#97620F', '--amber-soft': '#FBF1DA', '--shadow': 'rgba(38,50,58,.10)', 'color-scheme': 'light' };
export const DARK_STATUS = { '--red': '#FF8B80', '--red-soft': '#3A1F22', '--green': '#6CD29A', '--green-soft': '#16321F', '--amber': '#F0BC5A', '--amber-soft': '#382B15', '--shadow': 'rgba(0,0,0,.45)', 'color-scheme': 'dark' };
const CARDS = '.card,.mode,.subj,.dz,.task,.tchip,.opt,.les';

/** Bazowe kolory (dawny wariant „Obecny”) – tylko do testu kontrastu, nie ma go w wyborze. */
export const BASE_LOOK: Look = {
    id: 'obecny', name: 'Obecny', desc: 'Spokojne kolory przedmiotów (pierwotny wygląd)',
    light: { vars: { '--paper': '#F5F8F6', '--grid': '#E4EBE6', '--card': '#FFFFFF', '--fg': '#26323A', '--muted': '#5B6870', '--line': '#D4DED8', '--hl': '#FFF0B3', '--bar-fg': '#E8F0EE', '--bar-line': 'rgba(255,255,255,.35)', '--bar-on': '#FFFFFF', '--bar-on-fg': '#26323A', '--on-ink': '#FFFFFF' },
      hub: ['#2F6F6B', '#E1F0EE', '#24504D'], subj: { hist: ['#8A5A2B', '#F3E8DA', '#5E3E1E'], przyroda: ['#2E7549', '#E1F1E6', '#1F5233'], english: ['#3F65AE', '#E3EBF8', '#2C4A80'], math: ['#6F52A5', '#ECE6F6', '#4B3A78'], polski: ['#B0304A', '#FBE4E8', '#7E2236'] } },
    dark: { vars: { '--paper': '#141A1E', '--grid': '#1B2328', '--card': '#1B2328', '--fg': '#E4EBEA', '--muted': '#9AA8AB', '--line': '#2D3A40', '--hl': '#5E5014', '--bar-fg': '#D4E2E0', '--bar-line': 'rgba(255,255,255,.2)', '--bar-on': '#F2F6F5', '--bar-on-fg': '#141A1E', '--on-ink': '#101619' },
      hub: ['#8FD0CA', '#1E3A38', '#1E3A38'], subj: { hist: ['#E0B27E', '#3A2A18', '#3A2A18'], przyroda: ['#8BD1A4', '#17301F', '#17301F'], english: ['#9DB9EE', '#1C2B47', '#1C2B47'], math: ['#BBA6E8', '#2C2347', '#2C2347'], polski: ['#FF9AAE', '#3D1F27', '#3D1F27'] } },
  };

/* Warianty: KlasaUP (domyślny od 2026-12-03, kolory logo K⁴), Komiks, AquaSplash (od 2026-12-07 zamiast Płynnego szkła), Sumi-e, Zeszyt w kratkę, Czysty.
   Wytyczne kolorów: docs/KOLORY.md */
export const LOOKS: Look[] = [
  {
    adv: { deep: '#14062F', mid: '#3B0F8F', cy: '#D4FF1F', ink: '#F4EFFF', mut: '#C9BCF0' },
    id: 'klasaup', name: 'KlasaUp', desc: 'Kolory logo: fiolet i limonka, siatka jak na rysunku konstrukcyjnym',
    light: { vars: { '--paper': '#F5F1FF', '--grid': '#E7DEFC', '--card': '#FFFFFF', '--fg': '#1E1240', '--muted': '#574A78', '--line': '#DDD2F6', '--ol': '#DDD2F6', '--bar': '#5B12D6', '--bar-grad': 'linear-gradient(135deg,#8B2CF5 0%,#5B12D6 55%,#4510B8 100%)', '--bar-fg': '#FFFFFF', '--bar-line': 'rgba(255,255,255,.28)', '--bar-on': '#D4FF1F', '--bar-on-fg': '#2B0B73', '--hl': '#EEFFB8', '--on-ink': '#FFFFFF', '--day': '#5B12D6', '--day-fg': '#FFFFFF', '--lime': '#D4FF1F', '--lime-fg': '#2B0B73' },
      hub: ['#5B12D6', '#EEE6FF'], subj: { math: ['#6A1FE0', '#EFE6FF'], english: ['#1F5FD6', '#E2ECFF'], hist: ['#B4470F', '#FFE9DC'], przyroda: ['#16804F', '#DDF5E8'], polski: ['#B0304A', '#FBE4E8'] } },
    dark: { vars: { '--paper': '#110A24', '--grid': '#1C1238', '--card': '#1C1236', '--fg': '#F2EDFF', '--muted': '#B8ADDA', '--line': '#33255C', '--ol': '#33255C', '--bar': '#2A0D6B', '--bar-grad': 'linear-gradient(135deg,#4A16A8 0%,#2A0D6B 60%,#1E0A4D 100%)', '--bar-fg': '#F2EDFF', '--bar-line': 'rgba(242,237,255,.22)', '--bar-on': '#D4FF1F', '--bar-on-fg': '#1A0B40', '--hl': '#3A4710', '--on-ink': '#110A24', '--day': '#3B0F8F', '--day-fg': '#FFFFFF', '--lime': '#D4FF1F', '--lime-fg': '#1A0B40' },
      hub: ['#D4FF1F', '#2A1F4D'], subj: { math: ['#C9A8FF', '#2C1E52'], english: ['#8EB8FF', '#1B2A50'], hist: ['#FFB085', '#40261A'], przyroda: ['#7EE3AE', '#15382A'], polski: ['#FF9AAE', '#3D1F27'] } },
    css: `body{background-color:var(--paper);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:32px 32px;background-position:-1px -1px}
      .top{background:var(--bar-grad);border-bottom:0;box-shadow:0 4px 18px rgba(69,16,184,.28)}
      .brand,.brand small{color:var(--bar-fg)} .brand{font-family:'Inter',system-ui,sans-serif;font-weight:800;letter-spacing:.01em}
      h1,h2,h3,.subj b,.mode b,.dz-b b{font-family:'Inter',system-ui,sans-serif;letter-spacing:-.015em} h1{font-weight:800} h2{font-weight:800}
      ${CARDS}{border:1.5px solid var(--line);border-radius:18px;box-shadow:0 2px 0 var(--line)}
      .primary,.ghost,.soft,.chip,.days button,.seg{border-radius:14px}
      .day-card{background:var(--bar-grad);box-shadow:0 6px 20px rgba(69,16,184,.3)}
      .tabbar{border:1.5px solid var(--line);box-shadow:0 8px 28px rgba(69,16,184,.18)}
      .tabbar .tab.on{background:var(--lime);color:var(--lime-fg);box-shadow:0 3px 12px rgba(160,200,0,.45)}
      .brand-logo{border-radius:7px;box-shadow:none}`,
  },
  {
    adv: { deep: '#071B36', mid: '#0F3F7A', cy: '#4DA6FF', ink: '#EAF3FF', mut: '#A9CBF2' },
    id: 'komiks', name: 'Komiks', desc: 'Grube kontury, mocne kolory i cień jak w komiksie',
    light: { vars: { '--paper': '#EAF3FF', '--grid': '#A9CBF2', '--card': '#FFFFFF', '--fg': '#141414', '--muted': '#4A4A4A', '--line': '#141414', '--ol': '#141414', '--bar': '#4DA6FF', '--bar-fg': '#141414', '--bar-line': '#141414', '--bar-on': '#141414', '--bar-on-fg': '#4DA6FF', '--hl': '#BFDFFF', '--on-ink': '#FFFFFF' },
      hub: ['#7B2FF7', '#EFE4FF'], subj: { math: ['#7B2FF7', '#EFE4FF'], english: ['#0068E6', '#DDEBFF'], hist: ['#E35D00', '#FFE6D2'], przyroda: ['#00995F', '#D9F5E8'], polski: ['#B0304A', '#FBE4E8'] } },
    dark: { vars: { '--paper': '#1A1A1A', '--grid': '#2C2C2C', '--card': '#262626', '--fg': '#F5F5F5', '--muted': '#BDBDBD', '--line': '#F5F5F5', '--ol': '#F5F5F5', '--bar': '#4DA6FF', '--bar-fg': '#141414', '--bar-line': '#141414', '--bar-on': '#141414', '--bar-on-fg': '#4DA6FF', '--hl': '#163A5C', '--on-ink': '#141414' },
      hub: ['#B98BFF', '#33264D'], subj: { math: ['#B98BFF', '#33264D'], english: ['#5AA8FF', '#1B2D47'], hist: ['#FF9A4D', '#43291A'], przyroda: ['#3FD99A', '#173B2C'], polski: ['#FF9AAE', '#3D1F27'] } },
    css: `body{background-color:var(--paper);background-image:radial-gradient(var(--grid) 1.2px,transparent 1.4px);background-size:14px 14px}
      ${CARDS},.primary,.ghost,.soft,.chip,.slot,.step,.srow{border:3px solid var(--ol);box-shadow:4px 4px 0 var(--ol)}
      .top .nav button,.top .back{border:3px solid #141414;box-shadow:3px 3px 0 #141414}
      .primary:active,.mode:active,.subj:active{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--ol)}
      h1{font-family:'Bangers',var(--display);font-weight:400;letter-spacing:.04em;font-size:2.9rem}
      .brand,.brand small{color:#141414} .brand{font-family:'Bangers',var(--display);font-weight:400;letter-spacing:.06em;font-size:1.6rem}
      .top{border-bottom:3px solid #141414} .subj::before{height:12px;border-bottom:3px solid var(--ol)}
      .days button,.les-ic,.note{border:3px solid var(--ol);box-shadow:3px 3px 0 var(--ol)} .les.on .les-ic{box-shadow:none}
      h2{font-family:'Bangers',var(--display);font-weight:400;letter-spacing:.05em;font-size:1.7rem}`,
  },
  {
    /* AquaSplash (zamiast „Płynnego szkła”, 2026-12-07): paleta ze wzornika – turkus #5FBABD, lawenda #C5C8D9, róż #FFA8B0, brzoskwinia #F7CB9E.
       Pastele służą jako tła i plamy; tekst i ikony w ciemniejszych odcieniach tych samych barw (kontrast pilnuje resolved()). */
    adv: { deep: '#0E2A2C', mid: '#1E5C5F', cy: '#FFA8B0', ink: '#EAF6F6', mut: '#A9C9CB' },
    id: 'aqua', name: 'AquaSplash', desc: 'Turkus, lawenda, róż i brzoskwinia – miękkie plamy koloru jak akwarela',
    light: { vars: { '--paper': '#F2F3F8', '--grid': '#F2F3F8', '--card': '#FFFFFF', '--fg': '#17303A', '--muted': '#4A5A68', '--line': '#D9DCE8', '--bar': '#5FBABD', '--bar-grad': 'linear-gradient(135deg,#7CCBCD 0%,#5FBABD 55%,#4BA7AA 100%)', '--bar-fg': '#0D3133', '--bar-line': 'rgba(13,49,51,.22)', '--bar-on': '#0D3133', '--bar-on-fg': '#FFFFFF', '--hl': '#FDE3C9', '--on-ink': '#FFFFFF', '--day': '#5FBABD', '--day-fg': '#0D3133', '--lime': '#FFA8B0', '--lime-fg': '#3A0E16',
        '--splash': 'radial-gradient(38% 30% at 8% 6%,rgba(95,186,189,.35) 0,transparent 70%),radial-gradient(34% 28% at 95% 18%,rgba(255,168,176,.35) 0,transparent 70%),radial-gradient(42% 34% at 85% 92%,rgba(247,203,158,.40) 0,transparent 70%),radial-gradient(38% 32% at 6% 88%,rgba(197,200,217,.55) 0,transparent 70%)' },
      hub: ['#1F7F82', '#DDF1F1'], subj: { math: ['#1F7F82', '#DDF1F1'], english: ['#B83A52', '#FFE5E8'], hist: ['#A3561A', '#FDEBD8'], przyroda: ['#4C5690', '#E7E8F2'], polski: ['#B0304A', '#FBE4E8'] } },
    dark: { vars: { '--paper': '#0F1B1E', '--grid': '#0F1B1E', '--card': '#182A2E', '--fg': '#EAF4F4', '--muted': '#A8BCC0', '--line': '#2A3F44', '--bar': '#163538', '--bar-grad': 'linear-gradient(135deg,#1E4A4D 0%,#163538 60%,#10282A 100%)', '--bar-fg': '#E6F6F6', '--bar-line': 'rgba(230,246,246,.22)', '--bar-on': '#5FBABD', '--bar-on-fg': '#0B2224', '--hl': '#4A3822', '--on-ink': '#0F1B1E', '--day': '#1E4A4D', '--day-fg': '#FFFFFF', '--lime': '#FFA8B0', '--lime-fg': '#3A0E16',
        '--splash': 'radial-gradient(38% 30% at 8% 6%,rgba(95,186,189,.22) 0,transparent 70%),radial-gradient(34% 28% at 95% 18%,rgba(255,168,176,.16) 0,transparent 70%),radial-gradient(42% 34% at 85% 92%,rgba(247,203,158,.14) 0,transparent 70%),radial-gradient(38% 32% at 6% 88%,rgba(197,200,217,.14) 0,transparent 70%)' },
      hub: ['#7FD3D5', '#173A3C'], subj: { math: ['#7FD3D5', '#173A3C'], english: ['#FFA8B0', '#3D2228'], hist: ['#F7CB9E', '#3B2C1C'], przyroda: ['#C5C8D9', '#272B3E'], polski: ['#FF9AAE', '#3D1F27'] } },
    css: `body{background-color:var(--paper);background-image:var(--splash);background-attachment:fixed}
      ${CARDS}{border:1.5px solid var(--line);border-radius:22px;box-shadow:0 6px 18px rgba(23,48,58,.07)}
      .primary,.ghost,.soft,.chip,.days button,.seg,.nav button,.back{border-radius:999px}
      .top{background:var(--bar-grad);border-bottom:0;box-shadow:0 6px 20px rgba(23,48,58,.12)}
      .brand,.brand small{color:var(--bar-fg)} .brand{font-weight:800}
      .day-card{background:var(--bar-grad);color:var(--day-fg)}
      .tabbar{border:1.5px solid var(--line);box-shadow:0 8px 26px rgba(23,48,58,.14)}
      .tabbar .tab.on{background:var(--lime);color:var(--lime-fg)}
      .subj::before{height:0}`,
  },
  {
    adv: { deep: '#141311', mid: '#3A1E1A', cy: '#F08A80', ink: '#EFEADF', mut: '#B5AD9E' },
    id: 'sumie', name: 'Sumi-e', desc: 'Japonia: czarny tusz, pędzel i czerwona pieczątka hanko',
    light: { vars: { '--paper': '#F7F4EC', '--grid': '#F7F4EC', '--card': '#FFFFFF', '--fg': '#1C1A17', '--muted': '#5F594F', '--line': '#D8D1C2', '--bar': '#1C1A17', '--bar-fg': '#F7F4EC', '--bar-line': 'rgba(247,244,236,.3)', '--bar-on': '#B32A24', '--bar-on-fg': '#FFFFFF', '--hl': '#F3E3A0', '--on-ink': '#FFFFFF' },
      hub: ['#B32A24', '#F8E3DF'], subj: { math: ['#4B3F8F', '#E8E5F3'], english: ['#1F4E79', '#E1EAF2'], hist: ['#8A4B1F', '#F2E5D8'], przyroda: ['#2E5E3A', '#E0ECE2'], polski: ['#B0304A', '#FBE4E8'] } },
    dark: { vars: { '--paper': '#141311', '--grid': '#141311', '--card': '#1F1D1A', '--fg': '#EFEADF', '--muted': '#B5AD9E', '--line': '#3A362F', '--bar': '#0B0A09', '--bar-fg': '#EFEADF', '--bar-line': 'rgba(239,234,223,.25)', '--bar-on': '#F08A80', '--bar-on-fg': '#141311', '--hl': '#4E4420', '--on-ink': '#141311' },
      hub: ['#F08A80', '#3D201D'], subj: { math: ['#B3A8F0', '#2B2740'], english: ['#8DB8E3', '#1C2A38'], hist: ['#E0A878', '#3A2A1C'], przyroda: ['#8CC79A', '#1E3022'], polski: ['#FF9AAE', '#3D1F27'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border-radius:3px;border:1px solid var(--line);border-left:6px solid var(--fg);box-shadow:none}
      .opt,.les{border-left-width:6px} .primary,.ghost,.soft,.chip,.days button{border-radius:3px}
      .top{border-bottom:4px solid var(--bar-on)} .subj::before{height:0}
      h1,h2,.subj b,.mode b,.dz-b b,.les-x b{font-family:'Shippori Mincho',Georgia,serif;font-weight:700}
      .brand{font-family:'Yuji Syuku','Shippori Mincho',serif;font-weight:400;font-size:1.5rem}`,
  },
  {
    adv: { deep: '#0F1F44', mid: '#24448A', cy: '#9DB6F0', ink: '#E6ECF8', mut: '#A9B8D2' },
    id: 'zeszyt', name: 'Zeszyt w kratkę', desc: 'Kratka, niebieska okładka, odręczne nagłówki',
    light: { vars: { '--paper': '#FBFCFF', '--grid': '#DCE7F7', '--card': '#FFFFFF', '--fg': '#1E2A44', '--muted': '#55627A', '--line': '#C9D6EC', '--bar': '#2A4D8F', '--bar-fg': '#E3ECFA', '--bar-line': 'rgba(255,255,255,.35)', '--bar-on': '#FFFFFF', '--bar-on-fg': '#1E2A44', '--hl': '#FFF3A8', '--on-ink': '#FFFFFF', '--margin': '#F3A6A6' },
      hub: ['#2A4D8F', '#E3EAF7'], subj: { math: ['#3F51B5', '#E6E9F8'], english: ['#1E6FB8', '#E1EEFA'], hist: ['#A0522D', '#F6E7DD'], przyroda: ['#2E7D4F', '#E1F2E8'], polski: ['#B0304A', '#FBE4E8'] } },
    dark: { vars: { '--paper': '#121A2B', '--grid': '#1C2840', '--card': '#17223A', '--fg': '#E6ECF8', '--muted': '#9AA9C4', '--line': '#2A3A5C', '--bar': '#0F1F44', '--bar-fg': '#CFE0FF', '--bar-line': 'rgba(207,224,255,.25)', '--bar-on': '#FFFFFF', '--bar-on-fg': '#121A2B', '--hl': '#4A4420', '--on-ink': '#0E1525', '--margin': '#7A3A44' },
      hub: ['#9DB6F0', '#22305A'], subj: { math: ['#9AA8FF', '#262E55'], english: ['#7FB8F0', '#1B3150'], hist: ['#E2A27A', '#3A2A22'], przyroda: ['#7FCF9F', '#1A3628'], polski: ['#FF9AAE', '#3D1F27'] } },
    css: `body{background-color:var(--paper);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:22px 22px}
      h1,h2,.subj b,.dz-b b{font-family:var(--hand);font-weight:700;letter-spacing:.01em} h1{font-size:2.7rem} h2{font-size:1.7rem}
      .brand{font-family:var(--hand);font-size:1.7rem;font-weight:700}
      ${CARDS}{border-color:var(--line);box-shadow:0 2px 0 var(--line)} main{border-left:2px solid var(--margin);padding-left:18px}`,
  },
  {
    adv: { deep: '#11151E', mid: '#2D3A63', cy: '#AFC2F5', ink: '#E8ECF5', mut: '#A6AFC2' },
    id: 'czysty', name: 'Czysty', desc: 'Spokojny i przejrzysty: jasne tło, granatowe akcenty, pastelowe przedmioty',
    light: { vars: { '--paper': '#F1F3F9', '--grid': '#F1F3F9', '--card': '#FFFFFF', '--fg': '#1F2A44', '--muted': '#5B6478', '--line': '#E2E6EF', '--ol': '#E2E6EF', '--bar': '#F1F3F9', '--bar-fg': '#1F2A44', '--bar-line': '#E2E6EF', '--bar-on': '#2D3A63', '--bar-on-fg': '#FFFFFF', '--hl': '#E4E9F8', '--on-ink': '#FFFFFF', '--day': '#2D3A63', '--day-fg': '#FFFFFF', '--display': "'Inter',system-ui,sans-serif", '--body': "'Inter',system-ui,sans-serif" },
      hub: ['#2D3A63', '#E4E9F8'], subj: { math: ['#3550A0', '#DFE7FA'], english: ['#6A4FA3', '#ECE5F8'], hist: ['#9A4A26', '#F6E5DA'], przyroda: ['#356B3F', '#E3EFE5'], polski: ['#B0304A', '#FBE4E8'] } },
    dark: { vars: { '--paper': '#11151E', '--grid': '#11151E', '--card': '#1A2030', '--fg': '#E8ECF5', '--muted': '#A6AFC2', '--line': '#2A3247', '--ol': '#2A3247', '--bar': '#11151E', '--bar-fg': '#E8ECF5', '--bar-line': '#2A3247', '--bar-on': '#AFC2F5', '--bar-on-fg': '#11151E', '--hl': '#26304A', '--on-ink': '#11151E', '--day': '#24305A', '--day-fg': '#FFFFFF', '--display': "'Inter',system-ui,sans-serif", '--body': "'Inter',system-ui,sans-serif" },
      hub: ['#AFC2F5', '#232C45'], subj: { math: ['#A9BDF5', '#1F2A47'], english: ['#C7B2F0', '#2A2340'], hist: ['#EDB28F', '#38261C'], przyroda: ['#9ED3A8', '#1C3022'], polski: ['#FF9AAE', '#3D1F27'] } },
    css: `body{background:var(--paper);font-family:'Inter',system-ui,-apple-system,sans-serif}
      ${CARDS}{border:0;border-radius:20px;box-shadow:0 1px 2px rgba(20,30,60,.06)}
      .primary,.ghost,.soft,.chip,.days button,.seg{border-radius:14px}
      .primary{border:0} .soft,.ghost{border-width:1.5px}
      h1,h2,h3,.brand,.subj b,.mode b,.dz-b b{font-family:'Inter',system-ui,sans-serif;letter-spacing:-.01em}
      h1{font-weight:800} h2{font-weight:700} .brand,.brand small{color:var(--bar-fg)} .brand{font-weight:800;letter-spacing:.01em}
      .top{border-bottom:0;box-shadow:none} .subj::before{display:none}
      .tabbar{border:0;box-shadow:0 6px 24px rgba(20,30,60,.12)}
      .subj-panel{background:transparent;border:0;padding:0;box-shadow:none}`,
  },
];

/* ---------- czytelność: automatyczna korekta kontrastu (WCAG AA 4.5:1) ---------- */
const hex = (c: string) => { const m = c.trim().match(/^#([0-9a-f]{6})$/i); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const toHex = (r: number[]) => '#' + r.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const lum = (rgb: number[]) => { const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const ratio = (a: string, b: string) => { const x = hex(a), y = hex(b); if (!x || !y) return 99; const l1 = lum(x), l2 = lum(y); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
/** przyciemnia (jasny tryb) albo rozjaśnia (ciemny) kolor, aż osiągnie kontrast min ze wszystkimi tłami */
export function ensure(fg: string, bgs: string[], min: number, dark: boolean): string {
  let c = hex(fg); if (!c) return fg; const target = dark ? 255 : 0;
  for (let i = 0; i < 40 && bgs.some(b => ratio(toHex(c!), b) < min); i++) c = c.map(v => v + (target - v) * 0.06);
  return toHex(c);
}
/** paleta po korekcie kontrastu – używana przez CSS i przez test czytelności */
export function resolved(l: Look, sc: 'light' | 'dark'): Palette {
  const p = l[sc], dark = sc === 'dark', v = { ...p.vars };
  const paper = v['--paper'], card = v['--card'];
  if (v['--muted']) v['--muted'] = ensure(v['--muted'], [paper, card, p.hub[1], ...Object.values(p.subj).map(i => i[1])], 4.6, dark);
  if (v['--bar-fg'] && v['--bar']) v['--bar-fg'] = ensure(v['--bar-fg'], [v['--bar']], 4.6, !dark ? ratio('#FFFFFF', v['--bar']) > ratio('#000000', v['--bar']) : true);
  const onInk = v['--on-ink'] || '#FFFFFF';
  const fix = (i: Ink): Ink => {
    // kolor przedmiotu musi być czytelny na tle, karcie, swoim jasnym tle i pod napisem na przycisku
    let ink = ensure(i[0], [paper, card, i[1]], 4.6, dark);
    if (ratio(onInk, ink) < 4.6) ink = ensure(ink, [onInk], 4.6, !dark);
    return [ink, i[1], i[2]];
  };
  return { vars: v, hub: fix(p.hub), subj: Object.fromEntries(Object.entries(p.subj).map(([k, i]) => [k, fix(i)])) as Record<Subj, Ink> };
}

export const MODES = [['system', 'Jak w systemie'], ['light', 'Jasny'], ['dark', 'Ciemny']] as const;
export type Mode = typeof MODES[number][0];

/** Cały CSS wariantów i trybów. Działa na <html> i na podglądach .lp[data-look] w panelu ustawień. */
export function looksCSS(): string {
  const decl = (v: Record<string, string>) => Object.entries(v).map(([k, x]) => `${k}:${x}`).join(';');
  const inkDecl = (i: Ink) => `--ink:${i[0]};--ink-soft:${i[1]}${i[2] ? `;--bar:${i[2]}` : ''}`;
  let out = '';
  for (const l of LOOKS) {
    for (const sc of ['light', 'dark'] as const) {
      const p = resolved(l, sc);
      const R = sc === 'light' ? `html:root[data-look="${l.id}"]` : `html:root[data-look="${l.id}"][data-scheme="dark"]`;
      const L = sc === 'light' ? `.lp[data-look="${l.id}"]` : `html[data-scheme="dark"] .lp[data-look="${l.id}"]`;
      const cs = Object.entries(p.subj).map(([k, i]) => `--c-${k}:${i[0]};--cs-${k}:${i[1]}`).join(';');
      out += `${R},${L}{${decl({ ...(sc === 'light' ? LIGHT_STATUS : DARK_STATUS), ...p.vars })};${cs}}\n`;
      out += `${R}:not([data-subj]),${L}{${inkDecl(p.hub)}}\n`;
      for (const [k, i] of Object.entries(p.subj)) out += `${R}[data-subj="${k}"]{${inkDecl(i)}}\n`;
    }
    if (l.adv) out += `html:root[data-look="${l.id}"]{--adv-deep:${l.adv.deep};--adv-mid:${l.adv.mid};--adv-cy:${l.adv.cy};--adv-ink:${l.adv.ink};--adv-mut:${l.adv.mut}}\n`;
    if (l.css) out += l.css.split('}').map(r => r.trim()).filter(Boolean).map(r => {
      const [sel, body] = r.split('{');
      return sel.split(',').map(x => `html[data-look="${l.id}"] ${x.trim()}`).join(',') + '{' + body + '}';
    }).join('\n') + '\n';
  }
  return out;
}

const KEY = 'sprawdziany-look', MKEY = 'sprawdziany-mode';
const get = (k: string, d: string) => { try { return kv.getItem(k) || d; } catch { return d; } };
/** domyślny wygląd aplikacji: KlasaUP (kolory logo); wcześniej Komiks */
export const DEFAULT_LOOK = 'klasaup';
/** jednorazowo (nowa identyfikacja 2026-12-03) każdy dostaje motyw KlasaUP; potem zapisany wybór ma pierwszeństwo */
const IDENT_KEY = 'sprawdziany-look-ident-v1';
try { if (typeof localStorage !== 'undefined' && !kv.getItem(IDENT_KEY)) { kv.setItem(KEY, DEFAULT_LOOK); kv.setItem(IDENT_KEY, '1'); } } catch { /* */ }
export const getLook = () => { let v = get(KEY, DEFAULT_LOOK); if (v === 'szklo') v = 'aqua'; /* Płynne szkło → AquaSplash */ return LOOKS.some(l => l.id === v) ? v : DEFAULT_LOOK; };
export const getMode = (): Mode => { const v = get(MKEY, 'system'); return (MODES.some(m => m[0] === v) ? v : 'system') as Mode; };
const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
export const scheme = (): 'light' | 'dark' => { const m = getMode(); return m === 'system' ? (mq?.matches ? 'dark' : 'light') : m; };

/** ustawia wariant i tryb na dokumencie (moduł matematyki ma własne data-theme light/dark) */
export function applyLook(doc: Document, frame = false) {
  const h = doc.documentElement; const l = getLook();
    h.dataset.look = l;
  h.dataset.scheme = scheme(); h.dataset.theme = scheme();
}
/** atrybuty wyglądu dla modułu matematyki (bez iframe) */
export const lookAttrs = (): Record<string, string> => ({ look: getLook(), scheme: scheme(), theme: scheme() });
/** aplikacja na Androidzie: kolor ikon paska stanu i nawigacji dopasowany do tła pod nimi.
    Nowszy WebView (Chromium 140+) rysuje pod paskami (viewport-fit=cover) – tło to nagłówek i strona;
    starszy odsuwa stronę od pasków – wtedy pasek ma tło okna systemu, więc styl „DEFAULT”. */
function syncSystemBars() {
  const c = (globalThis as { Capacitor?: { nativePromise?: (p: string, m: string, o: object) => Promise<unknown>; getPlatform?: () => string } }).Capacitor;
  if (!c?.nativePromise || c.getPlatform?.() !== 'android' || typeof document === 'undefined' || !document.body) return;
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:env(safe-area-inset-top,0px);visibility:hidden;pointer-events:none';
  document.body.appendChild(probe); const edge = probe.getBoundingClientRect().height > 0; probe.remove();
  const css = getComputedStyle(document.documentElement);
  const style = (bg: string) => { bg = bg.trim(); if (!edge || !hex(bg)) return 'DEFAULT'; return ratio(bg, '#FFFFFF') >= ratio(bg, '#000000') ? 'DARK' : 'LIGHT'; };
  c.nativePromise('SystemBars', 'setStyle', { style: style(css.getPropertyValue('--bar')), bar: 'StatusBar' }).catch(() => { /* starszy Capacitor */ });
  c.nativePromise('SystemBars', 'setStyle', { style: style(css.getPropertyValue('--paper')), bar: 'NavigationBar' }).catch(() => { /* */ });
}
export function applyAll() {
  applyLook(document);
  const mh = document.getElementById('math-host')?.shadowRoot;
  if (mh) setMathLook(mh, lookAttrs());
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bar').trim() || '#2F4F4F');
  syncSystemBars();
}
export function setLook(id: string) { try { kv.setItem(KEY, id); } catch { /* */ } applyAll(); }
export function setMode(m: Mode) { try { kv.setItem(MKEY, m); } catch { /* */ } applyAll(); }
mq?.addEventListener?.('change', () => { if (getMode() === 'system') applyAll(); });

export const FONTS = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&family=Caveat:wght@600;700&family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700;800&family=Bangers&family=Zen+Maru+Gothic:wght@500;700&family=Shippori+Mincho:wght@600;700&family=Yuji+Syuku&family=Dela+Gothic+One&display=swap';
