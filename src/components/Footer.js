/* ==========================================================================
   FOOTER COMPONENT
   ========================================================================== */

export function renderFooter(containerId = 'footer-mount') {
  const mount = document.getElementById(containerId);
  if (!mount) return;

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container reveal-on-scroll">
        <h2 class="footer-logo">MAXAIN FILMS</h2>

        <nav class="footer-links">
          <a class="footer-link" href="#showreel">SHOWREEL</a>
          <a class="footer-link" href="#works">PROJECTS</a>
          <a class="footer-link" href="#roster">THE COLLECTIVE</a>
          <a class="footer-link" href="https://instagram.com" target="_blank" rel="noopener">INSTAGRAM</a>
          <a class="footer-link" href="https://vimeo.com" target="_blank" rel="noopener">VIMEO</a>
          <a class="footer-link" href="mailto:contact@maxainfilms.com">CONTACT</a>
        </nav>

        <p class="footer-copyright">
          © ${new Date().getFullYear()} MAXAIN FILMS. GTA V worlds, crafted cinematically.
        </p>
      </div>
    </footer>
  `;
}
