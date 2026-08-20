/* ==========================================================================
   INQUIRY FORM COMPONENT
   Minimalist underline inputs with interactive pill selectors and validation
   ========================================================================== */

import { showToast } from '../utils/toast.js';

export function renderInquiryForm(containerId = 'inquiry-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <section class="section inquiry-section" id="inquiry">
      <div class="inquiry-ambient-glow"></div>

      <div class="container">
        <div class="section-header reveal-on-scroll">
          <span class="section-num">03</span>
          <div class="section-line"></div>
          <h2 class="section-title">COMMISSION / INQUIRY</h2>
        </div>

        <div style="max-width: 680px; margin: 0 auto 48px; text-align: center;" class="reveal-on-scroll">
          <h2 class="font-headline-xl" style="color: var(--color-on-surface); margin-bottom: 12px;">READY TO ELEVATE YOUR SERVER?</h2>
          <p class="font-body-lg" style="color: var(--color-on-surface-variant); margin-bottom: 8px;">
            Commission a bespoke cinematic production for your FiveM server, faction, or brand. We deliver premium visual content that sets you apart.
          </p>
          <p class="font-metadata" style="color: var(--color-on-surface-muted);">
            DIRECT EMAIL: <a href="mailto:contact.maxain@gmail.com" style="color: var(--color-secondary); text-decoration: underline;">contact.maxain@gmail.com</a>
          </p>
        </div>

        <form class="inquiry-form reveal-on-scroll" id="inquiryForm" novalidate>
          <!-- Project Type Selector -->
          <div class="form-group">
            <label class="form-label">PROJECT TYPE</label>
            <div class="form-select-pills" id="projectTypePills">
              <button type="button" class="pill-option active" data-value="Server Trailer">SERVER TRAILER</button>
              <button type="button" class="pill-option" data-value="Music Video">MUSIC VIDEO</button>
              <button type="button" class="pill-option" data-value="Mod / Asset Showcase">MOD / ASSET SHOWCASE</button>
              <button type="button" class="pill-option" data-value="Faction Trailer">FACTION TRAILER</button>
            </div>
            <input type="hidden" name="projectType" id="selectedProjectType" value="Server Trailer" />
          </div>

          <!-- Name & Email -->
          <div class="form-group">
            <label class="form-label" for="clientName">YOUR NAME / DISCORD *</label>
            <input class="form-control" type="text" id="clientName" name="name" placeholder="e.g. Alex#0001" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="clientEmail">EMAIL ADDRESS *</label>
            <input class="form-control" type="email" id="clientEmail" name="email" placeholder="e.g. contact@yourserver.com" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="clientCompany">SERVER / COMMUNITY NAME</label>
            <input class="form-control" type="text" id="clientCompany" name="company" placeholder="e.g. Elysium Roleplay" />
          </div>

          <!-- Budget Range -->
          <div class="form-group">
            <label class="form-label">PRODUCTION TIER</label>
            <div class="form-select-pills" id="budgetPills">
              <button type="button" class="pill-option" data-value="Starter">STARTER</button>
              <button type="button" class="pill-option active" data-value="Standard">STANDARD</button>
              <button type="button" class="pill-option" data-value="Premium">PREMIUM</button>
              <button type="button" class="pill-option" data-value="Bespoke">BESPOKE</button>
            </div>
            <input type="hidden" name="budget" id="selectedBudget" value="Standard" />
          </div>

          <!-- Project Vision -->
          <div class="form-group">
            <label class="form-label" for="clientVision">PROJECT DETAILS & VISION *</label>
            <textarea class="form-control" id="clientVision" name="vision" rows="4" style="resize: vertical;" placeholder="Tell us about your server, the vibe you're going for, any reference videos, and your ideal timeline..." required></textarea>
          </div>

          <!-- Submit Button -->
          <div style="display: flex; justify-content: flex-start; margin-top: 16px;">
            <button class="btn-primary" type="submit" id="submitInquiryBtn">
              TRANSMIT INQUIRY
              <span class="material-symbols-outlined" style="font-size: 18px;">send</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  `;

  // Pill option selection logic
  function setupPills(containerId, hiddenInputId) {
    const container = document.getElementById(containerId);
    const hiddenInput = document.getElementById(hiddenInputId);
    if (!container || !hiddenInput) return;

    container.querySelectorAll('.pill-option').forEach(pill => {
      pill.addEventListener('click', () => {
        container.querySelectorAll('.pill-option').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        hiddenInput.value = pill.dataset.value;
      });
    });
  }

  setupPills('projectTypePills', 'selectedProjectType');
  setupPills('budgetPills', 'selectedBudget');

  // Form submission & validation
  const form = document.getElementById('inquiryForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const vision = document.getElementById('clientVision').value.trim();

    if (!name || !email || !vision) {
      showToast('Please complete all required fields.', 'error');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      showToast('Please provide a valid email address.', 'error');
      return;
    }

    const submitBtn = document.getElementById('submitInquiryBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      TRANSMITTING...
      <span class="material-symbols-outlined" style="font-size: 18px; animation: spin 1s infinite linear;">sync</span>
    `;

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        TRANSMIT INQUIRY
        <span class="material-symbols-outlined" style="font-size: 18px;">send</span>
      `;
      showToast('Commission received. We will reach out via Discord or email within 24 hours.', 'success', 6000);
    }, 1200);
  });
}
