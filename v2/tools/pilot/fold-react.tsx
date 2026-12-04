import { createRoot } from 'react-dom/client';
import { useState } from 'react';
const KEY = 'lvl4-fold-open';
function Fold({ id, title, children }: { id: string; title: string; children?: any }) {
  const [open, setOpen] = useState(() => { try { return !!JSON.parse(sessionStorage.getItem(KEY) || '{}')[id]; } catch { return false; } });
  return <details open={open} onToggle={(e: any) => { const o = e.currentTarget.open; setOpen(o); try { const m = JSON.parse(sessionStorage.getItem(KEY) || '{}'); m[id] = o; sessionStorage.setItem(KEY, JSON.stringify(m)); } catch {} }}><summary>{title}</summary>{children}</details>;
}
createRoot(document.getElementById('pilot')!).render(<Fold id="p" title="Sekcja">treść</Fold>);
