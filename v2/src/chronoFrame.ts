export function openChrono(preview = false) {
  if (document.getElementById('chrono-frame')) return;
  const frame = document.createElement('iframe');
  const previous = document.activeElement as HTMLElement | null;
  frame.id = 'chrono-frame';
  frame.title = preview ? 'CHRONO · próba rodzica' : 'CHRONO / Impuls';
  if(preview) frame.dataset.rehearsal='parent';
  frame.src = './chrono/index.html';
  function close(){
    window.removeEventListener('message', receive);
    document.removeEventListener('visibilitychange', hide);
    frame.remove(); previous?.focus();
  }
  function hide(){if(preview && document.hidden) close()}
  function receive(e: MessageEvent){
    if(e.source===frame.contentWindow && e.data==='chrono-close') close();
  }
  window.addEventListener('message', receive);
  document.addEventListener('visibilitychange', hide);
  document.body.appendChild(frame);
  frame.focus();
}
