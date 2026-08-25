// ============================================================
// Atelier Noor — shared interactions
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

  /* ---- header scroll state ---- */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if(!header) return;
    if(window.scrollY > 40){ header.classList.add('scrolled'); }
    else { header.classList.remove('scrolled'); }
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---- mobile menu ---- */
  const toggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  if(toggle && mobileMenu){
    toggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      toggle.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  /* ---- scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold:.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---- filter tabs (projects / architecture / interiors / gallery) ---- */
  const filterBar = document.querySelector('.filter-bar');
  if(filterBar){
    const buttons = filterBar.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('[data-category]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        items.forEach(item => {
          const cats = (item.dataset.category || '').split(' ');
          if(cat === 'all' || cats.includes(cat)){
            item.classList.remove('grid-hide');
          } else {
            item.classList.add('grid-hide');
          }
        });
      });
    });
  }

  /* ---- lightbox for gallery pages ---- */
  const lightbox = document.querySelector('.lightbox');
  if(lightbox){
    const lbImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        lbImg.src = el.dataset.lightbox;
        lbImg.alt = el.alt || '';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    const closeLb = () => { lightbox.classList.remove('open'); document.body.style.overflow=''; };
    closeBtn && closeBtn.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLb(); });
    document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeLb(); });
  }

  /* ---- contact form (no backend — demo confirmation) ---- */
  const form = document.querySelector('.inquiry-form');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Inquiry Sent';
      form.reset();
      setTimeout(() => { btn.textContent = original; }, 2600);
    });
  }

  /* ---- footer year ---- */
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
});
