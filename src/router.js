const handlers = require('./handlers');
const { sendError } = require('./utils');

function methodNotAllowed(res, allowed) {
  sendError(res, 405, 'Method not allowed', undefined, { Allow: allowed });
}

function route(req, res, url) {
  const method = req.method;
  const parts = url.pathname.split('/').filter((part) => part !== '');

  if (parts.length === 0) {
    if (method === 'GET') return handlers.getInfo(req, res);
    return methodNotAllowed(res, 'GET');
  }

  const isRecipesPath = parts[0] === 'api' && parts[1] === 'recipes';

  if (isRecipesPath && parts.length === 2) {
    if (method === 'GET') return handlers.listRecipes(req, res, null, url.searchParams);
    if (method === 'POST') return handlers.createRecipe(req, res);
    return methodNotAllowed(res, 'GET, POST');
  }

  if (isRecipesPath && parts.length === 3) {
    const id = parts[2];
    if (method === 'GET') return handlers.getRecipe(req, res, id);
    if (method === 'PUT') return handlers.replaceRecipe(req, res, id);
    if (method === 'PATCH') return handlers.updateRecipe(req, res, id);
    if (method === 'DELETE') return handlers.deleteRecipe(req, res, id);
    return methodNotAllowed(res, 'GET, PUT, PATCH, DELETE');
  }

  sendError(res, 404, 'Route not found');
}

module.exports = { route };