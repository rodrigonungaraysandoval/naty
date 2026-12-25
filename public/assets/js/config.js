/* Configuración del prototipo (Fase 0). Todo el contenido provisional vive aquí:
   al definirse giro, nombre y colores solo se edita este archivo y manifest.json. */
window.APP_CONFIG = {
  // 'mock' = datos locales (Fase 0) | 'real' = API PHP (Fase 1 en adelante)
  apiMode: 'mock',
  apiBase: 'api/v1',
  negocio: {
    nombre: 'Mi Negocio',
    eslogan: 'Hecho con cariño, pensado para ti',
    // [DEFINIR] número real con lada de país, solo dígitos (ej. 521XXXXXXXXXX)
    whatsapp: '5210000000000'
  },
  lealtad: {
    sellosParaRecompensa: 8,
    recompensa: 'Un producto de cortesía'
  },
  moneda: 'MXN'
};
