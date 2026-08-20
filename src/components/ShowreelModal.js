/* ==========================================================================
   SHOWREEL / FILM PLAYER MODAL COMPONENT
   Embedded YouTube cinematic player with noir container
   ========================================================================== */

export function renderShowreelModal(containerId = 'showreel-modal-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <div class="modal-backdrop" id="showreelModalBackdrop" role="dialog" aria-modal="true" aria-hidden="true">
      <div class="modal-container" style="max-width: 1100px; background: #000; padding: 0; overflow: hidden;">
        <button class="modal-close-btn" id="showreelCloseBtn" aria-label="Close Player">
          <span class="material-symbols-outlined">close</span>
        </button>

        <div style="position: relative; width: 100%; aspect-ratio: 16 / 9; background: #000;">
          <iframe 
            id="showreelIframe" 
            style="width: 100%; height: 100%; border: none;" 
            src="" 
            title="Maxain Films — Kau Datang, Kan?" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen>
          </iframe>
        </div>

        <div style="padding: 20px 28px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; background: var(--color-surface-container-low); border-top: 1px solid var(--color-outline-subtle);">
          <div>
            <span class="font-label-caps" style="color: var(--color-secondary); display: block; margin-bottom: 4px;">NOW PLAYING · DEBUT SHORT FILM</span>
            <h4 class="font-headline-sm" style="font-size: 18px; margin: 0; color: var(--color-on-surface);">IME SHORT MOVIE - KAU DATANG, KAN?</h4>
          </div>

          <a class="btn-ghost" href="https://www.youtube.com/watch?v=OM5q820kHJA" target="_blank" rel="noopener" style="padding: 10px 20px; font-size: 11px;">
            WATCH ON YOUTUBE
            <span class="material-symbols-outlined" style="font-size: 16px;">open_in_new</span>
          </a>
        </div>
      </div>
    </div>
  `;

  const backdrop = document.getElementById('showreelModalBackdrop');
  const closeBtn = document.getElementById('showreelCloseBtn');
  const iframe = document.getElementById('showreelIframe');

  function closeModal() {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
    iframe.src = ''; // Stop video playback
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

  window.addEventListener('open-showreel', (e) => {
    const videoId = (e && e.detail && e.detail.youtubeId) ? e.detail.youtubeId : 'OM5q820kHJA';
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
}
