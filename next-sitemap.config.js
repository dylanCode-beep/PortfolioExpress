/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://portfoliomoukokonlom.onrender.com', // Remplace par ton URL
  generateRobotsTxt: true, // Génère automatiquement robots.txt
  sitemapSize: 5000,        // Nombre maximum d'URLs par sitemap
  changefreq: 'weekly',     // Fréquence de changement pour les moteurs de recherche
  priority: 0.7,            // Priorité par défaut pour toutes les pages
  exclude: ['/Login', '/Register'], // Pages que tu ne veux pas indexer
  robotsTxtOptions: {
    additionalSitemaps: [
      'https://portfoliomoukokonlom.onrender.com/sitemap.xml', // sitemap principal
    ],
  },
};
