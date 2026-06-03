document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Mobile menu
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(el => revealObserver.observe(el));

  // Project filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card, i) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) {
          card.style.opacity = '0';
          setTimeout(() => { card.style.transition = 'opacity 0.4s ease'; card.style.opacity = '1'; }, i * 60);
          card.addEventListener('transitionend', function h() { card.style.removeProperty('transition'); card.style.removeProperty('opacity'); card.removeEventListener('transitionend', h); });
        }
      });
    });
  });

  // Typing effect for subtitle
  const typingEl = document.querySelector('.typing-text');
  if (typingEl) {
    const phrases = [
      'Brand Identity Design',
      'UI/UX Design',
      'Print & Editorial',
      'Environmental Graphics',
      'Social Media Design'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    function type() {
      const current = phrases[phraseIndex];
      if (isDeleting) {
        typingEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }
      let delay = isDeleting ? 30 : 80;
      if (!isDeleting && charIndex === current.length) {
        delay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 500;
      }
      setTimeout(type, delay);
    }
    type();
  }

  // Animate stat counters
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        const suffix = entry.target.dataset.suffix || '';
        let count = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          count += step;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          entry.target.textContent = count + suffix;
        }, 30);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNumbers.forEach(el => statObserver.observe(el));

  // Contact form
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value;
      const email = form.querySelector('#email').value;
      const message = form.querySelector('#message').value;
      if (name && email && message) {
        const mailtoLink = `mailto:ajil.victor.2@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom: ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
        window.location.href = mailtoLink;
      }
    });
  }

  // Smooth anchor scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== PROJECT MODAL =====
  const projectData = {
    tcheerzz: {
      title: 'T-Cheerzz — Complete Brand Identity',
      category: 'Brand Identity · Logo · Packaging · App UI',
      behance: 'https://www.behance.net/gallery/230503043/T-Cheerzz-BRAND-IDENTITY',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/404/05fb5a230503043.Y3JvcCwxNzY1LDEzODEsMjIyLDEyODU.png',
      overview: 'T-Cheerzz is a premium tea brand identity built around the warmth, ritual, and joy of tea culture. The brief called for a complete visual system — from wordmark to packaging and a companion mobile app.',
      process: [
        { step: '01', title: 'Discovery & Research', desc: 'Conducted market research on the premium tea segment and competitor brands. Identified key differentiators: warmth, authenticity, and joyfulness. Mood boards were developed around earthy tones, botanical motifs, and artisan craft.' },
        { step: '02', title: 'Concept Development', desc: 'Explored 3 distinct directions — (a) minimalist Japanese-inspired, (b) vibrant Indian heritage, and (c) modern botanical. The client chose direction (c), which balanced freshness with rootedness.' },
        { step: '03', title: 'Logo Design', desc: 'The wordmark uses a custom-lettered serif with a leaf detail integrated into the letterform. The icon mark — a stylised teacup with steam forming a leaf — works as a standalone emblem across packaging and app icon.' },
        { step: '04', title: 'Packaging System', desc: 'Designed a modular packaging system using kraft stock with foil accents. Each tea variant has a unique botanical illustration while maintaining consistency through the brand palette and layout grid.' },
        { step: '05', title: 'App UI Design', desc: 'Extended the brand to a companion mobile app UI. Used warm off-whites, earthy greens, and terracotta as the UI palette. Card-based layout with micro-animations for brew timers and product discovery.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
      conveying: 'T-Cheerzz communicates warmth, premium craft, and joyful ritual. Every touchpoint — from the handcrafted letterform to the textured packaging — reinforces that this is a tea brand with personality and soul.'
    },
    eternal: {
      title: 'Eternal Connections — Brand Identity',
      category: 'Brand Identity · Logo Design · Visual Identity',
      behance: 'https://www.behance.net/gallery/232743369/Eternal-Connections-Branding',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/404/89485f232743369.Y3JvcCwxNDk3LDExNzEsMzg5LDEwMw.png',
      overview: 'Eternal Connections is a lifestyle brand centred around meaningful human bonds. The identity needed to feel timeless, refined, and emotionally resonant — a mark that could live on jewellery, stationery, and digital touchpoints alike.',
      process: [
        { step: '01', title: 'Brand Brief & Positioning', desc: 'Workshopped with the client to define the brand archetype: The Lover — representing deep connection, warmth, and intimacy. The brand voice: quiet luxury, understated elegance.' },
        { step: '02', title: 'Symbol Exploration', desc: 'Explored symbols of connection: infinity loops, knot motifs, interlaced rings, and organic flow forms. The final direction used two overlapping crescents forming a soft, enclosed form — suggesting embrace and union.' },
        { step: '03', title: 'Typography & Colour', desc: 'Chose a refined serif typeface for the wordmark — set in tracking to feel spacious and elevated. The colour palette: warm ivory, deep charcoal, and a muted rose-gold for accent.' },
        { step: '04', title: 'Identity System', desc: 'Built out the full system: primary logo, secondary lockup, monogram mark, and usage guidelines. Applied to stationery, packaging, and social media templates to validate versatility.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop'],
      conveying: 'The identity conveys permanence and tenderness. The overlapping forms suggest two entities becoming one without losing their individual identity — a visual metaphor for connection itself.'
    },
    bliss: {
      title: 'Bliss — Wellness Brand Identity',
      category: 'Brand Identity · Logo Design · Wellness',
      behance: 'https://www.behance.net/gallery/232748839/Bliss-Branding',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/max_808/1bbbc1232748839.Y3JvcCw5ODMsNzY5LDE0MjEsMjc5.jpg',
      overview: 'Bliss is a wellness brand positioned around inner calm and holistic health. The design needed to feel gentle, trustworthy, and aspirational — inviting consumers into a state of ease.',
      process: [
        { step: '01', title: 'Wellness Landscape Analysis', desc: 'Mapped the wellness brand spectrum from clinical to bohemian. Identified a white space: brands that feel modern and scientific but also warm and human. Bliss would occupy this nuanced space.' },
        { step: '02', title: 'Visual Language Definition', desc: 'Defined key visual principles: soft geometry, breathable white space, organic curves, and a palette of sage green, warm white, and lavender. Inspired by nature, meditation, and clean living.' },
        { step: '03', title: 'Logo Construction', desc: 'The Bliss wordmark uses a custom-rounded typeface with optically adjusted letter-spacing. A soft petal-like abstract mark accompanies it, functioning as an icon across product labels and app screens.' },
        { step: '04', title: 'Brand Application', desc: 'Applied the identity across product packaging (supplement bottles, pouches), website wireframes, and social media kits. Consistent use of negative space reinforces the "room to breathe" brand philosophy.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe InDesign', 'Figma'],
      conveying: 'Bliss visually communicates calm authority. The palette and rounded forms feel approachable, while the restrained layout and refined typeface signal quality and care.'
    },
    fahrenheit: {
      title: 'Fahrenheit — Bold Brand Identity',
      category: 'Brand Identity · Typography · Visual Identity',
      behance: 'https://www.behance.net/gallery/232746451/Fahrenheit-Branding',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/404/e37a8f232746451.Y3JvcCw5NjMsNzUzLDE0MjgsMjc0.jpg',
      overview: 'Fahrenheit is an ambitious brand built on intensity and energy. Whether food, fashion, or lifestyle — the identity needed to command attention and radiate heat.',
      process: [
        { step: '01', title: 'Brand Archetype & Tone', desc: 'Defined Fahrenheit as The Hero archetype — bold, driven, and unapologetic. Tone: confident, direct, charged. The visual language would lean into contrast, weight, and kinetic energy.' },
        { step: '02', title: 'Typographic Direction', desc: 'Explored strong, condensed display typefaces. Settled on a custom-weighted all-caps wordmark with optically compressed letterforms. The "°" degree symbol integrated as a branding detail — referencing both temperature and precision.' },
        { step: '03', title: 'Colour & Texture', desc: 'A palette of pure black, ignition orange, and warm white. Textural photography of heat — flame, metal, steam — used as secondary brand assets to amplify the energy.' },
        { step: '04', title: 'Identity Rollout', desc: 'Rolled out across merchandise tags, packaging, digital banners, and environmental graphics. The identity scales from 2cm embossed labels to 6-metre building hoardings without losing impact.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop'],
      conveying: 'Fahrenheit communicates raw energy and ambition. It is designed to stop the eye — a brand that doesn\'t ask for attention, it demands it.'
    },
    aura: {
      title: 'Aura — Premium Brand Identity',
      category: 'Brand Identity · Logo Design · Luxury',
      behance: 'https://www.behance.net/gallery/232744743/Aura-Branding',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/404/bc1544232744743.Y3JvcCwxMDcxLDgzNywxMzcwLDI0MQ.jpg',
      overview: 'Aura is a premium lifestyle brand built around the concept of an invisible yet powerful personal energy — the aura one carries. The identity needed to feel sophisticated, otherworldly, and quietly aspirational.',
      process: [
        { step: '01', title: 'Concept Mapping', desc: 'Mapped the concept of "aura" — light, presence, energy fields, soft glow. This led to a visual language of soft radial forms, luminous gradients, and restrained elegance.' },
        { step: '02', title: 'Mark Development', desc: 'Developed an abstract mark from concentric oval rings that subtly evoke a glowing field of energy. The outer ring is solid; inner rings dissolve — suggesting emanation and presence.' },
        { step: '03', title: 'Colour & Material', desc: 'A palette of deep slate, warm gold, and ivory. Applied on matte black packaging with gold foil stamping for product lines — creating a tactile luxury experience consistent with the brand ethos.' },
        { step: '04', title: 'System & Application', desc: 'Applied across fragrance bottles, packaging sleeves, business cards, and digital. The identity system includes a strict "space of air" rule — generous margins and isolated marks to preserve the premium feel.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop'],
      conveying: 'Aura speaks to those who value presence over noise. It is a brand that communicates status through restraint — the luxury is in what is left unsaid.'
    },
    pmac: {
      title: 'PMAC — Exhibition Stall Branding',
      category: 'Environmental Design · Exhibition · Large Format',
      behance: 'https://www.behance.net/gallery/232753007/PMAC-Stall-Branding',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/404/2dc899232753007.Y3JvcCwxNDE4LDExMDksMCww.jpg',
      overview: 'PMAC needed a trade show stall that would communicate corporate authority and innovation in a crowded exhibition hall. The design had to work at scale, guide visitor flow, and align with the brand\'s established identity.',
      process: [
        { step: '01', title: 'Space & Brief Analysis', desc: 'Reviewed the stall dimensions (6m × 4m corner plot), foot-traffic flow patterns, and key messaging priorities. Identified three communication zones: Welcome / Product / CTA.' },
        { step: '02', title: 'Layout & Wayfinding', desc: 'Developed a spatial layout that draws visitors in with a prominent back wall visual, then guides them through product display columns to the conversation counter. Sightlines planned from 10m distance.' },
        { step: '03', title: 'Graphic Design & Print Specs', desc: 'Designed backwall graphics, hanging banners, standees, and counter fascia. All files prepared for large-format print at 100 DPI at final size (equivalent to 300 DPI at 33%). Included bleed marks and colour profiles (CMYK).' },
        { step: '04', title: 'Material Specification', desc: 'Specified materials: backlit fabric for the main panel, dibond for structural elements, and vinyl for floor graphics. Coordinated with print vendor for proofing and final production.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign'],
      conveying: 'The stall communicates PMAC\'s confidence and scale. The bold graphics command attention from across the hall while the structured layout creates a welcoming, professional environment for client conversations.'
    },
    vision1000: {
      title: 'Vision 1000 — Conference Brand Identity',
      category: 'Event Branding · Environmental Design · Identity',
      behance: 'https://www.behance.net/gallery/232749121/Vision-1000-Event-Branding',
      cover: 'https://mir-s3-cdn-cf.behance.net/project_modules/hd/142342232749121.68a30aef60924.png',
      overview: 'Vision 1000 is a flagship corporate conference brand. The design system needed to span stage design, printed programs, attendee badges, directional signage, and digital collateral — all within a single cohesive identity.',
      process: [
        { step: '01', title: 'Event Identity Strategy', desc: 'Defined the event\'s visual theme around "forward momentum" — using angular forms, upward directional elements, and an energetic colour palette of deep navy, electric blue, and gold.' },
        { step: '02', title: 'Core Identity Development', desc: 'Created the Vision 1000 wordmark and event emblem. The "1000" numeral was treated as a bold typographic anchor, with a dynamic slash motif suggesting forward motion and breaking boundaries.' },
        { step: '03', title: 'Stage & Environment', desc: 'Designed the main stage backdrop (12m × 4m), speaker podium graphics, and aisle banners. All designed to work under event lighting conditions with attention to contrast and readability from 50m.' },
        { step: '04', title: 'Print & Digital Collateral', desc: 'Produced attendee programs (A5, saddle-stitched), lanyards, name badges, and delegate folders. Delivered digital versions for social media countdown, event app, and post-event reports.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe InDesign', 'Adobe Photoshop'],
      conveying: 'Vision 1000 projects ambition and momentum. The bold typography and dynamic geometry communicate that this is a gathering of leaders — a space where big ideas are born and shared.'
    },
    tvs: {
      title: 'TVS — Corporate Wall Graphics',
      category: 'Environmental Design · Interior · Large Format',
      behance: 'https://www.behance.net/gallery/232742771/TVS-wall-Design',
      cover: 'https://mir-s3-cdn-cf.behance.net/projects/404/1f6d07232742771.Y3JvcCw4NjMxLDY3NTEsMjEzNiww.jpg',
      overview: 'TVS Motor Company commissioned large-scale interior wall murals for their corporate office — a space visited by global partners and senior leadership. The brief: communicate heritage, innovation, and Indian excellence.',
      process: [
        { step: '01', title: 'Site Visit & Space Analysis', desc: 'Visited the TVS office to photograph walls, measure dimensions, and understand lighting conditions. Identified 4 wall zones across the reception, corridor, boardroom, and canteen.' },
        { step: '02', title: 'Concept & Narrative', desc: 'Developed a visual narrative arc: "From Roots to Roads" — celebrating TVS\'s founding heritage, manufacturing excellence, racing legacy, and global ambition. Each wall zone tells one chapter.' },
        { step: '03', title: 'Artwork Development', desc: 'Created detailed vector and raster artworks for each zone. Used a mix of archival photography treatments, bold typography, and illustrative elements. Worked at 1:10 scale before final production files.' },
        { step: '04', title: 'Production & Installation', desc: 'Prepared print-ready files at full resolution for vinyl wall wraps. Coordinated with the installation team on surface preparation, panel seam placement, and final quality check on-site.' },
      ],
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'CorelDRAW'],
      conveying: 'The wall graphics transform a corporate space into a living brand story. Visitors experience TVS\'s journey — feeling the pride, scale, and ambition of a company that has shaped mobility across generations.'
    },
    laysog: {
      title: 'Lay\'s OG — The All-in-One Flavor Experience',
      category: 'Concept Branding · Packaging · Campaign · Advertising',
      behance: '',
      cover: 'images/lays-og-branding.png',
      overview: 'Lay\'s OG is a speculative packaging and campaign concept built around a simple but relatable consumer insight: choosing just one Lay\'s flavor is never easy. This concept reimagines the product experience by combining multiple iconic flavors into a single pack, where every bite delivers a different taste and creates a sense of surprise and variety.',
      process: [
        { step: '01', title: 'Consumer Insight & Ideation', desc: 'Started with an everyday observation — consumers at parties, movie nights, and gatherings always want more than one Lay\'s flavor. The idea: what if one pack contained them all? Explored the tension between choice overload and flavor curiosity.' },
        { step: '02', title: 'Brand Strategy & Positioning', desc: 'Positioned Lay\'s OG as a limited-edition flavor fusion pack targeting snack lovers, social gatherings, and consumers who enjoy variety. The name "OG" references the original spirit of the brand while signaling something new and bold.' },
        { step: '03', title: 'Packaging Design', desc: 'Combined vibrant gradients, ingredient imagery, and dynamic chip compositions inspired by different Lay\'s flavor variants. The packaging maintains the familiarity of the original brand identity while adding an energy of variety and surprise through multi-color flow and bold shelf presence.' },
        { step: '04', title: 'Product Visualization', desc: 'Created hero product shots with floating chips, ingredient splashes, and dramatic lighting. Used AI-assisted visualization and Photoshop compositing to achieve hyper-realistic product renders that feel campaign-ready.' },
        { step: '05', title: 'Campaign & Lifestyle Creatives', desc: 'Designed lifestyle advertisements showing the product in social contexts — friends sharing at parties, a person enjoying chips on the couch, groups at movie nights. The creatives position the product as fun, youthful, shareable, and socially engaging.' },
        { step: '06', title: 'Social Media Concepts', desc: 'Produced social media promotional visuals with bold text overlays ("Taste the Real OG", "Unleash the Flavour", "Friends & Flavor") designed for Instagram and Facebook feed impact.' },
      ],
      tools: ['Adobe Photoshop', 'AI-Assisted Visualization', 'Photo Manipulation', 'Digital Compositing'],
      conveying: 'Lay\'s OG conveys the joy of choice and the excitement of variety. It transforms a simple snacking moment into a flavor adventure — communicating that the best experiences come when you don\'t have to pick just one. The design is bold, energetic, and unapologetically fun.',
      gallery: [
        'images/lays-gallery-1.png',
        'images/lays-gallery-2.png',
        'images/lays-gallery-3.png',
        'images/lays-gallery-4.png',
        'images/lays-gallery-5.png'
      ]
    }
  };

  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');

  function openModal(key) {
    const p = projectData[key];
    if (!p) return;
    const stepsHTML = p.process.map(s => `
      <div class="modal-step">
        <div class="modal-step-num">${s.step}</div>
        <div>
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
        </div>
      </div>`).join('');
    modalContent.innerHTML = `
      <div class="modal-hero">
        <img src="${p.cover}" alt="${p.title}" class="modal-cover-img">
      </div>
      <div class="modal-body">
        <p class="modal-cat">${p.category}</p>
        <h2 class="modal-title">${p.title}</h2>
        ${p.behance ? `<a href="${p.behance}" target="_blank" class="modal-behance-btn">View on Behance ↗</a>` : '<p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:1.5rem;font-style:italic;">Speculative / Concept Project — Personal Creative Exploration</p>'}
        <div class="modal-section">
          <h3>Overview</h3>
          <p>${p.overview}</p>
        </div>
        <div class="modal-section">
          <h3>Design Process</h3>
          <div class="modal-steps">${stepsHTML}</div>
        </div>
        <div class="modal-section">
          <h3>What This Design Conveys</h3>
          <p class="modal-conveying">${p.conveying}</p>
        </div>
        <div class="modal-section">
          <h3>Tools Used</h3>
          <div class="modal-tools">${p.tools.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
        </div>
        ${p.gallery ? `<div class="modal-section">
          <h3>Project Gallery</h3>
          <div class="modal-gallery">${p.gallery.map((src, i) => `<img src="${src}" alt="${p.title} mockup ${i+1}" class="modal-gallery-img" onclick="openLightbox('${src}')">`).join('')}</div>
        </div>` : ''}
      </div>`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => modalContent.scrollTop = 0, 10);
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card[data-modal]').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.project-link')) return;
      openModal(card.dataset.modal);
    });
    card.style.cursor = 'pointer';
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});

// Fade in up animation for filtered cards
const style = document.createElement('style');
style.textContent = `
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);

// ===== IMAGE LIGHTBOX =====
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  lb.classList.add('active');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.getElementById('lightbox').classList.contains('active')) {
    closeLightbox();
    e.stopImmediatePropagation();
  }
});

// ===== PARALLAX & PREMIUM SCROLL =====
(function() {
  const isMobile = window.matchMedia('(max-width: 968px)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const heroContent = document.querySelector('.hero-content');
  const orbs = document.querySelectorAll('.hero-orb');

  let scrollY = 0, ticking = false;

  function onScroll() {
    scrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  function updateParallax() {
    ticking = false;
    const vh = window.innerHeight;

    // Hero content: fade out + subtle lift on scroll
    if (heroContent) {
      const progress = Math.min(scrollY / (vh * 0.6), 1);
      heroContent.style.opacity = 1 - progress;
      heroContent.style.transform = `translateY(${progress * 40}px)`;
    }

    // Orbs: slow parallax drift
    if (!isMobile) {
      orbs.forEach((orb, i) => {
        const speed = 0.03 + i * 0.015;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // Magnetic button hover (desktop only)
  if (!isMobile) {
    document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transition = 'transform 0.4s cubic-bezier(0.25,1,0.5,1)';
        btn.style.transform = 'translate(0,0)';
        setTimeout(() => btn.style.removeProperty('transition'), 400);
      });
    });
  }
})();
