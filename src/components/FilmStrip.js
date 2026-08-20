/* ==========================================================================
   FILM STRIP COMPONENT
   Horizontal continuous reel with edge gradient fades
   ========================================================================== */

import { FILMSTRIP_FRAMES } from '../data/projects.js';

export function renderFilmStrip(containerId = 'filmstrip-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  // Duplicate items for infinite seamless scroll loop
  const duplicatedFrames = [...FILMSTRIP_FRAMES, ...FILMSTRIP_FRAMES, ...FILMSTRIP_FRAMES];

  mount.innerHTML = `
    <section class="filmstrip-section" id="showreel">
      <div class="container filmstrip-header reveal-on-scroll">
        <div class="section-header" style="margin-bottom: 0;">
          <span class="section-num">REEL</span>
          <div class="section-line"></div>
          <h2 class="section-title">BEHIND THE SCENES · PRODUCTION STILLS</h2>
        </div>
      </div>

      <div class="filmstrip-container">
        <div class="filmstrip-fade-left"></div>
        <div class="filmstrip-fade-right"></div>

        <div class="filmstrip-track">
          ${duplicatedFrames.map(frame => `
            <div class="filmstrip-item" data-title="${frame.title}">
              <img src="${frame.image}" alt="${frame.title}" loading="lazy" />
              <div class="filmstrip-item-overlay">
                <span class="filmstrip-item-sub">${frame.category}</span>
                <h4 class="filmstrip-item-title">${frame.title}</h4>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  mount.querySelectorAll('.filmstrip-item').forEach(item => {
    item.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('open-showreel'));
    });
  });
}
