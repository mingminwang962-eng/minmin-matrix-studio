(() => {
  if (location.hostname !== 'tools.minmin11538.cn' || window.__minminToolStats) return;
  window.__minminToolStats = true;
  const ids={covers:'cover-studio',matrix:'matrix',notehelper:'notehelper',stickers:'portrait-stickers',ip:'personal-ip',cards:'matrix'};
  const slug=location.pathname.split('/')[1],tool=ids[slug];
  if (!tool) return;
  function excluded() {
    try { if (localStorage.getItem('minmin-stats-owner')==='1') return true; } catch {}
    return /(?:^|;\s*)minmin_stats_exclude=1(?:;|$)/.test(document.cookie || '');
  }
  if (excluded() || navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack==='1') return;
  const page=crypto.randomUUID(),path='/'+slug+'/';let sequence=0,session=crypto.randomUUID();
  try {
    const saved=JSON.parse(sessionStorage.getItem('minmin-tool-stats-session')||'null');
    if(saved && Date.now()-saved.at<1800000)session=saved.id;
    sessionStorage.setItem('minmin-tool-stats-session',JSON.stringify({id:session,at:Date.now()}));
  } catch {}
  function send(type,target='') {
    if(excluded())return;
    let source='';
    if(type==='page')try{source=new URL(document.referrer).hostname;}catch{}
    const body=JSON.stringify({id:`${page}:${sequence++}`,session,page,path,type,target,seconds:0,source});
    fetch('/__stats/event',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true,credentials:'same-origin'}).catch(()=>{});
  }
  send('page');
  if(slug==='cards')addEventListener('minmin:matrix-export',()=>send('export','matrix'));
  let copying=0;
  document.addEventListener('minmin:install-copy',event=>{
    if(event.detail?.tool!==tool)return;
    const result=event.detail.result;
    if(result==='start'){copying++;return;}
    if(!['success','failed'].includes(result))return;
    copying=Math.max(0,copying-1);
    send(result==='success'?'copy':'copy_failed',`install:${tool}`);
  });
  document.addEventListener('copy',event=>{
    const input=event.target.closest?.('#install-command,#install-prompt,#prompt');
    if(input && input.selectionStart!==input.selectionEnd && !copying && !event.defaultPrevented)send('copy_manual',`install:${tool}`);
  },{passive:true});
  document.addEventListener('click',event=>{
    const control=event.target.closest('a,button');if(!control)return;
    if(['copy-install','copy-bottom','copy','copy-main'].includes(control.id))send('click',`install:${tool}`);
  },{capture:true,passive:true});
})();
