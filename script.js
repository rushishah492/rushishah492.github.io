const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Open navigation'); };
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label',open ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
}
document.querySelectorAll('[data-bio]').forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.bio;
    document.querySelectorAll('[data-bio]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    ['short','long'].forEach(id => { const panel = document.getElementById('bio-'+id); if(panel)panel.hidden = selected !== id; });
  });
});
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-link')];
if (sections.length && links.length) {
  const setActive = () => {
    let active = sections[0];
    for (const s of sections) if(s.getBoundingClientRect().top <= 130) active=s;
    if (window.innerHeight+window.scrollY >= document.documentElement.scrollHeight-5) active=sections[sections.length-1];
    links.forEach(a=>{ const selected=a.getAttribute('href')==='#'+active.id; a.classList.toggle('active', selected); if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current'); });
  };
  window.addEventListener('scroll',setActive,{passive:true});setActive();
}
const copy = document.getElementById('copy-link');
if(copy) copy.addEventListener('click', async () => {
  const url=location.origin + location.pathname;
  const status=document.getElementById('copy-status');
  try {await navigator.clipboard.writeText(url);status.textContent='Portfolio link copied.';}
  catch {status.textContent='Share this link: '+url;}
});
