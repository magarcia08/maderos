# RAS Maderos Muebles — Sitio Web
## Arquitectura MVC · Girón, Santander, Colombia

---

## 📁 Estructura del Proyecto

```
maderos/
│
├── models/                          ← MODELO (datos y lógica de negocio)
│   └── ProductModel.js              ← Catálogo completo de productos y categorías
│
├── views/                           ← VISTA (HTML, templates y parciales)
│   ├── pages/                       ← Páginas HTML completas
│   │   ├── index.html               ← Página principal
│   │   ├── alcoba.html              ← Categoría: Camas & Camarotes
│   │   ├── sala.html                ← Categoría: Sofás & Poltronas
│   │   ├── comedor.html             ← Categoría: Comedores & Mesas
│   │   ├── closet.html              ← Categoría: Closets & Tocadores
│   │   └── accesorios.html          ← Categoría: Sillas & Accesorios
│   └── partials/                    ← Componentes reutilizables
│       ├── NavView.js               ← Template del navbar
│       └── FooterView.js            ← Template del footer
│
├── controllers/                     ← CONTROLADOR (lógica de interacción)
│   └── AppController.js             ← Cursor, navbar, formulario, reveals
│
└── assets/                          ← Recursos estáticos
    ├── css/
    │   ├── variables.css            ← Design tokens y paleta de colores
    │   ├── base.css                 ← Reset, animaciones y utilidades globales
    │   ├── layout.css               ← Navbar y Footer
    │   └── pages.css                ← Estilos por sección y páginas de categoría
    ├── js/                          ← (para scripts adicionales)
    └── images/                      ← (para fotos de productos)
```

---

## 🎨 Sistema de Contraste de Color

El sitio usa **7 zonas de color alternas** para crear contraste visual y ritmo:

| Zona | Sección | Fondo | Texto |
|---|---|---|---|
| 1 | Hero | `#0d0703` Oscuro profundo | Crema + Dorado |
| 2 | Nosotros | `#fdf8f0` Claro cálido | Café oscuro |
| 3 | Productos | `#1a0e08` Oscuro marrón | Crema + Dorado |
| 4 | Garantías | `#ede0d0` Beige cálido | Café oscuro |
| 5 | Testimonios | `#241508` Oscuro intenso | Crema |
| 6 | CTA Banner | `#f5ece0` Crema clara | Café + Dorado |
| 7 | Contacto | `#1a0e08` Oscuro marrón | Crema + Dorado |
| — | Footer | `#0d0703` Oscuro profundo | Dorado |

---

## 🚀 Cómo usar

### 1. Abrir localmente
Abre `views/pages/index.html` directamente en tu navegador. No requiere servidor.

### 2. Despliegue en hosting
Sube toda la carpeta `maderos/` a tu hosting. El `index.html` debe estar en la raíz.

### 3. Agregar fotos de productos
Reemplaza los placeholders de color en cada card con imágenes reales:
```html
<!-- Reemplaza esto: -->
<div class="tile-ph ph-alcoba"><span>🛏</span></div>

<!-- Por esto: -->
<img src="../../assets/images/cama-tapizada.jpg" alt="Cama Tapizada Imperial" style="width:100%;height:100%;object-fit:cover;"/>
```

### 4. Formulario de WhatsApp
El formulario envía automáticamente a WhatsApp al número `+57 317 231 2301`. Para cambiar el número, busca en AppController.js:
```javascript
window.open(`https://wa.me/573172312301?text=${encoded}`, '_blank');
```

---

## 📞 Datos de Contacto (integrados)

- **Teléfono 1:** +57 317 231 2301
- **Teléfono 2:** +57 321 384 4007
- **Email:** maderosmuebles62@gmail.com
- **Dirección:** Puerto Madero, Girón, Santander, Colombia
- **Horario:** Lunes – Sábado todo el día / Domingos cerrado

---

## 🛋️ Páginas de Categoría

| Página | Categoría | Productos |
|---|---|---|
| `alcoba.html` | Camas & Camarotes | 6 productos |
| `sala.html` | Sofás & Poltronas | 6 productos |
| `comedor.html` | Comedores & Mesas | 6 productos |
| `closet.html` | Closets & Tocadores | 6 productos |
| `accesorios.html` | Sillas & Accesorios | 6 productos |

**Total:** 30 productos listados + página principal

---

## 🖋 Tipografía

- **Display:** Cormorant Garamond (Google Fonts) — títulos elegantes
- **UI:** Josefin Sans (Google Fonts) — navegación y cuerpo
- **Serif adicional:** DM Serif Display — subtítulos con carácter

---

*RAS Maderos Muebles — Girón, Santander, Colombia*
*Sitio diseñado con arquitectura MVC para fácil mantenimiento y escalabilidad.*
