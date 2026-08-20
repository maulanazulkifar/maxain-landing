/* ==========================================================================
   MAXAIN FILMS - MAIN ENTRY POINT
   Component Orchestration & Application Initialization
   ========================================================================== */

import { renderNavbar } from './components/Navbar.js';
import { renderHero } from './components/Hero.js';
import { initBackgroundShader } from './shaders/backgroundShader.js';
import { renderFilmStrip } from './components/FilmStrip.js';
import { renderWorksGallery } from './components/WorksGallery.js';
import { renderCollective } from './components/Collective.js';
import { renderInquiryForm } from './components/InquiryForm.js';
import { renderFooter } from './components/Footer.js';
import { renderProjectModal } from './components/ProjectModal.js';
import { renderShowreelModal } from './components/ShowreelModal.js';
import { renderTeamModal } from './components/TeamModal.js';
import { initCustomCursor } from './components/CustomCursor.js';
import { setupScrollObserver } from './utils/observer.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mount core layout components
  renderNavbar('nav-mount');
  renderHero('hero-mount');
  renderFilmStrip('filmstrip-mount');
  renderWorksGallery('works-mount');
  renderCollective('collective-mount');
  renderInquiryForm('inquiry-mount');
  renderFooter('footer-mount');

  // 2. Mount modals and overlays
  renderProjectModal('modal-mount');
  renderShowreelModal('showreel-modal-mount');
  renderTeamModal('team-modal-mount');

  // 3. Initialize custom viewfinder cursor
  initCustomCursor();

  // 4. Initialize WebGL Shader for Hero atmospheric background
  initBackgroundShader('bg-shader-canvas');

  // 5. Setup smooth scroll reveal observer
  let scrollObserver = setupScrollObserver('.reveal-on-scroll');

  window.addEventListener('re-observe', () => {
    if (scrollObserver) scrollObserver.disconnect();
    scrollObserver = setupScrollObserver('.reveal-on-scroll');
  });

  console.log('🎬 Maxain Films initialized successfully.');
});
