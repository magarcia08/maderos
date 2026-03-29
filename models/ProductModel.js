/**
 * RAS Maderos Muebles — ProductModel
 * MVC: Modelo de datos de productos
 */

export const ProductModel = {
  categories: [
    {
      id: 'alcoba',
      name: 'Alcoba',
      slug: 'alcoba.html',
      headline: 'Camas &',
      headlineEm: 'Camarotes',
      description: 'Camas tapizadas, rústicas, camarotes y cunas fabricadas con maderas seleccionadas y tapizado premium de alta durabilidad.',
      icon: '🛏',
      colorClass: 'ph-alcoba',
      accentColor: '#b8926a',
      heroGradient: 'linear-gradient(150deg, #0d0703 0%, #2d1a0a 50%, #080401 100%)',
      products: [
        { name: 'Cama Tapizada Imperial', desc: 'Respaldo acolchado en tela premium, estructura en madera sólida. Disponible en: sencilla, doble, queen, king.', tags: ['Tapizado', 'Madera sólida', 'Con garantía'] },
        { name: 'Cama Rústica Artesanal', desc: 'Acabado natural en madera maciza con diseño campestre. Disponible en todos los tamaños.', tags: ['Madera maciza', 'Rústico', 'A medida'] },
        { name: 'Camarote Doble Reforzado', desc: 'Estructura robusta para dos plazas, con escalera integrada y barandas de seguridad.', tags: ['Niños', 'Seguridad', 'Reforzado'] },
        { name: 'Cuna Clásica Convertible', desc: 'Se convierte en cama de niño. Madera tratada libre de tóxicos, con baranda removible.', tags: ['Bebé', 'Convertible', 'Seguro'] },
        { name: 'Cama Box Spring Premium', desc: 'Base y cabecero integrados con tapizado en tela o cuero sintético. Aspecto de lujo accesible.', tags: ['Box Spring', 'Tapizado', 'Moderno'] },
        { name: 'Camarote Triple Funcional', desc: 'Tres plazas con escritorio integrado y cajones de almacenamiento. Ideal para espacios pequeños.', tags: ['Triple', 'Funcional', 'Ahorro de espacio'] }
      ],
      specs: [
        { icon: '◈', title: 'Materiales', text: 'Madera sólida, MDF laminado de alta densidad, telas premium y cuero sintético de primera calidad.' },
        { icon: '◇', title: 'Medidas', text: 'Fabricamos en medidas estándar: sencilla (90×190), doble (140×190), queen (160×200), king (200×200) y a medida.' },
        { icon: '○', title: 'Garantía', text: 'Todos los productos de alcoba tienen garantía de fábrica. Respaldamos la estructura y el tapizado por escrito.' }
      ]
    },
    {
      id: 'sala',
      name: 'Sala',
      slug: 'sala.html',
      headline: 'Sofás &',
      headlineEm: 'Poltronas',
      description: 'Juegos de sala, modulares, en L, puffs y sillones con estructura en madera y tapizado en telas de alta resistencia.',
      icon: '🛋',
      colorClass: 'ph-sala',
      accentColor: '#d4aa82',
      heroGradient: 'linear-gradient(150deg, #241508 0%, #3d2510 50%, #160c04 100%)',
      products: [
        { name: 'Juego de Sala Clásico 3+2+1', desc: 'Sofá de 3 puestos, de 2 puestos y sillón individual. Estructura en madera y espuma de alta densidad.', tags: ['3 piezas', 'Madera', 'Tela o cuero'] },
        { name: 'Modular en L Contemporáneo', desc: 'Configurable según tu espacio. Respaldos reclinables, posabrazos anchos y tapizado premium.', tags: ['Modular', 'En L', 'Reclinable'] },
        { name: 'Poltrona Lounge', desc: 'Sillón individual de descanso con tapizado grueso y patas en madera tornillo.', tags: ['Individual', 'Confort', 'Diseño'] },
        { name: 'Puff Cilíndrico', desc: 'Puff de descanso en tela o cuero sintético. Relleno en fibra de poliéster de alta resiliencia.', tags: ['Puff', 'Flexible', 'Varios colores'] },
        { name: 'Sofá Cama Multifuncional', desc: 'Sofá que se convierte en cama sencilla. Ideal para apartamentos y espacios reducidos.', tags: ['2 en 1', 'Funcional', 'Compacto'] },
        { name: 'Juego en L + Mesa de Centro', desc: 'Set completo: sofá modular en L más mesa de centro a juego en madera o vidrio templado.', tags: ['Set completo', 'A juego', 'Mesa incluida'] }
      ],
      specs: [
        { icon: '◈', title: 'Tapizados', text: 'Tela microfibra, cuero sintético, terciopelo y telas importadas. Más de 30 referencias de color disponibles.' },
        { icon: '◇', title: 'Estructura', text: 'Madera seca, tornillos metálicos reforzados y espuma de alta densidad (HR-40) que mantiene su forma por años.' },
        { icon: '○', title: 'Personalización', text: 'Seleccionas el color, el tapizado, las medidas y la configuración. Fabricamos exactamente lo que necesitas.' }
      ]
    },
    {
      id: 'comedor',
      name: 'Comedor',
      slug: 'comedor.html',
      headline: 'Comedores &',
      headlineEm: 'Mesas',
      description: 'Juegos de comedor completos, mesas de centro y auxiliares. Madera maciza y vidrio templado con acabados artesanales.',
      icon: '🍽',
      colorClass: 'ph-comedor',
      accentColor: '#b8926a',
      heroGradient: 'linear-gradient(150deg, #1a0e08 0%, #2d1a0a 55%, #0d0703 100%)',
      products: [
        { name: 'Comedor Rústico 6 Puestos', desc: 'Mesa en madera maciza con 6 sillas tapizadas. Acabado natural o laqueado. Opción con bancas.', tags: ['6 puestos', 'Madera maciza', 'Rústico'] },
        { name: 'Comedor Moderno 4 Puestos', desc: 'Mesa en aglomerado laminado o vidrio templado con patas metálicas y sillas tapizadas modernas.', tags: ['4 puestos', 'Contemporáneo', 'Vidrio'] },
        { name: 'Comedor Extensible 6-10 Puestos', desc: 'Mesa extensible que va de 6 a 10 puestos. Perfecta para familias que reciben visitas.', tags: ['Extensible', 'Flexible', 'Familiar'] },
        { name: 'Mesa de Centro Artesanal', desc: 'Mesa de centro en madera maciza con diseño rústico o moderno. Tablero liso o con incrustaciones.', tags: ['Mesa centro', 'Sala', 'Artesanal'] },
        { name: 'Mesa Auxiliar Nido x2', desc: 'Par de mesas auxiliares de diferente tamaño que se guardan una debajo de la otra. Madera + vidrio.', tags: ['Nido', 'Auxiliar', 'Ahorra espacio'] },
        { name: 'Bar / Mueble de Vinos', desc: 'Mueble bar con portabotellas, zona de copas y cajones. Madera con acabado oscuro o nogal.', tags: ['Bar', 'Entretenimiento', 'Madera oscura'] }
      ],
      specs: [
        { icon: '◈', title: 'Madera y Vidrio', text: 'Trabajamos madera maciza (pino, cedro), MDF laminado y vidrio templado de 8mm. Cada material según diseño y presupuesto.' },
        { icon: '◇', title: 'Capacidad', text: 'Fabricamos comedores desde 4 hasta 12 puestos. También hacemos mesas a medida para comedores industriales y eventos.' },
        { icon: '○', title: 'Entrega', text: 'Incluye instalación y armado en tu hogar dentro de Girón y norte de Bucaramanga sin costo adicional.' }
      ]
    },
    {
      id: 'closet',
      name: 'Closet',
      slug: 'closet.html',
      headline: 'Closets &',
      headlineEm: 'Tocadores',
      description: 'Closets a medida, tocadores, cómodas y mesitas de noche. Diseñamos el almacenamiento perfecto para cada espacio.',
      icon: '🪞',
      colorClass: 'ph-closet',
      accentColor: '#d4aa82',
      heroGradient: 'linear-gradient(150deg, #2a1708 0%, #3a2208 55%, #0d0703 100%)',
      products: [
        { name: 'Closet Corredizo a Medida', desc: 'Puertas corredizas en espejo, madera o laminado. Interior con cajones, zapatera y división para ropa larga.', tags: ['Corredizo', 'A medida', 'Espejo'] },
        { name: 'Closet Batiente Clásico', desc: 'Puertas abatibles con marco moldurado. Interior configurable: cajones, barras, estantes y zapatera.', tags: ['Batiente', 'Clásico', 'Configurable'] },
        { name: 'Tocador con Espejo Iluminado', desc: 'Mesa de tocador con espejo de cuerpo entero o tríptico. Cajones y compartimientos para accesorios.', tags: ['Tocador', 'Espejo', 'Iluminado'] },
        { name: 'Cómoda 5 Cajones', desc: 'Cómoda de madera con 5 cajones de deslizamiento suave. Disponible en varios colores y acabados.', tags: ['5 cajones', 'Suave', 'Resistente'] },
        { name: 'Mesita de Noche Flotante', desc: 'Diseño suspendido anclado a la pared. Con cajón y estante. Efecto flotante y limpieza fácil del suelo.', tags: ['Flotante', 'Moderno', 'Ahorra espacio'] },
        { name: 'Walk-in Closet Diseño', desc: 'Closet vestier completo con zona de exhibición, zapatera panorámica y tocador integrado. Proyecto a medida.', tags: ['Walk-in', 'Premium', 'Proyecto completo'] }
      ],
      specs: [
        { icon: '◈', title: 'Materiales Interiores', text: 'MDF laminado en múltiples acabados: madera, blanco, gris lino, madera oscura, laqueado. Herrajes importados de calidad.' },
        { icon: '◇', title: 'Proceso de Medición', text: 'Visitamos tu hogar sin costo, tomamos medidas y diseñamos el plano. Entregamos render antes de fabricar.' },
        { icon: '○', title: 'Instalación', text: 'Armado e instalación incluidos en Girón y norte de Bucaramanga. Tiempo de fabricación: 15-20 días hábiles.' }
      ]
    },
    {
      id: 'accesorios',
      name: 'Accesorios',
      slug: 'accesorios.html',
      headline: 'Sillas &',
      headlineEm: 'Accesorios',
      description: 'Sillas tapizadas, sillas de vidrio, espejos decorativos y complementos para completar la decoración de tu hogar.',
      icon: '🪑',
      colorClass: 'ph-accesorios',
      accentColor: '#b8926a',
      heroGradient: 'linear-gradient(150deg, #160c04 0%, #241508 55%, #0a0502 100%)',
      products: [
        { name: 'Silla Tapizada Clásica', desc: 'Estructura en madera, asiento y respaldo tapizado en tela o cuero. Ideal para comedor o escritorio.', tags: ['Tapizado', 'Cómoda', 'Varios colores'] },
        { name: 'Silla de Vidrio Templado', desc: 'Asiento en vidrio templado de 10mm con estructura cromada o dorada. Elegante y fácil de limpiar.', tags: ['Vidrio', 'Moderna', 'Elegante'] },
        { name: 'Espejo Marco Madera Artesanal', desc: 'Espejo de cuerpo entero o de pared con marco en madera maciza tallada a mano. Acabados naturales.', tags: ['Espejo', 'Madera', 'Artesanal'] },
        { name: 'Banco Tapizado', desc: 'Banco de pie de cama o entrada con tapizado premium y patas torneadas en madera. Varios tamaños.', tags: ['Banco', 'Decorativo', 'Funcional'] },
        { name: 'Perchero de Pared', desc: 'Perchero artesanal en madera con ganchos metálicos. Diseño decorativo y funcional para entrada o dormitorio.', tags: ['Perchero', 'Decoración', 'Entrada'] },
        { name: 'Librero / Estantería Flotante', desc: 'Sistema de estantes flotantes en madera maciza. Se instalan anchos a la pared con soportes ocultos.', tags: ['Flotante', 'Librero', 'Moderno'] }
      ],
      specs: [
        { icon: '◈', title: 'Acabados', text: 'Madera natural, lacada, pintada o con efecto envejecido. Vidrio transparente, ahumado o esmerilado según el producto.' },
        { icon: '◇', title: 'Complementos', text: 'Todos los accesorios pueden coordinarse en color y estilo con los demás muebles de tu pedido para lograr una sala armónica.' },
        { icon: '○', title: 'Personalización', text: 'Fabricamos con medidas, colores y materiales a tu elección. Pequeñas series y piezas únicas disponibles bajo pedido.' }
      ]
    }
  ],

  getBySlug(slug) {
    return this.categories.find(c => c.slug === slug) || null;
  },
  getAll() {
    return this.categories;
  }
};
