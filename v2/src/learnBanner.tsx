import {foldIsOpen} from './ui/Fold';
export const variants=['Orbita wiedzy','Otwarta książka','Szlak odkrywcy','Laboratorium','Złoty cel'];
function Emblem({n}:{n:number}){
 return <svg className="learn-art" viewBox="0 0 124 110" fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
  <circle cx="64" cy="56" r="48" fill="white" opacity=".09"/>
  <circle cx="64" cy="56" r="40" stroke="white" opacity=".22" strokeDasharray="2 6"/>
  <path d="M17 16l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM101 75l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffeb8b"/>
  <circle cx="102" cy="21" r="3" fill="#fff"/><circle cx="22" cy="88" r="2" fill="#fff"/>
  {n===1?<g transform="rotate(-25 62 56)">
   <circle cx="62" cy="56" r="33" fill="#9587ff"/>
   <path d="M30 50q12-34 51-20Q65 26 52 45T30 50" fill="#c7d7ff"/>
   <path d="M32 68q26 26 61-19Q102 78 67 89Q41 91 32 68" fill="#6950d2"/>
   <ellipse cx="62" cy="56" rx="57" ry="12" stroke="#dcff55" strokeWidth="5"/>
   <path d="M30 51a33 33 0 0 1 64 0q-34-10-64 0" fill="#a69aff"/>
   <path d="M39 42Q51 23 72 29" stroke="#d7ddff" strokeWidth="6"/>
   <circle cx="108" cy="48" r="7" fill="#fff"/><circle cx="33" cy="79" r="5" fill="#ff8992"/>
   </g>:n===2?<g transform="rotate(-9 64 60)">
   <path d="M18 37h89v53H18z" stroke="#ffca68" strokeWidth="5" fill="#ffca68"/>
   <path d="M62 88Q41 76 20 81V30Q41 24 62 36Z" fill="white"/>
   <path d="M62 88Q84 76 105 81V30Q83 24 62 36Z" fill="#e2ecff"/>
   <path d="M29 43l22 4m-22 8 22 4m21-12 21-4m-21 16 21-4M29 67l12 2" stroke="#7793c2" strokeWidth="3"/>
   <path d="M76 30v34l7-6 6 4V27" fill="#ff705f"/>
   <path d="M53 19l9 15 10-18" stroke="#fff5a6" strokeWidth="4"/>
   </g>:n===3?<g>
   <path d="M10 80L43 32 62 57 81 20 116 80Z" fill="#89d6c6"/>
   <path d="M43 32L32 48l10-3 4 6 5-7zm38-12L67 47l16-9 10 5Z" fill="#fff"/>
   <path d="M13 85Q50 64 75 78T118 73L108 94H22Z" fill="#51b18f"/>
   <path d="M34 94C22 67 99 84 78 54" stroke="#ffe595" strokeWidth="5" strokeDasharray="5 7"/>
   <path d="M81 21V4" stroke="#fff" strokeWidth="3"/><path d="M82 4l21 6-21 7z" fill="#ffb571"/>
   </g>:n===4?<g transform="rotate(13 64 55)">
   <path d="M51 18h25M54 19v27L30 83q-5 10 8 10h52q13 0 8-10L73 46V19" stroke="white" strokeWidth="5" fill="#ffffff1f"/>
   <path d="M48 62q10 6 30 0l15 23q1 3-5 3H40q-6 0-5-3z" fill="#85ffdd"/>
   <path d="M72 33h-7m7 9h-5" stroke="white" strokeWidth="3"/>
   <circle cx="60" cy="74" r="5" fill="#1e869c"/><circle cx="78" cy="79" r="3" fill="#1e869c"/>
   <circle cx="45" cy="36" r="5" fill="#ffe071"/><circle cx="83" cy="9" r="6" fill="#ffa1ae"/><circle cx="63" cy="54" r="4" fill="white"/>
   </g>:<g>
   <circle cx="59" cy="58" r="37" fill="#ffc859"/><circle cx="59" cy="58" r="27" fill="#b53f43"/>
   <circle cx="59" cy="58" r="19" fill="#fff"/><circle cx="59" cy="58" r="10" fill="#f97351"/>
   <path d="M59 58L99 18" stroke="#431331" strokeWidth="6"/><path d="M59 57L99 17" stroke="#fff" strokeWidth="3"/>
   <path d="M87 30V17l15-14v14h14l-15 13z" fill="#ffe475"/>
  </g>}
 </svg>;
}
export function LearnBanner({variant=5,children,style}:{variant?:number;children?:any;style:any}){
 return <details className="subj-panel smart learn-fold" data-home-fold="smart-learning" open={foldIsOpen('smart-learning')} style={style}>
   <summary className={'learn-banner lb-'+variant}>
     <Emblem n={variant}/><span className="learn-caption"><strong>Uczymy się<br/>inteligentnie</strong><small>5 przedmiotów</small></span>
     <svg className="learn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
   </summary>
   <div className="learn-inside stack">{children}</div>
 </details>;
}
