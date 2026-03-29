/**
 * FooterView — Partial view para el footer
 */

export class FooterView {
  static render() {
    return `
<footer class="footer">
  <div class="footer__top">
    <div class="footer__brand">
      <div class="footer__brand-name">MADEROS</div>
      <div class="footer__brand-sub">RAS · MUEBLES · GIRÓN</div>
      <p class="footer__tagline">"Transformamos la madera<br>en el corazón de tu hogar."</p>
      <div class="footer__socials">
        <a href="#" class="footer__social" title="Facebook">f</a>
        <a href="#" class="footer__social" title="Instagram">ig</a>
        <a href="https://wa.me/573172312301" class="footer__social" title="WhatsApp" target="_blank">wa</a>
        <a href="#" class="footer__social" title="TikTok">tk</a>
      </div>
    </div>

    <div class="footer__col">
      <h4>Productos</h4>
      <ul>
        <li><a href="alcoba.html">Camas & Camarotes</a></li>
        <li><a href="sala.html">Juegos de Sala</a></li>
        <li><a href="comedor.html">Comedores</a></li>
        <li><a href="closet.html">Closets & Tocadores</a></li>
        <li><a href="accesorios.html">Sillas & Accesorios</a></li>
      </ul>
    </div>

    <div class="footer__col">
      <h4>Empresa</h4>
      <ul>
        <li><a href="index.html#nosotros">Nuestra Historia</a></li>
        <li><a href="index.html#garantia">Garantía</a></li>
        <li><a href="index.html#testimonios">Clientes</a></li>
        <li><a href="index.html#contacto">Cotizar</a></li>
      </ul>
    </div>

    <div class="footer__col">
      <h4>Contacto</h4>
      <ul>
        <li><a href="tel:+573172312301">+57 317 231 2301</a></li>
        <li><a href="tel:+573213844007">+57 321 384 4007</a></li>
        <li><a href="mailto:maderosmuebles62@gmail.com">maderosmuebles62@gmail.com</a></li>
        <li><a href="#">Puerto Madero, Girón</a></li>
      </ul>
    </div>
  </div>

  <div class="footer__bottom">
    <span>© 2025 RAS Maderos Muebles · Girón, Santander, Colombia</span>
    <div class="footer__bottom-links">
      <a href="#">Política de Privacidad</a>
      <a href="#">Términos de Servicio</a>
    </div>
    <span class="footer__badge">Hecho con ♥ en Santander</span>
  </div>
</footer>
    `.trim();
  }
}
