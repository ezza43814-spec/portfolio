// =========================================================
// Ezza Fatima — Portfolio interactions
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader / intro sequence ---------- */
  const preloader = document.getElementById('preloader');
  function playIntro(){
    document.body.classList.add('is-loaded');
    preloader.classList.add('is-hidden');
  }
  if (document.readyState === 'complete') {
    setTimeout(playIntro, 900);
  } else {
    window.addEventListener('load', () => setTimeout(playIntro, 900));
  }
  // Safety net: never let the preloader block the page for more than 3s
  setTimeout(playIntro, 3000);

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Marquee word cycle (index.html only) ---------- */
  const words = [document.getElementById('word1'), document.getElementById('word2'), document.getElementById('word3')];
  if (words.every(Boolean)) {
    let wIndex = 0;
    function cycleWords(){
      words.forEach(w => w.classList.remove('is-current'));
      words[wIndex].classList.add('is-current');
      wIndex = (wIndex + 1) % words.length;
    }
    cycleWords();
    setInterval(cycleWords, 1800);
  }

  /* ---------- Content data + grids + tabs + lightbox (work.html only) ---------- */
  if (document.getElementById('graphicsCategories')) {
  const graphicsCategories = [
    {
      name: 'Posters',
      slug: 'posters',
      items: [
        { src: 'assets/graphics/posters/poster-1.jpg', title: 'Event Poster' },
        { src: 'assets/graphics/posters/poster-2.jpg', title: 'Event Poster' },
        { src: 'assets/graphics/posters/poster-3.jpg', title: 'Event Poster' },
        { src: 'assets/graphics/posters/poster-4.jpg', title: 'Event Poster' },
        { src: 'assets/graphics/posters/poster-5.jpg', title: 'Event Poster' },
        { src: 'assets/graphics/posters/poster-6.jpg', title: 'Event Poster' },
      ]
    },
    {
      name: 'Web Banners',
      slug: 'banners',
      items: [
        { src: 'assets/graphics/banners/banner-1.jpg', title: 'Web Banner' },
        { src: 'assets/graphics/banners/banner-2.jpg', title: 'Web Banner' },
        { src: 'assets/graphics/banners/banner-3.jpg', title: 'Web Banner' },
      ]
    },
    {
      name: 'Branding',
      slug: 'branding',
      items: [
        { src: 'assets/graphics/branding/brand-1.jpg', title: 'Brand Identity' },
        { src: 'assets/graphics/branding/brand-2.jpg', title: 'Brand Identity' },
        { src: 'assets/graphics/branding/brand-3.jpg', title: 'Brand Identity' },
        { src: 'assets/graphics/branding/brand-4.jpg', title: 'Brand Identity' },
      ]
    },
    {
      name: 'Instagram',
      slug: 'instagram',
      items: [
        { src: 'assets/graphics/instagram/ig-1.jpg', title: 'Instagram Creative' },
        { src: 'assets/graphics/instagram/ig-2.jpg', title: 'Instagram Creative' },
        { src: 'assets/graphics/instagram/ig-3.jpg', title: 'Instagram Creative' },
      ]
    },
    {
      name: 'YouTube Thumbnails',
      slug: 'thumbnails',
      items: [
        { src: 'assets/graphics/thumbnails/thumb-1.jpg', title: 'YouTube Thumbnail' },
        { src: 'assets/graphics/thumbnails/thumb-2.jpg', title: 'YouTube Thumbnail' },
        { src: 'assets/graphics/thumbnails/thumb-3.jpg', title: 'YouTube Thumbnail' },
      ]
    },
  ];

  const videos = [
    { src: 'assets/reels/reel-1.mp4', poster: 'assets/posters/reel-1.jpg', title: 'Reel Edit 01' },
    { src: 'assets/reels/reel-2.mp4', poster: 'assets/posters/reel-2.jpg', title: 'Reel Edit 02' },
    { src: 'assets/reels/reel-3.mp4', poster: 'assets/posters/reel-3.jpg', title: 'Reel Edit 03' },
    { src: 'assets/reels/reel-4.mp4', poster: 'assets/posters/reel-4.jpg', title: 'Reel Edit 04' },
    { src: 'assets/reels/reel-5.mp4', poster: 'assets/posters/reel-5.jpg', title: 'Reel Edit 05' },
    { src: 'assets/reels/reel-6.mp4', poster: 'assets/posters/reel-6.jpg', title: 'Reel Edit 06' },
  ];

  const projects = [
    { src: 'assets/projects/ezzas-motel.mp4', poster: 'assets/posters/ezzas-motel.jpg', title: "Ezza's Motel", tag: 'Web · Booking UI' },
    { src: 'assets/projects/mygpt.mp4', poster: 'assets/posters/mygpt.jpg', title: 'MyGPT', tag: 'Web · Chat Interface' },
    { src: 'assets/projects/car-rental.mp4', poster: 'assets/posters/car-rental.jpg', title: 'Dream Car Rental', tag: 'Web · Rental System', link: 'https://ezza43814-spec.github.io/groupno_ii_car-rental-service/' },
    { src: 'assets/projects/come-and-escape.mp4', poster: 'assets/posters/come-and-escape.jpg', title: 'Come & Escape', tag: 'Game · Escape Room' },
  ];

  const playIconSVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>`;

  /* ---------- Render grids ---------- */
  const graphicsCategories_el = document.getElementById('graphicsCategories');
  graphicsCategories.forEach(cat => {
    const section = document.createElement('div');
    section.className = 'graphics-category';
    const grid = document.createElement('div');
    grid.className = `grid grid--graphics grid--${cat.slug}`;
    cat.items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card reveal';
      card.innerHTML = `
        <img src="${item.src}" alt="${item.title}" loading="lazy">
        <div class="card__overlay">
          <div>
            <div class="card__title">${item.title}</div>
            <div class="card__tag">${cat.name}</div>
          </div>
        </div>`;
      card.addEventListener('click', () => openLightbox(`<img src="${item.src}" alt="${item.title}">`));
      grid.appendChild(card);
    });
    section.innerHTML = `<h3 class="graphics-category__title">${cat.name}</h3>`;
    section.appendChild(grid);
    graphicsCategories_el.appendChild(section);
  });

  const videosGrid = document.getElementById('videosGrid');
  videos.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card reveal';
    card.innerHTML = `
      <video src="${item.src}" poster="${item.poster}" muted loop playsinline preload="none"></video>
      <div class="card__overlay">
        <div class="card__title">${item.title}</div>
        <div class="card__play">${playIconSVG}</div>
      </div>`;
    const vid = card.querySelector('video');
    card.addEventListener('mouseenter', () => vid.play().catch(()=>{}));
    card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
    card.addEventListener('click', () => openLightbox(`<video src="${item.src}" controls autoplay playsinline></video>`));
    videosGrid.appendChild(card);
  });

  const projectsGrid = document.getElementById('projectsGrid');
  projects.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card reveal';
    const linkHTML = item.link
      ? `<a href="${item.link}" target="_blank" rel="noopener" class="card__live-link mono" onclick="event.stopPropagation()">Visit site ↗</a>`
      : '';
    card.innerHTML = `
      <video src="${item.src}" poster="${item.poster}" muted loop playsinline preload="none"></video>
      ${linkHTML}
      <div class="card__overlay">
        <div>
          <div class="card__title">${item.title}</div>
          <div class="card__tag">${item.tag}</div>
        </div>
        <div class="card__play">${playIconSVG}</div>
      </div>`;
    const vid = card.querySelector('video');
    card.addEventListener('mouseenter', () => vid.play().catch(()=>{}));
    card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
    card.addEventListener('click', () => openLightbox(`<video src="${item.src}" controls autoplay playsinline></video>`));
    projectsGrid.appendChild(card);
  });

  /* ---------- Tabs ---------- */
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.tab-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(p => p.classList.remove('is-active'));
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add('is-active');
    });
  });

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(html){
    lightboxContent.innerHTML = html;
    lightbox.classList.add('is-open');
  }
  function closeLightbox(){
    lightbox.classList.remove('is-open');
    lightboxContent.innerHTML = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
  } // end work.html guard

  /* ---------- Contact form (contact.html only) ---------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const type = document.getElementById('projectType').value;
      const message = document.getElementById('message').value.trim();

      const waText = encodeURIComponent(
        `Hi Ezza! I'd like to talk about a project.\nName: ${name}\nEmail: ${email}\nProject type: ${type}\n\nDetails:\n${message}`
      );
      window.open(`https://wa.me/923004276136?text=${waText}`, '_blank');
      status.textContent = "Opening WhatsApp with your details… if nothing happens, message me directly.";
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});
