const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public');

const routeExists = (route, slug) => fs.existsSync(path.join(publicDir, route, slug, 'index.html'));

const handleDetailRoute = (route) => (req, res, next) => {
  const { slug } = req.params;
  if (!slug) return next();

  if (routeExists(route, slug)) return next();

  return res.status(404).sendFile(path.join(publicDir, '404.html'));
};

module.exports = function setupProxy(app) {
  app.get('/projects/:slug', handleDetailRoute('projects'));
  app.get('/projects/:slug/', handleDetailRoute('projects'));
  app.get('/blogs/:slug', handleDetailRoute('blogs'));
  app.get('/blogs/:slug/', handleDetailRoute('blogs'));
  app.get('/blog', (req, res) => res.redirect(301, '/blogs'));
  app.get('/blog/', (req, res) => res.redirect(301, '/blogs'));
  app.get('/blog/:slug', (req, res) =>
    res.redirect(301, req.originalUrl.replace('/blog/', '/blogs/'))
  );
  app.get('/blog/:slug/', (req, res) =>
    res.redirect(301, req.originalUrl.replace('/blog/', '/blogs/'))
  );
};
