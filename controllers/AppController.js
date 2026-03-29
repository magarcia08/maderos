/**
 * RAS Maderos Muebles — Main Controller
 * MVC: Este archivo actúa como el Controller principal
 * Inicializa todos los módulos y gestiona interacciones UI
 */

import { ProductModel } from '../models/ProductModel.js';
import { NavView } from '../views/partials/NavView.js';
import { FooterView } from '../views/partials/FooterView.js';

/* ── CURSOR CONTROLLER ── */
class CursorController {
  constructor() {
    this.dot  = document.getElementById('cursor');
    this.ring = document.getElementById('cursorRing');
    if (!this.dot || !this.ring) return;
    this.mx = 0; this.my = 0; this.rx = 0; this.ry = 0;
    this._bind();
    this._animate();
  }
  _bind() {
    document.addEventListener('mousemove', e => { this.mx = e.clientX; this.my = e.clientY; this.dot.style.left = this.mx+'px'; this.dot.style.top = this.my+'px'; });
    document.querySelectorAll('a, button, .product-tile, .cat-item, .tcard').forEach(el => {
      el.addEventListener('mouseenter', () => { this.dot.classList.add('hover'); this.ring.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { this.dot.classList.remove('hover'); this.ring.classList.remove('hover'); });
    });
  }
  _animate() {
    this.rx += (this.mx - this.rx) * 0.11;
    this.ry += (this.my - this.ry) * 0.11;
    this.ring.style.left = this.rx+'px'; this.ring.style.top = this.ry+'px';
    requestAnimationFrame(() => this._animate());
  }
}

/* ── NAVBAR CONTROLLER ── */
class NavbarController {
  constructor() {
    this.nav = document.getElementById('navbar');
    this.hamburger = document.getElementById('hamburger');
    this.mobileMenu = document.getElementById('mobileMenu');
    if (!this.nav) return;
    this._bindScroll();
    this._bindMobile();
    this._setActive();
  }
  _bindScroll() {
    window.addEventListener('scroll', () => {
      this.nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }
  _bindMobile() {
    if (!this.hamburger) return;
    this.hamburger.addEventListener('click', () => {
      this.hamburger.classList.toggle('open');
      this.mobileMenu.classList.toggle('open');
    });
  }
  _setActive() {
    const path = window.location.pathname.split('/').pop();
    document.querySelectorAll('.navbar__links a, .navbar__mobile a').forEach(a => {
      if (a.getAttribute('href') === path) a.classList.add('active');
    });
  }
}

/* ── SCROLL REVEAL CONTROLLER ── */
class RevealController {
  constructor() {
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); this.observer.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => this.observer.observe(el));
  }
}

/* ── FORM CONTROLLER ── */
class FormController {
  constructor() {
    const form = document.getElementById('cotizacionForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      this._handleSubmit(form);
    });
  }
  _handleSubmit(form) {
    const data = Object.fromEntries(new FormData(form));
    const msg = `Hola! Me interesa cotizar:\n\n*Nombre:* ${data.nombre}\n*Teléfono:* ${data.telefono}\n*Producto:* ${data.producto}\n*Mensaje:* ${data.mensaje}`;
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/573172312301?text=${encoded}`, '_blank');
  }
}

/* ── MARQUEE PAUSE ON HOVER ── */
class MarqueeController {
  constructor() {
    document.querySelectorAll('.marquee-track').forEach(track => {
      track.closest('.marquee-band')?.addEventListener('mouseenter', () => track.style.animationPlayState = 'paused');
      track.closest('.marquee-band')?.addEventListener('mouseleave', () => track.style.animationPlayState = 'running');
    });
  }
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  new CursorController();
  new NavbarController();
  new RevealController();
  new FormController();
  new MarqueeController();
});
