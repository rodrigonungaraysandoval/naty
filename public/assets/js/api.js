/* Capa de acceso a datos. Modo 'mock' (JSON local) o 'real' (API PHP).
   Cambiar de modo = cambiar APP_CONFIG.apiMode; las pantallas no se tocan. */
(function () {
  const cfg = window.APP_CONFIG;

  async function getJSON(url) {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }

  const mock = {
    // ruta relativa: funciona también en subcarpeta (GitHub Pages)
    catalogo: () => getJSON('assets/data/productos.json')
  };

  const real = {
    // Formato estándar de la API: { ok, data, error, meta }
    catalogo: async () => {
      const [c, p] = await Promise.all([
        getJSON(cfg.apiBase + '/categorias'),
        getJSON(cfg.apiBase + '/productos')
      ]);
      return { categorias: c.data, productos: p.data };
    }
  };

  window.Api = cfg.apiMode === 'real' ? real : mock;
})();
