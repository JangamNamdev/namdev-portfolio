// Basic UI interactions: menu toggle, resume modal, theme toggle, smooth reveal, form mailto

document.addEventListener('DOMContentLoaded', ()=> {
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  menuBtn && menuBtn.addEventListener('click', ()=> {
    if(navLinks.style.display === 'flex') navLinks.style.display = '';
    else navLinks.style.display = 'flex';
  });

  // theme accent toggle (switch neon color order)
  const themeToggle = document.getElementById('themeToggle');
  themeToggle && themeToggle.addEventListener('click', ()=> {
    document.body.classList.toggle('alt-accent');
    // small visual feedback
    themeToggle.animate([{transform:'scale(1)'},{transform:'scale(.95)'},{transform:'scale(1)'}],{duration:180});
  });

  // resume modal
  const resumeBtn = document.getElementById('resumeBtn');
  const viewResumeSmall = document.getElementById('viewResumeSmall');
  const resumeModal = document.getElementById('resumeModal');
  const closeResume = document.getElementById('closeResume');

  const openModal = ()=> {
    resumeModal.setAttribute('aria-hidden','false');
    // ensure iframe loads
    const iframe = document.getElementById('resumeFrame');
    if(!iframe.getAttribute('src')) iframe.setAttribute('src','Namdev_Resume[1].pdf');
  };
  resumeBtn && resumeBtn.addEventListener('click', openModal);
  viewResumeSmall && viewResumeSmall.addEventListener('click', openModal);
  closeResume && closeResume.addEventListener('click', ()=> resumeModal.setAttribute('aria-hidden','true'));
  resumeModal.addEventListener('click', (e)=> { if(e.target === resumeModal) resumeModal.setAttribute('aria-hidden','true') });

  // small resume quick link in hero
  const downloadResume = document.getElementById('downloadResume');
  downloadResume && downloadResume.addEventListener('click', ()=> {
    // no-op; browser downloads via href
  });

  // IntersectionObserver reveal animations
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('active');
    });
  }, {threshold:0.12});
  reveals.forEach(r=>io.observe(r));

  // contact form -> mailto
  window.sendMail = function(evt){
    evt.preventDefault();
    const name = document.getElementById('cname').value.trim();
    const email = document.getElementById('cemail').value.trim();
    const msg = document.getElementById('cmsg').value.trim();
    if(!name || !email || !msg) return alert('Please fill all fields.');
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${msg}\n\nContact: ${name} — ${email}`);
    window.location.href = `mailto:jangamnamdev4@gmail.com?subject=${subject}&body=${body}`;
  };

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
        // hide nav on mobile
        if(window.innerWidth < 980) navLinks.style.display = '';
      }
    });
  });

  // accessible keyboard close for modal (Escape)
  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape') resumeModal.setAttribute('aria-hidden','true');
  });
});
