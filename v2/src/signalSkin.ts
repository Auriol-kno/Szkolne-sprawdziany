export const skin=`
*{box-sizing:border-box}
section{margin:auto;max-width:620px;padding:0 16px 36px;color:#f2fbff;font:600 16px/1.45 system-ui}
header,.row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
header{position:sticky;top:0;background:#071321;z-index:3;padding:10px 0;border-bottom:1px solid #264857;margin-bottom:16px}
header button:first-child{color:#77fbea;letter-spacing:1px;font-weight:950}
small{font:bold 12px/1.5 monospace;color:var(--accent);letter-spacing:1px}
h1,h2,p{margin:10px 0}h1{font-size:clamp(24px,7vw,34px);line-height:1.13;letter-spacing:-1px}
h2{font-size:20px}p,label{color:#d2e3ed}button,summary,input{font:inherit;color:inherit;min-height:46px;cursor:pointer}
button,input{border-radius:13px;border:1px solid #507688;background:linear-gradient(#1b3548,#102437);padding:10px;box-shadow:0 3px #020911;touch-action:manipulation}
button:active{transform:translateY(2px)}button:disabled{color:#b4c6d3;background:#102031;cursor:default}
.primary,.key,input{display:block;width:100%;margin:14px 0}
.primary,.active,[aria-pressed=true],.on,.key:active{background:var(--accent);color:#051525;font-weight:850}
.key{min-height:78px;border:3px solid var(--accent);touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
details,.scope,.hero{background:#102336;padding:14px;border:1px solid #305168;border-radius:20px;margin:12px 0}
summary{padding:10px 0;color:var(--accent)}
.scope,.hero{background:linear-gradient(#36617036 1px,transparent 1px),linear-gradient(90deg,#36617036 1px,transparent 1px),radial-gradient(ellipse at top,#163c4c,#081729);background-size:22px 22px,22px 22px,100% 100%;text-align:center}
svg{display:block;width:100%}.list,.grid,.ref,.bits,.dots{display:grid;gap:8px}
.grid,.ref{grid-template-columns:repeat(2,minmax(0,1fr))}.ref{font:600 14px monospace}
.grid button{min-height:60px;font-size:19px}.row button{flex:1}
.bits{grid-template-columns:repeat(auto-fit,minmax(54px,1fr))}
.bits button{padding:6px 0;font:700 17px/1.7 monospace}
.dots{grid-template-columns:repeat(2,52px);justify-content:center}
.dots>*{width:52px;height:52px;border-radius:50%;border:2px solid #92adbf;display:grid;place-items:center;font:700 16px system-ui}
#lamp,output{display:block;font:800 clamp(26px,8vw,42px)/1.3 monospace;letter-spacing:2px;color:var(--accent);text-align:center;margin:10px auto}
#lamp.lit{background:var(--accent);color:#091725;border-radius:12px}
.scope button{margin:4px}progress{width:100%;accent-color:var(--accent)}
.packet{overflow-wrap:anywhere;font:700 19px/1.7 monospace}
#msg{color:var(--accent);text-align:center;margin:12px 0}
@media(prefers-reduced-motion:no-preference){svg{animation:rise .65s ease-out}@keyframes rise{from{opacity:.3;transform:translateY(5px)}}}
.hero,.scope{box-shadow:inset 0 1px #acfaff4d,0 9px 22px #0003;overflow:hidden}
.hero svg{margin-top:-45px;position:relative}
.radar{position:relative;margin:0 auto;width:148px;aspect-ratio:1;border-radius:50%;border:1px dashed #7fffea;background:repeating-radial-gradient(circle,#63ffdf50 0 1px,transparent 1px 18px),linear-gradient(90deg,transparent 49.5%,#8dffff55 50%,transparent 50.5%),linear-gradient(transparent 49.5%,#8dffff55 50%,transparent 50.5%);box-shadow:0 0 38px #17ffc02b,inset 0 0 24px #13fff322}
.radar i{position:absolute;inset:0;border-radius:50%;background:conic-gradient(transparent 68%,#26ffc866 99%,#ccfff9)}
.radar b{position:absolute;left:48%;top:48%;width:6px;height:6px;background:#fff;border-radius:50%;box-shadow:-38px -17px #68ffe3,31px -42px #ffdb7b,23px 15px #70fff6,0 0 9px cyan}
.spectrum{display:flex;align-items:center;height:26px;gap:3px;margin:0 0 10px}
.spectrum i{background:var(--accent);border-radius:4px;flex:1}
.scope:has(#lamp.lit) .spectrum i{background:#fff;box-shadow:0 0 7px var(--accent)}
details[open]{border-color:var(--accent)}
@media(prefers-reduced-motion:no-preference){.radar i{animation:sweep 5s linear infinite}@keyframes sweep{to{transform:rotate(360deg)}}}
`
