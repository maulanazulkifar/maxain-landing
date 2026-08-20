/* ==========================================================================
   TEAM MEMBER DETAIL MODAL COMPONENT
   Interactive showcase for individual member bio, specializations, and filmography
   ========================================================================== */

export function renderTeamModal(containerId = 'team-modal-mount') {
  let mount = document.getElementById(containerId);
  if (!mount) {
    // Auto-create mount container if not exists in DOM
    mount = document.createElement('div');
    mount.id = containerId;
    document.body.appendChild(mount);
  }

  mount.innerHTML = `
    <div class="modal-backdrop" id="teamModalBackdrop" role="dialog" aria-modal="true" aria-hidden="true">
      <div class="modal-container" id="teamModalContainer" style="max-width: 850px;">
        <button class="modal-close-btn" id="teamModalCloseBtn" aria-label="Close Modal">
          <span class="material-symbols-outlined">close</span>
        </button>

        <div style="display: grid; grid-template-columns: 280px 1fr; gap: 32px; align-items: start;" class="team-modal-layout">
          <!-- Left Column: Portrait & Skills -->
          <div>
            <div style="aspect-ratio: 3 / 4; overflow: hidden; background: var(--color-surface-container-lowest); border: 1px solid var(--color-outline-subtle); margin-bottom: 20px;">
              <img id="teamModalImg" src="" alt="" style="width: 100%; height: 100%; object-fit: cover;" />
            </div>

            <div style="border-top: 1px solid var(--color-outline-subtle); padding-top: 16px;">
              <h5 class="font-label-caps" style="color: var(--color-secondary); margin-bottom: 12px;">SPECIALIZATIONS</h5>
              <div id="teamModalSkills" style="display: flex; flex-wrap: wrap; gap: 6px;"></div>
            </div>
          </div>

          <!-- Right Column: Info & Filmography -->
          <div class="modal-body" style="padding: 0;">
            <span class="font-label-caps" style="color: var(--color-secondary); letter-spacing: 0.15em;" id="teamModalRole"></span>
            <h2 class="modal-title" style="font-size: 32px; margin-top: 4px; margin-bottom: 16px;" id="teamModalName"></h2>
            
            <p class="font-body-md" style="color: var(--color-on-surface-variant); line-height: 24px; margin-bottom: 28px;" id="teamModalBio"></p>

            <!-- Filmography & Credits Section -->
            <div style="margin-bottom: 28px; border-top: 1px solid var(--color-outline-subtle); padding-top: 20px;">
              <h4 class="font-label-caps" style="color: var(--color-secondary); margin-bottom: 12px;">PORTFOLIO & CREDITED WORKS</h4>
              <div id="teamModalFilmography" style="display: flex; flex-direction: column; gap: 10px;"></div>
            </div>

            <!-- Footer Action -->
            <div style="display: flex; justify-content: flex-end; gap: 16px; border-top: 1px solid var(--color-outline-subtle); padding-top: 20px;">
              <button class="btn-primary" id="teamModalInquireBtn" style="padding: 10px 20px; font-size: 11px;">
                COMMISSION THE TEAM
                <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const backdrop = document.getElementById('teamModalBackdrop');
  const closeBtn = document.getElementById('teamModalCloseBtn');
  const inquireBtn = document.getElementById('teamModalInquireBtn');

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

  // Global event listener to open team modal
  window.addEventListener('open-team-modal', (e) => {
    const member = e.detail;
    if (!member) return;

    document.getElementById('teamModalImg').src = member.image;
    document.getElementById('teamModalImg').alt = member.name;
    document.getElementById('teamModalName').textContent = member.name;
    document.getElementById('teamModalRole').textContent = member.role;
    document.getElementById('teamModalBio').textContent = member.bio;

    // Render Specializations
    const skillsContainer = document.getElementById('teamModalSkills');
    skillsContainer.innerHTML = (member.specializations || []).map(skill => `
      <span style="font-size: 11px; color: var(--color-on-surface); background: var(--color-surface-container); border: 1px solid var(--color-outline-subtle); padding: 3px 8px;">
        ${skill}
      </span>
    `).join('');

    // Render Filmography
    const filmographyContainer = document.getElementById('teamModalFilmography');
    filmographyContainer.innerHTML = (member.filmography || []).map(film => `
      <div style="display: flex; justify-content: space-between; align-items: center; background: var(--color-surface-container-lowest); border: 1px solid var(--color-outline-subtle); padding: 10px 14px;">
        <div>
          <h5 style="font-size: 13px; font-weight: 600; color: var(--color-on-surface); margin: 0;">${film.title}</h5>
          <span style="font-size: 11px; color: var(--color-secondary);">${film.role} · ${film.year}</span>
        </div>
        ${film.link && film.link.startsWith('http') ? `
          <a href="${film.link}" target="_blank" rel="noopener" style="color: var(--color-on-surface-variant); display: flex; align-items: center;" title="View Project">
            <span class="material-symbols-outlined" style="font-size: 18px;">open_in_new</span>
          </a>
        ` : `
          <span class="material-symbols-outlined" style="font-size: 18px; color: var(--color-outline);">arrow_forward</span>
        `}
      </div>
    `).join('');

    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
}
