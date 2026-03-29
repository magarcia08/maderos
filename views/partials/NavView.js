/**
 * NavView — Partial view para el navbar
 * Genera el HTML del navbar y lo inserta en el DOM
 */

export class NavView {
  static render(activePage = 'index.html') {
    return `
<!-- CURSOR -->
<div class="cursor" id="cursor"></div>
<div class="cursor-ring" id="cursorRing"></div>

<!-- NAVBAR -->
<nav class="navbar" id="navbar">
  <a href="index.html" class="navbar__logo">
    <span class="navbar__logo-ras">RAS</span>
    <span class="navbar__logo-main">MADEROS</span>
    <span class="navbar__logo-sub">MUEBLES</span>
  </a>

  <ul class="navbar__links">
    <li><a href="index.html#nosotros">Nosotros</a></li>
    <li><a href="index.html#productos">Productos</a></li>
    <li><a href="index.html#garantia">Garantía</a></li>
    <li><a href="index.html#testimonios">Clientes</a></li>
    <li><a href="index.html#contacto" class="navbar__cta">Cotizar</a></li>
  </ul>

  <button class="navbar__hamburger hide-desktop" id="hamburger" aria-label="Menu">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- MOBILE MENU -->
<nav class="navbar__mobile" id="mobileMenu">
  <a href="index.html#nosotros">Nosotros</a>
  <a href="index.html#productos">Productos</a>
  <a href="index.html#garantia">Garantía</a>
  <a href="index.html#testimonios">Clientes</a>
  <a href="alcoba.html">Alcoba</a>
  <a href="sala.html">Sala</a>
  <a href="comedor.html">Comedor</a>
  <a href="closet.html">Closet & Tocadores</a>
  <a href="accesorios.html">Accesorios</a>
  <a href="index.html#contacto">Cotizar</a>
</nav>
    `.trim();
  }
}
