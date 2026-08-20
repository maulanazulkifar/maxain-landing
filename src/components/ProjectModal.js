/* ==========================================================================
   PROJECT DETAIL MODAL COMPONENT
   In-depth technical breakdown and cinematic stills inspector
   ========================================================================== */

export function renderProjectModal(containerId = 'modal-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <div class="modal-backdrop" id="projectModalBackdrop" role="dialog" aria-modal="true" aria-hidden="true">
      <div class="modal-container" id="projectModalContainer">
        <button class="modal-close-btn" id="projectModalCloseBtn" aria-label="Close Modal">
          <span class="material-symbols-outlined">close</span>
        </button>

        <div class="modal-media-wrap" style="position: relative;">
          <img id="modalImg" src="" alt="" />
          <div id="modalPlayOverlay" style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.4); cursor: pointer;">
            <div style="display: flex; align-items: center; gap: 10px; background: rgba(18, 20, 20, 0.85); border: 1px solid var(--color-secondary); color: var(--color-secondary); padding: 12px 24px; font-weight: 600; font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase;">
              <span class="material-symbols-outlined" style="font-size: 24px;">play_circle</span>
              <span>PLAY FILM</span>
            </div>
          </div>
        </div>

        <div class="modal-body">
          <p class="modal-subtitle" id="modalCategory"></p>
          <h2 class="modal-title" id="modalTitle"></h2>
          
          <div class="modal-specs-grid">
            <div class="modal-spec-item">
              <span class="modal-spec-title">PRODUCED BY</span>
              <span class="modal-spec-value" id="modalDirector"></span>
            </div>
            <div class="modal-spec-item">
              <span class="modal-spec-title">CLIENT</span>
              <span class="modal-spec-value" id="modalClient"></span>
            </div>
            <div class="modal-spec-item">
              <span class="modal-spec-title">RELEASE YEAR</span>
              <span class="modal-spec-value" id="modalYear"></span>
            </div>
          </div>

          <p class="modal-description" id="modalDescription"></p>

          <h4 class="font-label-caps" style="color: var(--color-secondary); margin-bottom: 16px;">TECHNICAL BREAKDOWN</h4>
          <ul id="modalBreakdownList" style="list-style: none; display: flex; flex-direction: column; gap: 12px; margin-bottom: 32px;"></ul>

          <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; border-top: 1px solid var(--color-outline-subtle); padding-top: 24px;">
            <a id="modalYoutubeLink" class="btn-primary" href="https://www.youtube.com/watch?v=OM5q820kHJA" target="_blank" rel="noopener" style="padding: 12px 24px; font-size: 11px;">
              WATCH FULL MOVIE ON YOUTUBE
              <span class="material-symbols-outlined" style="font-size: 16px;">open_in_new</span>
            </a>

            <button class="btn-ghost" id="modalInquireBtn" style="padding: 12px 24px; font-size: 11px;">
              COMMISSION SIMILAR PRODUCTION
              <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const backdrop = document.getElementById('projectModalBackdrop');
  const closeBtn = document.getElementById('projectModalCloseBtn');
  const inquireBtn = document.getElementById('modalInquireBtn');
  const playOverlay = document.getElementById('modalPlayOverlay');
  let currentProject = null;

  function closeModal() {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      closeModal();
    }
  });

  inquireBtn.addEventListener('click', () => {
    closeModal();
    const inquirySection = document.getElementById('inquiry');
    if (inquirySection) inquirySection.scrollIntoView({ behavior: 'smooth' });
  });

  playOverlay.addEventListener('click', () => {
    closeModal();
    window.dispatchEvent(new CustomEvent('open-showreel', { detail: currentProject }));
  });

  // Global event listener to open project modal
  window.addEventListener('open-project-modal', (e) => {
    const p = e.detail;
    if (!p) return;
    currentProject = p;

    document.getElementById('modalImg').src = p.image;
    document.getElementById('modalImg').alt = p.title;
    document.getElementById('modalCategory').textContent = `${p.categoryLabel} · ${p.year}`;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalDirector').textContent = p.director;
    document.getElementById('modalClient').textContent = p.client;
    document.getElementById('modalYear').textContent = p.year;
    document.getElementById('modalDescription').textContent = p.description;

    const ytLink = document.getElementById('modalYoutubeLink');
    if (p.youtubeUrl) {
      ytLink.href = p.youtubeUrl;
      ytLink.style.display = 'inline-flex';
    } else {
      ytLink.style.display = 'none';
    }

    const breakdownList = document.getElementById('modalBreakdownList');
    breakdownList.innerHTML = p.breakdown.map(item => `
      <li style="display: flex; gap: 12px; font-size: 14px; color: var(--color-on-surface-variant); line-height: 22px;">
        <span style="color: var(--color-secondary);">■</span>
        <span>${item}</span>
      </li>
    `).join('');

    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
}
