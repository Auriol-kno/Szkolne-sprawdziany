import {createRoot} from 'react-dom/client'
import {PlayGate} from './src/playGate'
import {FlagamiFrame} from './src/flagami/FlagamiFrame'
const root=createRoot(document.querySelector('main')!)
root.render(<PlayGate id="flagami"><FlagamiFrame onBack={()=>root.render(<p>Exit</p>)}/></PlayGate>)
