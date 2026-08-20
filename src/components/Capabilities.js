/* ==========================================================================
   CAPABILITIES COMPONENT
   4-pillar virtual production and cinematic pipeline matrix
   ========================================================================== */

import { CAPABILITIES } from '../data/capabilities.js';
import { audioEngine } from './AudioEngine.js';

export function renderCapabilities(containerId = 'capabilities-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <section class="section" id="capabilities" style="background: var(--color-surface-container-lowest); border-top: 1px solid var(--color-outline-subtle);">
      <div class="container">
        <div class="section-header reveal-on-scroll">
          <span class="section-num">02</span>
          <div class="section-line"></div>
          <h2 class="section-title">TECHNICAL CAPABILITIES</h2>
        </div>

        <div class="capabilities-grid">
          ${CAPABILITIES.map((cap, index) => `
            <div class="capability-card reveal-on-scroll stagger-${index + 1}">
              <div>
                <div class="capability-number">${cap.number}</div>
                <h3 class="capability-title">${cap.title}</h3>
                <p class="capability-desc">${cap.description}</p>
              </div>

              <ul class="capability-features">
                ${cap.features.map(f => `
                  <li class="capability-feature-item">${f}</li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;

  mount.querySelectorAll('.capability-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      audioEngine.playClick();
    });
  });
}
