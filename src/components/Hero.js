/* ==========================================================================
   HERO COMPONENT
   Cinematic opening statement with live technical specs and actions
   ========================================================================== */

export function renderHero(containerId = 'hero-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <header class="hero-section" id="hero">
      <div class="hero-shader-bg">
        <canvas id="bg-shader-canvas" style="display:block; width:100%; height:100%;"></canvas>
      </div>

      <div class="hero-gradient-overlay"></div>

      <div class="container hero-content reveal-on-scroll">
        <div class="hero-tagline">
          CINEMATOGRAPHY · FIVEM PRODUCTION · ROCKSTAR EDITOR
        </div>

        <h1 class="font-display-lg hero-title">
          GTA V worlds,<br />crafted cinematically.
        </h1>

        <div class="hero-actions">
          <a class="btn-primary" href="#works" id="heroWorksBtn">
            VIEW SELECTED WORKS
            <span class="material-symbols-outlined" style="font-size: 18px;">arrow_forward</span>
          </a>

          <button class="btn-ghost" id="heroShowreelBtn">
            <span class="material-symbols-outlined" style="font-size: 20px; color: var(--color-secondary);">play_circle</span>
            WATCH SHORT FILM
          </button>
        </div>

        <div class="hero-specs-bar">
          <div class="hero-spec-item">
            <span class="hero-spec-label">PRIMARY ENGINE</span>
            <span class="hero-spec-value">GTA V · Rockstar Editor</span>
          </div>
        </div>
      </div>
    </header>
  `;

  document.getElementById('heroShowreelBtn')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('open-showreel'));
  });
}
