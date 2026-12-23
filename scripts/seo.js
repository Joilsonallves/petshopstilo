// Roda no build da Netlify: preenche canonical, Open Graph, sitemap e robots com o domínio real.
const fs = require("fs");
const url = (process.env.SITE_URL || process.env.URL || "").replace(/\/+$/, "");
if (!url) { console.log("SEO: URL do site não definida; nada alterado."); process.exit(0); }

const tags = `<link rel="canonical" href="${url}/">
<meta property="og:url" content="${url}/">
<meta property="og:image" content="${url}/assets/images/brand/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`;
fs.writeFileSync("index.html", fs.readFileSync("index.html", "utf8").replace("<!--SEO_URL-->", tags));
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}/</loc></url>
</urlset>
`);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`);
console.log("SEO atualizado para " + url);
