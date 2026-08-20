/* ==========================================================================
   WORKS GALLERY COMPONENT
   Cinematic showcase for official releases
   ========================================================================== */

import { PROJECTS } from '../data/projects.js';

export function renderWorksGallery(containerId = 'works-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  function buildGalleryHTML() {
    return `
      <section class="section" id="works">
        <div class="container">
          <div class="section-header reveal-on-scroll">
            <span class="section-num">01</span>
            <div class="section-line"></div>
            <h2 class="section-title">FEATURED PRODUCTION</h2>
          </div>

          <!-- Featured Project Card -->
          <div class="grid-12" id="projectsGrid">
            ${PROJECTS.map(project => `
              <article class="project-card col-12 reveal-on-scroll" data-id="${project.id}">
                <div class="project-card-image-wrap aspect-16-9" style="position: relative;">
                  <img class="project-card-img" src="${project.image}" alt="${project.title}" loading="lazy" />
                  <div class="project-card-scrim"></div>
                  <div class="project-card-badge">${project.badge || project.categoryLabel}</div>
                  
                  <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none;">
                    <div style="display: flex; align-items: center; gap: 10px; background: rgba(18, 20, 20, 0.85); border: 1px solid var(--color-secondary); color: var(--color-secondary); padding: 14px 28px; font-weight: 600; font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; box-shadow: var(--shadow-elevation);">
                      <span class="material-symbols-outlined" style="font-size: 24px;">play_circle</span>
                      <span>WATCH OFFICIAL MOVIE</span>
                    </div>
                  </div>
                </div>

                <div class="project-card-info">
                  <div>
                    <div class="project-card-header">
                      <h3 class="project-card-title" style="font-size: 32px;">${project.title}</h3>
                      <span class="material-symbols-outlined project-card-arrow" style="font-size: 24px;">arrow_outward</span>
                    </div>
                    <p class="project-card-meta" style="margin-top: 4px;">${project.subtitle} · ${project.director}</p>
                    <p class="font-body-md" style="color: var(--color-on-surface-variant); margin-top: 12px; max-width: 800px; line-height: 26px;">
                      ${project.description}
                    </p>
                  </div>

                  <div class="project-card-tags" style="margin-top: 16px;">
                    ${project.tags.map(t => `<span class="project-card-tag">${t}</span>`).join('')}
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function attachListeners() {
    // Project card click handlers to open Project Modal
    mount.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => {
        const projectId = card.dataset.id;
        const project = PROJECTS.find(p => p.id === projectId);
        if (project) {
          window.dispatchEvent(new CustomEvent('open-project-modal', { detail: project }));
        }
      });
    });
  }

  mount.innerHTML = buildGalleryHTML();
  attachListeners();
}
