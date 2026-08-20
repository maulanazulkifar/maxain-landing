/* ==========================================================================
   COLLECTIVE ROSTER COMPONENT
   Maxain Films — Core Creative Team
   ========================================================================== */

import { COLLECTIVE } from '../data/collective.js';

export function renderCollective(containerId = 'collective-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <section class="section" id="roster" style="border-top: 1px solid var(--color-outline-subtle);">
      <div class="container">
        <div class="section-header reveal-on-scroll">
          <span class="section-num">02</span>
          <div class="section-line"></div>
          <h2 class="section-title">THE TEAM · COLLECTIVE</h2>
        </div>

        <div class="collective-grid">
          ${COLLECTIVE.map((member) => `
            <div class="collective-card reveal-on-scroll" data-id="${member.id}" style="cursor: pointer;">
              <div class="collective-img-wrap">
                <img class="collective-img" src="${member.image}" alt="${member.name}" loading="lazy" />
                <div class="collective-card-scrim"></div>
              </div>
              <div class="collective-info" style="display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                  <h3 class="collective-name">${member.name}</h3>
                  <p class="collective-role" style="margin-bottom: 0;">${member.role}</p>
                </div>
                
                <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--color-outline-subtle); display: flex; align-items: center; justify-content: space-between;">
                  <span class="font-label-caps" style="font-size: 10px; color: var(--color-secondary); letter-spacing: 0.15em;">VIEW PROFILE</span>
                  <span class="material-symbols-outlined" style="font-size: 16px; color: var(--color-secondary);">arrow_outward</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div style="text-align: center;" class="reveal-on-scroll">
          <a class="btn-text-link" href="#inquiry" id="joinCollectiveBtn">
            COMMISSION THE TEAM
            <span class="material-symbols-outlined icon" style="font-size: 16px;">arrow_forward</span>
          </a>
        </div>
      </div>
    </section>
  `;

  // Attach click listener to each collective card
  mount.querySelectorAll('.collective-card').forEach(card => {
    card.addEventListener('click', () => {
      const memberId = card.dataset.id;
      const member = COLLECTIVE.find(m => m.id === memberId);
      if (member) {
        window.dispatchEvent(new CustomEvent('open-team-modal', { detail: member }));
      }
    });
  });
}
