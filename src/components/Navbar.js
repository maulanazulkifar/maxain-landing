/* ==========================================================================
   NAVBAR COMPONENT
   Fixed cinematic glassmorphism navigation with mobile drawer
   ========================================================================== */

export function renderNavbar(containerId = 'nav-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <nav class="site-nav" id="mainNav">
      <div class="container nav-container">
        <a class="brand-logo" href="#">
          MAXAIN FILMS
        </a>

        <div class="nav-links">
          <a class="nav-link" href="#showreel" data-nav="showreel">SHOWREEL</a>
          <a class="nav-link" href="#works" data-nav="works">WORKS</a>
          <a class="nav-link" href="#roster" data-nav="roster">ROSTER</a>
          <a class="nav-link" href="#inquiry" data-nav="inquiry">INQUIRY</a>
        </div>

        <div class="nav-actions">
          <a class="btn-text-link hidden-mobile" href="#inquiry">
            INQUIRE
            <span class="material-symbols-outlined icon" style="font-size: 16px;">arrow_forward</span>
          </a>

          <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Open Menu">
            <span class="material-symbols-outlined" id="menuIcon">menu</span>
          </button>
        </div>
      </div>
    </nav>

    <!-- Mobile Drawer -->
    <div class="mobile-nav-drawer" id="mobileDrawer">
      <div class="mobile-nav-links">
        <a class="mobile-nav-link" href="#showreel">SHOWREEL</a>
        <a class="mobile-nav-link" href="#works">SELECTED WORKS</a>
        <a class="mobile-nav-link" href="#roster">THE COLLECTIVE</a>
        <a class="mobile-nav-link" href="#inquiry">START AN INQUIRY</a>
      </div>
    </div>
  `;

  // Scroll listener for nav elevation
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Mobile Drawer Toggle
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const menuIcon = document.getElementById('menuIcon');

  mobileBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    menuIcon.textContent = isOpen ? 'close' : 'menu';
  });

  drawer.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      menuIcon.textContent = 'menu';
    });
  });

  // Active state scrollspy
  const sections = document.querySelectorAll('section[id], header[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.dataset.nav === current) {
        link.classList.add('active');
      }
    });
  });
}
