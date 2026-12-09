export const header = `
      <div class="header-content">
        <a class="logoheader" href="index.html" aria-label="Ir al inicio">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="52" height="52" aria-hidden="true">
    <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" stroke-width="3" />
    <polygon points="32,8 46,15 32,22 18,15" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
    <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <g stroke-width="2.8">
        <path d="M18 20 L32 27 L46 20" />
        <path d="M18 25 L32 32 L46 25" />
      </g>
      <g stroke-width="4">
        <path d="M20 39 L27 54 L34 39" />
        <path d="M44 39 V49 A5 5 0 0 1 39 54" />
      </g>
    </g>
  </svg>
</a>
        <nav class="nav">
          <ul class="nav-list">
            <li><a href="about.html">Sobre mí</a></li>
            <li><a href="index.html#skills">Habilidades</a></li>
            <li><a href="index.html#cheatsheet">Fichas de referencia rápida</a></li>
            <li><a href="recursos.html">Recursos</a></li>
            <li><a href="contacto.html">Contacto</a></li>
          </ul>
        </nav>
        <div id="weather-widget">
        </div>
        <button class="btnLightMode" aria-label="Cambiar modo de luz">
        <span class="iconSun"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="5"></circle>
  <line x1="12" y1="1" x2="12" y2="3"></line>
  <line x1="12" y1="21" x2="12" y2="23"></line>
  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
  <line x1="1" y1="12" x2="3" y2="12"></line>
  <line x1="21" y1="12" x2="23" y2="12"></line>
  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
</svg></span>
        <span class="iconMoon"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
</svg></span>
        </button>
        <button class="hamburger" aria-label="Abrir menú">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>`;

export const footer = `
      <nav class="footer-nav">
        <a
          href="https://github.com/Trinchapinos"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub</a
        >
        <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="index.html">Home</a>
        <a href="contacto.html">Contacto</a>
      </nav>
      <p class="copyright">
        &copy; 2026 Víctor Jurado Beltrán <span class="heart">❤</span> -
        Estudiante de Desarrollo web con IA
      </p>`;
