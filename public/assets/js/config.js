/* Configuración del prototipo (Fase 0). El contenido del negocio vive aquí y en assets/data/productos.json.
   Fuente: docs/03_Modelo_de_Negocio_Manjar.md */
window.APP_CONFIG = {
  // 'mock' = datos locales (Fase 0) | 'real' = API PHP (Fase 1 en adelante)
  apiMode: 'mock',
  apiBase: 'api/v1',
  negocio: {
    nombre: 'Manj-AR',
    eslogan: 'Comida con pasión, comida con corazón',
    lugar: 'Pasillo emprendedor de la DCEA GTO (Universidad de Guanajuato)',
    // Número de Naty (provisional hasta definir el del negocio).
    // Formato wa.me: lada de país + 10 dígitos, solo dígitos (México: 52 + 10 dígitos, sin el 1).
    whatsapp: '524731716071',
    // [DEFINIR] URL del perfil de Instagram cuando se abra; vacío = se muestra "muy pronto".
    instagram: ''
  },
  lealtad: {
    sellosParaRecompensa: 8,   // al juntar 8 sellos se gana la recompensa
    sellosDeBienvenida: 1,     // 1 sello por registrarse
    compraMinima: 50,          // 1 sello por cada compra de $50 o más
    recompensa: 'cualquier producto del menú o 50 % de descuento en tu siguiente compra'
  },
  moneda: 'MXN'
};
