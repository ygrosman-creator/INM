// Busca el último informe "Dinámica del mercado de venta de departamentos" del Instituto de Estadística
// y Censos de la Ciudad (IDECBA) y, si se pide, devuelve su PDF (el sitio no permite bajarlo desde el navegador).
// GET /api/idecba            -> { titulo, fecha, pagina, pdf }
// GET /api/idecba?pdf=<url>  -> el PDF (solo de estadisticaciudad.gob.ar/eyc/wp-content/uploads/)
const BASE = 'https://www.estadisticaciudad.gob.ar/eyc/';
const PDF_OK = /^https:\/\/www\.estadisticaciudad\.gob\.ar\/eyc\/wp-content\/uploads\/[\w\/.-]+\.pdf$/i;

module.exports = async (req, res) => {
  try {
    const pdf = req.query && req.query.pdf;
    if (pdf) {
      if (!PDF_OK.test(pdf)) return res.status(400).json({ error: 'dirección no permitida' });
      const r = await fetch(pdf);
      if (!r.ok) return res.status(502).json({ error: 'el IDECBA respondió ' + r.status });
      const b = Buffer.from(await r.arrayBuffer());
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Cache-Control', 's-maxage=86400');
      return res.status(200).send(b);
    }
    const q = encodeURIComponent('mercado de venta de departamentos');
    const r = await fetch(`${BASE}wp-json/wp/v2/publicacion?search=${q}&orderby=date&order=desc&per_page=6&_fields=date,title,link`);
    if (!r.ok) return res.status(502).json({ error: 'el IDECBA respondió ' + r.status });
    const lista = (await r.json()).filter(p => /din[aá]mica del mercado de venta de departamentos/i.test(p.title && p.title.rendered || ''));
    for (const p of lista) {
      const h = await fetch(p.link);
      if (!h.ok) continue;
      const m = (await h.text()).match(/href="(https:\/\/www\.estadisticaciudad\.gob\.ar\/eyc\/wp-content\/uploads\/[^"]+\.pdf)"/i);
      if (m && PDF_OK.test(m[1])) {
        res.setHeader('Cache-Control', 's-maxage=3600');
        return res.status(200).json({ titulo: p.title.rendered.replace(/<[^>]+>/g, ''), fecha: p.date, pagina: p.link, pdf: m[1] });
      }
    }
    res.status(404).json({ error: 'no se encontró el informe' });
  } catch (e) {
    res.status(500).json({ error: String(e && e.message || e) });
  }
};
