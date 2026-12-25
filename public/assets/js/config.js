/* Configuración del prototipo (Fase 0). Todo el contenido provisional vive aquí:
   al definirse giro, nombre y colores solo se edita este archivo y manifest.json. */
window.APP_CONFIG = {
  // 'mock' = datos locales (Fase 0) | 'real' = API PHP (Fase 1 en adelante)
  apiMode: 'mock',
  apiBase: 'api/v1',
  negocio: {
    nombre: 'Manj-AR',
    eslogan: 'Comida con pasión, comida con corazón',
    // Número de Naty (provisional hasta definir el del negocio).
    // Formato wa.me: lada de país + 10 dígitos, solo dígitos (México: 52 + 10 dígitos, sin el 1).
    whatsapp: '524731716071'
  },
  lealtad: {
    sellosParaRecompensa: 8,
    recompensa: 'Un postre de cortesía'
  },
  moneda: 'MXN'
};
