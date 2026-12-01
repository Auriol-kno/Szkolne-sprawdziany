/* Wygląd: 13 wariantów (w tym 5 japońskich) kolorystycznych × 3 tryby (jasny, ciemny, jak w systemie).
   Wariant → <html data-look="...">, tryb → <html data-scheme="light|dark"> (dla „systemowego” liczony z prefers-color-scheme). */

type Subj = 'math' | 'english' | 'hist' | 'przyroda';
/** [kolor przedmiotu, tło jasne, (opcjonalnie) kolor paska] */
type Ink = [string, string, string?];
interface Palette { vars: Record<string, string>; hub: Ink; subj: Record<Subj, Ink> }
export interface Look { id: string; name: string; desc: string; light: Palette; dark: Palette; css?: string }

export const LIGHT_STATUS = { '--red': '#B8372D', '--red-soft': '#FBE8E5', '--green': '#1D7A4C', '--green-soft': '#E0F2E7', '--amber': '#97620F', '--amber-soft': '#FBF1DA', '--shadow': 'rgba(38,50,58,.10)', 'color-scheme': 'light' };
export const DARK_STATUS = { '--red': '#FF8B80', '--red-soft': '#3A1F22', '--green': '#6CD29A', '--green-soft': '#16321F', '--amber': '#F0BC5A', '--amber-soft': '#382B15', '--shadow': 'rgba(0,0,0,.45)', 'color-scheme': 'dark' };
const CARDS = '.card,.mode,.subj,.dz,.task,.tchip,.opt,.les';

export const LOOKS: Look[] = [
  {
    id: 'obecny', name: 'Obecny', desc: 'Spokojne kolory przedmiotów (pierwotny wygląd)',
    light: { vars: { '--paper': '#F5F8F6', '--grid': '#E4EBE6', '--card': '#FFFFFF', '--fg': '#26323A', '--muted': '#5B6870', '--line': '#D4DED8', '--hl': '#FFF0B3', '--bar-fg': '#E8F0EE', '--bar-line': 'rgba(255,255,255,.35)', '--bar-on': '#FFFFFF', '--bar-on-fg': '#26323A', '--on-ink': '#FFFFFF' },
      hub: ['#2F6F6B', '#E1F0EE', '#24504D'], subj: { hist: ['#8A5A2B', '#F3E8DA', '#5E3E1E'], przyroda: ['#2E7549', '#E1F1E6', '#1F5233'], english: ['#3F65AE', '#E3EBF8', '#2C4A80'], math: ['#6F52A5', '#ECE6F6', '#4B3A78'] } },
    dark: { vars: { '--paper': '#141A1E', '--grid': '#1B2328', '--card': '#1B2328', '--fg': '#E4EBEA', '--muted': '#9AA8AB', '--line': '#2D3A40', '--hl': '#5E5014', '--bar-fg': '#D4E2E0', '--bar-line': 'rgba(255,255,255,.2)', '--bar-on': '#F2F6F5', '--bar-on-fg': '#141A1E', '--on-ink': '#101619' },
      hub: ['#8FD0CA', '#1E3A38', '#1E3A38'], subj: { hist: ['#E0B27E', '#3A2A18', '#3A2A18'], przyroda: ['#8BD1A4', '#17301F', '#17301F'], english: ['#9DB9EE', '#1C2B47', '#1C2B47'], math: ['#BBA6E8', '#2C2347', '#2C2347'] } },
  },
  {
    id: 'zeszyt', name: 'Zeszyt w kratkę', desc: 'Kratka, niebieska okładka, odręczne nagłówki',
    light: { vars: { '--paper': '#FBFCFF', '--grid': '#DCE7F7', '--card': '#FFFFFF', '--fg': '#1E2A44', '--muted': '#55627A', '--line': '#C9D6EC', '--bar': '#2A4D8F', '--bar-fg': '#E3ECFA', '--bar-line': 'rgba(255,255,255,.35)', '--bar-on': '#FFFFFF', '--bar-on-fg': '#1E2A44', '--hl': '#FFF3A8', '--on-ink': '#FFFFFF', '--margin': '#F3A6A6' },
      hub: ['#2A4D8F', '#E3EAF7'], subj: { math: ['#3F51B5', '#E6E9F8'], english: ['#1E6FB8', '#E1EEFA'], hist: ['#A0522D', '#F6E7DD'], przyroda: ['#2E7D4F', '#E1F2E8'] } },
    dark: { vars: { '--paper': '#121A2B', '--grid': '#1C2840', '--card': '#17223A', '--fg': '#E6ECF8', '--muted': '#9AA9C4', '--line': '#2A3A5C', '--bar': '#0F1F44', '--bar-fg': '#CFE0FF', '--bar-line': 'rgba(207,224,255,.25)', '--bar-on': '#FFFFFF', '--bar-on-fg': '#121A2B', '--hl': '#4A4420', '--on-ink': '#0E1525', '--margin': '#7A3A44' },
      hub: ['#9DB6F0', '#22305A'], subj: { math: ['#9AA8FF', '#262E55'], english: ['#7FB8F0', '#1B3150'], hist: ['#E2A27A', '#3A2A22'], przyroda: ['#7FCF9F', '#1A3628'] } },
    css: `body{background-color:var(--paper);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:22px 22px}
      h1,h2,.subj b,.dz-b b{font-family:var(--hand);font-weight:700;letter-spacing:.01em} h1{font-size:2.7rem} h2{font-size:1.7rem}
      .brand{font-family:var(--hand);font-size:1.7rem;font-weight:700}
      ${CARDS}{border-color:var(--line);box-shadow:0 2px 0 var(--line)} main{border-left:2px solid var(--margin);padding-left:18px}`,
  },
  {
    id: 'pastel', name: 'Pastele', desc: 'Miękkie, zaokrąglone kolory i okrągła czcionka',
    light: { vars: { '--paper': '#FFF6F1', '--grid': '#FFF6F1', '--card': '#FFFFFF', '--fg': '#3B3346', '--muted': '#7A6F86', '--line': '#F0E2EA', '--bar': '#F7DCEB', '--bar-fg': '#5A3E66', '--bar-line': 'rgba(90,62,102,.25)', '--bar-on': '#5A3E66', '--bar-on-fg': '#FFFFFF', '--hl': '#FFE9A8', '--on-ink': '#FFFFFF', '--soft-shadow': 'rgba(150,110,140,.14)' },
      hub: ['#8A6BD6', '#F1EBFC'], subj: { math: ['#8A6BD6', '#F1EBFC'], english: ['#4B8BD6', '#E8F1FC'], hist: ['#D0844A', '#FCEEE3'], przyroda: ['#45A577', '#E4F5EC'] } },
    dark: { vars: { '--paper': '#221D29', '--grid': '#221D29', '--card': '#2C2535', '--fg': '#F1E9F5', '--muted': '#B8A9C4', '--line': '#3A3145', '--bar': '#3A2D44', '--bar-fg': '#F3D9EA', '--bar-line': 'rgba(243,217,234,.25)', '--bar-on': '#F3D9EA', '--bar-on-fg': '#2C2535', '--hl': '#5A4A2A', '--on-ink': '#221D29', '--soft-shadow': 'rgba(0,0,0,.35)' },
      hub: ['#C3AEFF', '#3A3158'], subj: { math: ['#C3AEFF', '#3A3158'], english: ['#9CC6FF', '#24344F'], hist: ['#F2B88C', '#45322A'], przyroda: ['#95DDB7', '#21392F'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border-radius:24px;border-color:transparent;box-shadow:0 8px 24px var(--soft-shadow)}
      .task{border:2px solid var(--ink-soft)} .primary,.ghost,.soft,.nav button,.back,.chip{border-radius:999px}
      .brand,.brand small{color:var(--bar-fg)} h1,h2,.subj b,.dz-b b,.mode b,.tn{font-family:'Fredoka','Baloo 2',system-ui,sans-serif;font-weight:600}
      .subj::before{height:0} .subj .big-ic,.dz-n{border-radius:50%}`,
  },
  {
    id: 'kosmos', name: 'Kosmos', desc: 'Gwiazdy i świecące kolory (jasny tryb – poranne niebo)',
    light: { vars: { '--paper': '#EEF0FF', '--grid': '#EEF0FF', '--card': '#FFFFFF', '--fg': '#1B2150', '--muted': '#545C8F', '--line': '#D4D9F5', '--bar': '#1B2150', '--bar-fg': '#DDE2FF', '--bar-line': 'rgba(221,226,255,.3)', '--bar-on': '#FFD86B', '--bar-on-fg': '#1B2150', '--on-ink': '#FFFFFF', '--hl': '#FFF0A8', '--star': '#B8BFEA', '--glow': 'rgba(0,0,0,.08)' },
      hub: ['#6C4CE0', '#ECE7FF'], subj: { math: ['#6C4CE0', '#ECE7FF'], english: ['#1F7AD6', '#E2EFFC'], hist: ['#C46A14', '#FBEBDB'], przyroda: ['#148A55', '#DFF3E9'] } },
    dark: { vars: { '--paper': '#0E1330', '--grid': '#0E1330', '--card': '#182049', '--fg': '#EEF1FF', '--muted': '#A9B2E2', '--line': '#2D3974', '--bar': '#090C24', '--bar-fg': '#C9D1FF', '--bar-line': 'rgba(201,209,255,.25)', '--bar-on': '#FFD86B', '--bar-on-fg': '#0E1330', '--on-ink': '#0E1330', '--hl': '#4B3F8F', '--star': '#FFFFFF', '--glow': 'rgba(0,0,0,.35)',
      '--red': '#FF8F8F', '--red-soft': '#3B1F35', '--green': '#7EE6A8', '--green-soft': '#173A35', '--amber': '#FFC46B', '--amber-soft': '#3A2F24' },
      hub: ['#B9A0FF', '#2A2560'], subj: { math: ['#B9A0FF', '#2A2560'], english: ['#7CC4FF', '#1D2F5E'], hist: ['#FFC07A', '#3A2B30'], przyroda: ['#7EE6A8', '#173A3C'] } },
    css: `body{background-color:var(--paper);background-image:radial-gradient(1.2px 1.2px at 20px 30px,var(--star) 50%,transparent 52%),radial-gradient(1px 1px at 130px 90px,var(--star) 50%,transparent 52%),radial-gradient(1.6px 1.6px at 210px 170px,var(--star) 50%,transparent 52%),radial-gradient(1px 1px at 70px 200px,var(--star) 50%,transparent 52%);background-size:250px 230px}
      ${CARDS}{border-color:var(--line);box-shadow:0 10px 30px var(--glow)}
      .subj:hover,.mode:hover,.dz:hover{box-shadow:0 0 22px color-mix(in srgb,var(--c,var(--ink)) 45%,transparent)}
      .top{border-bottom:1px solid var(--line)}`,
  },
  {
    id: 'natura', name: 'Las', desc: 'Ciepły beż, zielenie i drewno – spokojnie i naturalnie',
    light: { vars: { '--paper': '#F3EEE2', '--grid': '#F3EEE2', '--card': '#FFFDF7', '--fg': '#2F3A2C', '--muted': '#6A705E', '--line': '#DCD2BE', '--bar': '#3E5C3A', '--bar-fg': '#E8F0DF', '--bar-line': 'rgba(232,240,223,.35)', '--bar-on': '#F2D58A', '--bar-on-fg': '#2F3A2C', '--hl': '#F5E3A3', '--on-ink': '#FFFFFF', '--accent2': '#8DB580', '--wood': '#E6DCC8' },
      hub: ['#4C7A3D', '#E5EFDD'], subj: { math: ['#6B5B95', '#ECE8F3'], english: ['#3D6E8F', '#E3EDF3'], hist: ['#9A5B2E', '#F3E6D9'], przyroda: ['#4C7A3D', '#E5EFDD'] } },
    dark: { vars: { '--paper': '#1B1F17', '--grid': '#1B1F17', '--card': '#242A1F', '--fg': '#E9EEDF', '--muted': '#A9B19B', '--line': '#39412F', '--bar': '#22311F', '--bar-fg': '#D9E6CB', '--bar-line': 'rgba(217,230,203,.25)', '--bar-on': '#E8C979', '--bar-on-fg': '#1B1F17', '--hl': '#4F4620', '--on-ink': '#1B1F17', '--accent2': '#4E6B44', '--wood': '#2E3427' },
      hub: ['#9CCB86', '#243321'], subj: { math: ['#B7A5DC', '#2E2A3A'], english: ['#8FB9D6', '#1F2E38'], hist: ['#DDA77A', '#3A2C20'], przyroda: ['#9CCB86', '#243321'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border-radius:10px;border-width:2px;border-color:var(--line);box-shadow:0 3px 0 var(--wood)}
      .top{border-bottom:5px solid var(--accent2)} .subj::before{height:12px}`,
  },
  {
    id: 'komiks', name: 'Komiks', desc: 'Grube kontury, mocne kolory i cień jak w komiksie',
    light: { vars: { '--paper': '#FFF8D9', '--grid': '#EADB8E', '--card': '#FFFFFF', '--fg': '#141414', '--muted': '#4A4A4A', '--line': '#141414', '--ol': '#141414', '--bar': '#FFD23F', '--bar-fg': '#141414', '--bar-line': '#141414', '--bar-on': '#141414', '--bar-on-fg': '#FFD23F', '--hl': '#FFE45E', '--on-ink': '#FFFFFF' },
      hub: ['#7B2FF7', '#EFE4FF'], subj: { math: ['#7B2FF7', '#EFE4FF'], english: ['#0068E6', '#DDEBFF'], hist: ['#E35D00', '#FFE6D2'], przyroda: ['#00995F', '#D9F5E8'] } },
    dark: { vars: { '--paper': '#1A1A1A', '--grid': '#2C2C2C', '--card': '#262626', '--fg': '#F5F5F5', '--muted': '#BDBDBD', '--line': '#F5F5F5', '--ol': '#F5F5F5', '--bar': '#FFD23F', '--bar-fg': '#141414', '--bar-line': '#141414', '--bar-on': '#141414', '--bar-on-fg': '#FFD23F', '--hl': '#5C4F12', '--on-ink': '#141414' },
      hub: ['#B98BFF', '#33264D'], subj: { math: ['#B98BFF', '#33264D'], english: ['#5AA8FF', '#1B2D47'], hist: ['#FF9A4D', '#43291A'], przyroda: ['#3FD99A', '#173B2C'] } },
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
    id: 'szklo', name: 'Płynne szkło', desc: 'Trend 2026 (Liquid Glass): przezroczyste karty na kolorowej zorzy',
    light: { vars: { '--paper': '#EEF1FA', '--grid': '#EEF1FA', '--card': '#F7F8FC', '--glass': 'rgba(255,255,255,.62)', '--glass-bar': 'rgba(255,255,255,.55)', '--glass-edge': 'rgba(255,255,255,.85)', '--fg': '#1A2033', '--muted': '#4D566E', '--line': '#D5DBEA', '--bar': '#EEF1F8', '--bar-fg': '#1A2033', '--bar-line': 'rgba(26,32,51,.18)', '--bar-on': '#1A2033', '--bar-on-fg': '#FFFFFF', '--hl': '#FFF1A6', '--on-ink': '#FFFFFF',
        '--aurora': 'radial-gradient(40% 35% at 15% 10%,#B9D4FF 0,transparent 70%),radial-gradient(35% 30% at 85% 20%,#FFC7E6 0,transparent 70%),radial-gradient(45% 40% at 70% 85%,#BFF3E0 0,transparent 70%),radial-gradient(40% 35% at 10% 90%,#E3D2FF 0,transparent 70%)' },
      hub: ['#5B3FE0', '#E9E4FF'], subj: { math: ['#5B3FE0', '#E9E4FF'], english: ['#0A62E0', '#DDEBFF'], hist: ['#C2410C', '#FFE6D5'], przyroda: ['#047857', '#D5F5E8'] } },
    dark: { vars: { '--paper': '#0D1020', '--grid': '#0D1020', '--card': '#1B2036', '--glass': 'rgba(32,38,64,.55)', '--glass-bar': 'rgba(13,16,32,.6)', '--glass-edge': 'rgba(255,255,255,.14)', '--fg': '#EEF2FF', '--muted': '#AEB6D4', '--line': '#2E3554', '--bar': '#151A2D', '--bar-fg': '#E6EBFF', '--bar-line': 'rgba(230,235,255,.22)', '--bar-on': '#E6EBFF', '--bar-on-fg': '#151A2D', '--hl': '#4D4420', '--on-ink': '#0D1020',
        '--aurora': 'radial-gradient(40% 35% at 15% 10%,#2B3E8F 0,transparent 70%),radial-gradient(35% 30% at 85% 20%,#6A2A6F 0,transparent 70%),radial-gradient(45% 40% at 70% 85%,#145C58 0,transparent 70%),radial-gradient(40% 35% at 10% 90%,#3B2A7A 0,transparent 70%)' },
      hub: ['#B8A8FF', '#2C2758'], subj: { math: ['#B8A8FF', '#2C2758'], english: ['#8EC1FF', '#1B2E55'], hist: ['#FFB38A', '#40261C'], przyroda: ['#7EE0B8', '#143A33'] } },
    css: `body{background-color:var(--paper);background-image:var(--aurora);background-attachment:fixed}
      ${CARDS}{background:var(--glass);-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);border:1px solid var(--glass-edge);border-radius:22px;box-shadow:inset 0 1px 0 var(--glass-edge),0 10px 30px rgba(20,30,80,.12)}
      .opt.sel,.opt.right,.opt.wrong{-webkit-backdrop-filter:none;backdrop-filter:none}
      .opt.sel{background:var(--ink-soft)} .opt.right{background:var(--green-soft)} .opt.wrong{background:var(--red-soft)}
      .top{background:var(--glass-bar);-webkit-backdrop-filter:blur(22px) saturate(1.8);backdrop-filter:blur(22px) saturate(1.8);border-bottom:1px solid var(--glass-edge)}
      .brand,.brand small{color:var(--bar-fg)} .primary,.ghost,.soft,.nav button,.back,.chip{border-radius:999px}
      .subj::before{height:0}`,
  },
  {
    id: 'ekspresja', name: 'Ekspresja', desc: 'Trend 2026 (Material 3 Expressive): tonalne kolory, duże zaokrąglenia, sprężyste przyciski',
    light: { vars: { '--paper': '#FEF7FF', '--grid': '#FEF7FF', '--card': '#F3EDF7', '--fg': '#1D1B20', '--muted': '#49454F', '--line': '#CAC4D0', '--bar': '#6750A4', '--bar-fg': '#FFFFFF', '--bar-line': 'rgba(255,255,255,.4)', '--bar-on': '#EADDFF', '--bar-on-fg': '#21005D', '--hl': '#FFE08A', '--on-ink': '#FFFFFF' },
      hub: ['#6750A4', '#EADDFF'], subj: { math: ['#6750A4', '#EADDFF'], english: ['#00639B', '#CEE5FF'], hist: ['#8B5000', '#FFDCBE'], przyroda: ['#006D3B', '#C4F1D2'] } },
    dark: { vars: { '--paper': '#141218', '--grid': '#141218', '--card': '#211F26', '--fg': '#E6E0E9', '--muted': '#CAC4D0', '--line': '#49454F', '--bar': '#2B2930', '--bar-fg': '#E6E0E9', '--bar-line': 'rgba(230,224,233,.25)', '--bar-on': '#D0BCFF', '--bar-on-fg': '#381E72', '--hl': '#5A4A12', '--on-ink': '#381E72' },
      hub: ['#D0BCFF', '#4F378B'], subj: { math: ['#D0BCFF', '#4F378B'], english: ['#98CBFF', '#004A77'], hist: ['#FFB870', '#693C00'], przyroda: ['#7FDA9C', '#00522B'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border:0;border-radius:28px;box-shadow:none}
      .mode,.dz{background:var(--ink-soft)} .task{border:0}
      .task .opt,.task .srow,.task .slot,.task .num-in{background:var(--paper)} .opt.sel{background:var(--ink-soft)} .opt.right,.srow.ok{background:var(--green-soft)} .opt.wrong,.srow.bad{background:var(--red-soft)}
      .primary,.ghost,.soft,.chip,.nav button,.back,.step{border-radius:999px}
      .primary{padding:13px 26px;font-size:1.05rem}
      h1{font-weight:800;letter-spacing:-.02em;font-size:2.7rem} .mode b,.dz-b b,.subj b{font-weight:800}
      button{transition:transform .35s cubic-bezier(.34,1.56,.64,1)} button:active:not(:disabled){transform:scale(.94)}
      .subj .big-ic,.dz-n{border-radius:42% 58% 55% 45%/52% 44% 56% 48%} .subj::before{height:0}`,
  },
  /* ---------- warianty japońskie (2026-11-28) ---------- */
  {
    id: 'sakura', name: 'Sakura', desc: 'Japonia: kwiat wiśni, różowe płatki i ciepły papier washi',
    light: { vars: { '--paper': '#FBF6EE', '--grid': '#F6E3E7', '--card': '#FFFFFF', '--fg': '#3A2E2A', '--muted': '#76625C', '--line': '#F0D9DF', '--bar': '#F2C4CE', '--bar-fg': '#5B2333', '--bar-line': 'rgba(91,35,51,.3)', '--bar-on': '#5B2333', '--bar-on-fg': '#FFFFFF', '--hl': '#FFE9A8', '--on-ink': '#FFFFFF' },
      hub: ['#A83557', '#FBE4EA'], subj: { math: ['#8E3B8F', '#F6E4F4'], english: ['#2F5DA8', '#E3ECF8'], hist: ['#9E4C26', '#F8E6DA'], przyroda: ['#3B7A4A', '#E2F1E5'] } },
    dark: { vars: { '--paper': '#1F1A1C', '--grid': '#2B2226', '--card': '#2A2326', '--fg': '#F5E9EC', '--muted': '#C7B3BA', '--line': '#43363B', '--bar': '#4A2A35', '--bar-fg': '#F8D7E0', '--bar-line': 'rgba(248,215,224,.3)', '--bar-on': '#F8D7E0', '--bar-on-fg': '#3A1E28', '--hl': '#5A4A2A', '--on-ink': '#1F1A1C' },
      hub: ['#F2A5BC', '#4A2A35'], subj: { math: ['#E3AEE4', '#3E2A40'], english: ['#9FC0F2', '#22304A'], hist: ['#F0B48E', '#45302A'], przyroda: ['#9ED6AA', '#22392A'] } },
    css: `body{background-color:var(--paper);background-image:radial-gradient(ellipse 5px 3px at 30px 40px,var(--grid) 60%,transparent 62%),radial-gradient(ellipse 4px 3px at 140px 120px,var(--grid) 60%,transparent 62%),radial-gradient(ellipse 5px 3px at 90px 190px,var(--grid) 60%,transparent 62%);background-size:220px 230px}
      ${CARDS}{border-radius:20px;border:2px solid var(--line);box-shadow:0 4px 14px rgba(168,53,87,.08)}
      .primary,.ghost,.soft,.chip,.nav button,.back,.days button,.seg{border-radius:999px}
      .brand,.brand small{color:var(--bar-fg)} .subj::before{height:0}
      h1,h2,.brand,.subj b,.mode b,.dz-b b,.les-x b{font-family:'Zen Maru Gothic',var(--display);font-weight:700}`,
  },
  {
    id: 'sumie', name: 'Sumi-e', desc: 'Japonia: czarny tusz, pędzel i czerwona pieczątka hanko',
    light: { vars: { '--paper': '#F7F4EC', '--grid': '#F7F4EC', '--card': '#FFFFFF', '--fg': '#1C1A17', '--muted': '#5F594F', '--line': '#D8D1C2', '--bar': '#1C1A17', '--bar-fg': '#F7F4EC', '--bar-line': 'rgba(247,244,236,.3)', '--bar-on': '#B32A24', '--bar-on-fg': '#FFFFFF', '--hl': '#F3E3A0', '--on-ink': '#FFFFFF' },
      hub: ['#B32A24', '#F8E3DF'], subj: { math: ['#4B3F8F', '#E8E5F3'], english: ['#1F4E79', '#E1EAF2'], hist: ['#8A4B1F', '#F2E5D8'], przyroda: ['#2E5E3A', '#E0ECE2'] } },
    dark: { vars: { '--paper': '#141311', '--grid': '#141311', '--card': '#1F1D1A', '--fg': '#EFEADF', '--muted': '#B5AD9E', '--line': '#3A362F', '--bar': '#0B0A09', '--bar-fg': '#EFEADF', '--bar-line': 'rgba(239,234,223,.25)', '--bar-on': '#F08A80', '--bar-on-fg': '#141311', '--hl': '#4E4420', '--on-ink': '#141311' },
      hub: ['#F08A80', '#3D201D'], subj: { math: ['#B3A8F0', '#2B2740'], english: ['#8DB8E3', '#1C2A38'], hist: ['#E0A878', '#3A2A1C'], przyroda: ['#8CC79A', '#1E3022'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border-radius:3px;border:1px solid var(--line);border-left:6px solid var(--fg);box-shadow:none}
      .opt,.les{border-left-width:6px} .primary,.ghost,.soft,.chip,.days button{border-radius:3px}
      .top{border-bottom:4px solid var(--bar-on)} .subj::before{height:0}
      h1,h2,.subj b,.mode b,.dz-b b,.les-x b{font-family:'Shippori Mincho',Georgia,serif;font-weight:700}
      .brand{font-family:'Yuji Syuku','Shippori Mincho',serif;font-weight:400;font-size:1.5rem}`,
  },
  {
    id: 'metro', name: 'Tokyo Metro', desc: 'Japonia: lekcje jak stacje metra, każdy przedmiot ma swoją linię',
    light: { vars: { '--paper': '#F4F5F7', '--grid': '#F4F5F7', '--card': '#FFFFFF', '--fg': '#1A1D23', '--muted': '#545B66', '--line': '#D5D8DE', '--bar': '#FFFFFF', '--bar-fg': '#1A1D23', '--bar-line': 'rgba(26,29,35,.2)', '--bar-on': '#006BAD', '--bar-on-fg': '#FFFFFF', '--hl': '#FFE98A', '--on-ink': '#FFFFFF' },
      hub: ['#006BAD', '#E0EFFA'], subj: { math: ['#8F2F9E', '#F3E3F6'], english: ['#1E64C8', '#E2ECFA'], hist: ['#C2410C', '#FCE7DC'], przyroda: ['#00784F', '#DDF3EA'] } },
    dark: { vars: { '--paper': '#111418', '--grid': '#111418', '--card': '#1C2026', '--fg': '#E9EDF2', '--muted': '#A6AFBB', '--line': '#30363F', '--bar': '#1C2026', '--bar-fg': '#E9EDF2', '--bar-line': 'rgba(233,237,242,.22)', '--bar-on': '#4FB3F0', '--bar-on-fg': '#111418', '--hl': '#4E4420', '--on-ink': '#111418' },
      hub: ['#4FB3F0', '#18314A'], subj: { math: ['#D79BE3', '#3A2540'], english: ['#86AEF5', '#1D2D4A'], hist: ['#FFA97A', '#40281C'], przyroda: ['#5FD3A2', '#173A2E'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border-radius:8px;border:1px solid var(--line);box-shadow:0 1px 0 var(--line)}
      .top{border-bottom:5px solid var(--ink)} .brand,.brand small{color:var(--bar-fg)}
      .les-ic{border-radius:50%;border:4px solid var(--line);background:var(--card)} .les.on .les-ic{background:var(--card);color:var(--c);border-color:var(--c)}
      .primary,.ghost,.soft,.chip,.days button{border-radius:6px} .subj::before{height:10px}
      h1,.brand{font-family:'Dela Gothic One',var(--display);font-weight:400;letter-spacing:.01em}`,
  },
  {
    id: 'bento', name: 'Bento', desc: 'Japonia: kawaii, plan w kolorowych przegródkach jak pudełko bento',
    light: { vars: { '--paper': '#FFF8E7', '--grid': '#FFF8E7', '--card': '#FFFFFF', '--fg': '#3B2F2F', '--muted': '#6E5F5A', '--line': '#F1DCCB', '--bar': '#C8462A', '--bar-fg': '#FFFFFF', '--bar-line': 'rgba(255,255,255,.4)', '--bar-on': '#FFF1C9', '--bar-on-fg': '#3B2F2F', '--hl': '#FFE08A', '--on-ink': '#FFFFFF' },
      hub: ['#C0412A', '#FFE3D6'], subj: { math: ['#7A4FC2', '#EEE4FB'], english: ['#2F5DB8', '#DDE9FF'], hist: ['#B04F18', '#FCE6D6'], przyroda: ['#2F7F4F', '#D9F2E2'] } },
    dark: { vars: { '--paper': '#1E1917', '--grid': '#1E1917', '--card': '#2A2320', '--fg': '#F6EDE6', '--muted': '#C4B4AA', '--line': '#45382F', '--bar': '#5A2A1E', '--bar-fg': '#FFE3D6', '--bar-line': 'rgba(255,227,214,.3)', '--bar-on': '#FFE3D6', '--bar-on-fg': '#3A1D14', '--hl': '#5A4A1E', '--on-ink': '#1E1917' },
      hub: ['#FF9C80', '#4A2A20'], subj: { math: ['#C7A8F5', '#382A4E'], english: ['#9DBDFA', '#1F2E4E'], hist: ['#F5B07F', '#47301F'], przyroda: ['#8FD8AA', '#1D3A28'] } },
    css: `body{background:var(--paper)}
      ${CARDS}{border-radius:24px;border:3px solid var(--line);box-shadow:none}
      .les-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
      .primary,.ghost,.soft,.chip,.nav button,.back,.days button{border-radius:16px} .les-ic{border-radius:50%} .subj::before{height:0}
      h1,h2,.brand,.subj b,.mode b,.dz-b b,.les-x b,.primary{font-family:'Zen Maru Gothic',var(--display);font-weight:700}`,
  },
  {
    id: 'fale', name: 'Fale (Seigaiha)', desc: 'Japonia: wzór fal, granat indygo i czerwień bramy torii',
    light: { vars: { '--paper': '#EEF2F8', '--grid': '#DCE3F0', '--card': '#FFFFFF', '--fg': '#14234A', '--muted': '#4A5B85', '--line': '#C9D3E8', '--bar': '#1F3A73', '--bar-fg': '#F3E9D2', '--bar-line': 'rgba(243,233,210,.35)', '--bar-on': '#F3E9D2', '--bar-on-fg': '#1F3A73', '--hl': '#FFE9A8', '--on-ink': '#FFFFFF', '--torii': '#C73A24' },
      hub: ['#B8341F', '#FBE3DE'], subj: { math: ['#5B3F9E', '#EAE4F6'], english: ['#1F3A73', '#E0E7F4'], hist: ['#A84A1C', '#F8E4D8'], przyroda: ['#2C6B4F', '#DDEEE5'] } },
    dark: { vars: { '--paper': '#0E1628', '--grid': '#17223A', '--card': '#17213A', '--fg': '#EAF0FB', '--muted': '#A9B7D6', '--line': '#2A3A5E', '--bar': '#0A1222', '--bar-fg': '#F3E9D2', '--bar-line': 'rgba(243,233,210,.25)', '--bar-on': '#F3E9D2', '--bar-on-fg': '#0E1628', '--hl': '#4E4420', '--on-ink': '#0E1628', '--torii': '#FF8A70' },
      hub: ['#FF9A85', '#3F2220'], subj: { math: ['#BFA8F2', '#2E2650'], english: ['#9DB8F2', '#1D2D52'], hist: ['#F5AE85', '#3E2A20'], przyroda: ['#8ED4B0', '#183A2E'] } },
    css: `body{background-color:var(--paper);background-image:radial-gradient(circle at 50% 100%,transparent 14px,var(--grid) 15px,var(--grid) 17px,transparent 18px,transparent 22px,var(--grid) 23px,var(--grid) 25px,transparent 26px);background-size:56px 28px}
      ${CARDS}{border-radius:6px;border:2px solid var(--line);box-shadow:0 3px 0 var(--line)}
      .top{border-bottom:5px solid var(--torii)} .subj::before{height:10px}
      .primary,.ghost,.soft,.chip,.days button{border-radius:4px}
      h1,h2,.brand,.subj b,.mode b,.dz-b b,.les-x b{font-family:'Shippori Mincho',Georgia,serif;font-weight:700}`,
  },
  {
    id: 'neon', name: 'Neon', desc: 'Świetliste obramowania i elektryczne kolory',
    light: { vars: { '--paper': '#EEF0FF', '--grid': '#EEF0FF', '--card': '#FFFFFF', '--fg': '#1B2150', '--muted': '#545C8F', '--line': '#D4D9F5', '--bar': '#1B2150', '--bar-fg': '#DDE2FF', '--bar-line': 'rgba(221,226,255,.3)', '--bar-on': '#72FFFF', '--bar-on-fg': '#1B2150', '--on-ink': '#FFFFFF', '--hl': '#FFF0A8', '--star': '#B8BFEA', '--glow': 'rgba(0,0,0,.08)' },
      hub: ['#6C4CE0', '#ECE7FF'], subj: { math: ['#6C4CE0', '#ECE7FF'], english: ['#1F7AD6', '#E2EFFC'], hist: ['#C46A14', '#FBEBDB'], przyroda: ['#148A55', '#DFF3E9'] } },
    dark: { vars: { '--paper': '#080B19', '--grid': '#080B19', '--card': '#15152E', '--fg': '#EEF1FF', '--muted': '#A9B2E2', '--line': '#2D3974', '--bar': '#080718', '--bar-fg': '#C9D1FF', '--bar-line': 'rgba(201,209,255,.25)', '--bar-on': '#72FFFF', '--bar-on-fg': '#080B19', '--on-ink': '#080B19', '--hl': '#4B3F8F', '--star': '#FFFFFF', '--glow': 'rgba(0,0,0,.35)',
      '--red': '#FF8F8F', '--red-soft': '#3B1F35', '--green': '#7EE6A8', '--green-soft': '#173A35', '--amber': '#FFC46B', '--amber-soft': '#3A2F24' },
      hub: ['#B9A0FF', '#2A2560'], subj: { math: ['#B9A0FF', '#2A2560'], english: ['#7CC4FF', '#1D2F5E'], hist: ['#FFC07A', '#3A2B30'], przyroda: ['#7EE6A8', '#173A3C'] } },
    css: `${CARDS}{border:1px solid var(--ink);box-shadow:0 0 9px color-mix(in srgb,var(--ink) 45%,transparent)}`,
  },
  {
    id: 'chalkboard', name: 'Chalkboard', desc: 'Kredowe ramki i pastelowe akcenty na tablicy',
    light: { vars: { '--paper': '#F4F2E9', '--grid': '#F4F2E9', '--card': '#FFFFFF', '--fg': '#30332E', '--muted': '#545C8F', '--line': '#D4D9F5', '--bar': '#30332E', '--bar-fg': '#DDE2FF', '--bar-line': 'rgba(221,226,255,.3)', '--bar-on': '#FFDE9F', '--bar-on-fg': '#30332E', '--on-ink': '#FFFFFF', '--hl': '#FFF0A8', '--star': '#B8BFEA', '--glow': 'rgba(0,0,0,.08)' },
      hub: ['#6C4CE0', '#ECE7FF'], subj: { math: ['#6C4CE0', '#ECE7FF'], english: ['#1F7AD6', '#E2EFFC'], hist: ['#C46A14', '#FBEBDB'], przyroda: ['#148A55', '#DFF3E9'] } },
    dark: { vars: { '--paper': '#252722', '--grid': '#252722', '--card': '#32352F', '--fg': '#F6F5E9', '--muted': '#CDCFC3', '--line': '#2D3974', '--bar': '#21231F', '--bar-fg': '#C9D1FF', '--bar-line': 'rgba(201,209,255,.25)', '--bar-on': '#FFDE9F', '--bar-on-fg': '#252722', '--on-ink': '#252722', '--hl': '#4B3F8F', '--star': '#FFFFFF', '--glow': 'rgba(0,0,0,.35)',
      '--red': '#FF8F8F', '--red-soft': '#3B1F35', '--green': '#7EE6A8', '--green-soft': '#173A35', '--amber': '#FFC46B', '--amber-soft': '#3A2F24' },
      hub: ['#B9A0FF', '#2A2560'], subj: { math: ['#B9A0FF', '#2A2560'], english: ['#7CC4FF', '#1D2F5E'], hist: ['#FFC07A', '#3A2B30'], przyroda: ['#7EE6A8', '#173A3C'] } },
    css: `${CARDS}{border:2px dashed var(--muted);border-radius:8px 13px 10px 6px}`,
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
    if (l.css) out += l.css.split('}').map(r => r.trim()).filter(Boolean).map(r => {
      const [sel, body] = r.split('{');
      return sel.split(',').map(x => `html[data-look="${l.id}"] ${x.trim()}`).join(',') + '{' + body + '}';
    }).join('\n') + '\n';
  }
  return out;
}

const KEY = 'sprawdziany-look', MKEY = 'sprawdziany-mode';
const get = (k: string, d: string) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
/** domyślny wygląd aplikacji: Komiks */
export const DEFAULT_LOOK = 'komiks';
export const getLook = () => { const v = get(KEY, DEFAULT_LOOK); return LOOKS.some(l => l.id === v) ? v : DEFAULT_LOOK; };
export const getMode = (): Mode => { const v = get(MKEY, 'system'); return (MODES.some(m => m[0] === v) ? v : 'system') as Mode; };
const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
export const scheme = (): 'light' | 'dark' => { const m = getMode(); return m === 'system' ? (mq?.matches ? 'dark' : 'light') : m; };

/** ustawia wariant i tryb na dokumencie (moduł matematyki ma własne data-theme light/dark) */
export function applyLook(doc: Document, frame = false) {
  const h = doc.documentElement; const l = getLook();
  /* moduł matematyki w wariancie „obecny” zachowuje swoje kolory, dostaje tylko tryb */
  if (frame && l === 'obecny') delete h.dataset.look; else h.dataset.look = l;
  h.dataset.scheme = scheme(); h.dataset.theme = scheme();
}
export function applyAll() {
  applyLook(document);
  const fr = document.getElementById('math-frame') as HTMLIFrameElement | null;
  if (fr?.contentDocument) applyLook(fr.contentDocument, true);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bar').trim() || '#2F4F4F');
}
export function setLook(id: string) { try { localStorage.setItem(KEY, id); } catch { /* */ } applyAll(); }
export function setMode(m: Mode) { try { localStorage.setItem(MKEY, m); } catch { /* */ } applyAll(); }
mq?.addEventListener?.('change', () => { if (getMode() === 'system') applyAll(); });

export const FONTS = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&family=Caveat:wght@600;700&family=Fredoka:wght@500;600;700&family=Bangers&family=Zen+Maru+Gothic:wght@500;700&family=Shippori+Mincho:wght@600;700&family=Yuji+Syuku&family=Dela+Gothic+One&display=swap';
