// UI utilities for menu, modal, typed text, contact form
document.addEventListener('DOMContentLoaded', () => {
  // year in footers
  for (let i=1;i<=6;i++){
    const el = document.getElementById('year'+(i===1? '': i));
    if(el) el.textContent = new Date().getFullYear();
  }
  const el0 = document.getElementById('year'); if(el0) el0.textContent = new Date().getFullYear();

  // hamburger toggles (supports multiple navs)
  document.querySelectorAll('[id^=nav-toggle]').forEach(btn=>{
    btn.addEventListener('click', e=>{
      const nav = btn.closest('.nav') || document.querySelector('.nav');
      if(!nav) return;
      nav.classList.toggle('open');
      btn.classList.toggle('active');
    });
  });

  // typed intro simple effect
  const typed = document.getElementById('typed');
  if(typed){
    const text = typed.textContent.trim();
    typed.textContent = '';
    let i=0;
    const int = setInterval(()=>{
      typed.textContent += text[i++]||'';
      if(i>text.length) clearInterval(int);
    },22);
  }

  // project modal logic
  const modal = document.getElementById('project-modal');
  const modalContent = document.getElementById('modal-content');
  const closeBtn = modal && modal.querySelector('.modal-close');

  document.querySelectorAll('[data-project]').forEach(btn=>{
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project');
      if(id === 'nba2k'){
        modalContent.innerHTML = `
          <h2>NBA2K MyFinder</h2>
          <p><strong>Type:</strong> Mobile App</p>
          <p>A mobile app created to help NBA2K players find teammates and upload favorite clips. Features planned/implemented: matchmaking, clip gallery, user profiles, simple search & filters.</p>
          <ul>
            <li>Matchmaking & filters</li>
            <li>Clip uploads & sharing</li>
            <li>Profile & favorites</li>
          </ul>
          <p>Want to collaborate or see the prototype? <a href="contact.html">Contact me</a>.</p>
        `;
      } else {
        modalContent.innerHTML = '<p>No details available.</p>';
      }
      if(modal){
        modal.setAttribute('aria-hidden','false');
      }
    });
  });

  if(closeBtn) closeBtn.addEventListener('click', ()=> modal && modal.setAttribute('aria-hidden','true'));
  if(modal) modal.addEventListener('click', (e)=> { if(e.target === modal) modal.setAttribute('aria-hidden','true'); });

  // contact form
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const mailtoFallback = document.getElementById('mailto-fallback');

  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if(!name||!email||!message){
        status.textContent = 'Please complete all fields.';
        return;
      }

      // Attempt to send via mailto (client-side fallback)
      const subject = encodeURIComponent(`Contact from ${name} via portfolio`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      // open user's email client
      window.location.href = `mailto:nyire2507@gmail.com?subject=${subject}&body=${body}`;
      status.textContent = 'Opening your email client...';
    });
  }
  if(mailtoFallback){
    mailtoFallback.addEventListener('click', ()=>{
      const subject = encodeURIComponent('Contact via portfolio');
      const body = encodeURIComponent('Hi Nyire,\n\n');
      window.location.href = `mailto:nyire2507@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // scroll reveal simple approach
  const reveal = (entries, obs) => {
    entries.forEach(en => {
      if(en.isIntersecting) en.target.style.opacity=1, en.target.style.transform='translateY(0)'; 
    });
  };
  const ro = new IntersectionObserver(reveal, {threshold:0.12});
  document.querySelectorAll('.bio-card, .project-card, .resume-left, .resume-right, .neon-card').forEach(el=>{
    el.style.opacity=0; el.style.transform='translateY(8px)'; ro.observe(el);
  });
});
