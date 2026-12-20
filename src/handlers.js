const crypto = require('crypto');
const storage = require('./storage');
const { sendJson, sendError, parseBody } = require('./utils');
const { validate } = require('./validate');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'ВАШЕ ПОЛНОЕ ИМЯ',
      group: 'ВАША ГРУППА',
      variant: 3,
      resource: 'recipes',
      endpoints: [
        'GET /',
        'GET /api/recipes?difficulty=<value>',
        'GET /api/recipes/:id',
        'POST /api/recipes',
        'PUT /api/recipes/:id',
        'PATCH /api/recipes/:id',
        'DELETE /api/recipes/:id',
      ],
    },
  });
}

async function listRecipes(req, res, id, query) {
  let records = await storage.readAll();

  const difficulty = query.get('difficulty');
  if (difficulty !== null) {
    records = records.filter(
      (recipe) => recipe.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }

  sendJson(res, 200, { count: records.length, data: records });
}

async function getRecipe(req, res, id) {
  const records = await storage.readAll();
  const recipe = records.find((r) => r.id === id);

  if (!recipe) {
    return sendError(res, 404, 'Recipe not found');
  }
  sendJson(res, 200, { data: recipe });
}

async function createRecipe(req, res) {
  const body = await parseBody(req);
  if (!body) {
    return sendError(res, 400, 'Invalid JSON');
  }

  const { errors, data } = validate(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const recipe = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const records = await storage.readAll();
  records.push(recipe);
  await storage.writeAll(records);

  sendJson(res, 201, { data: recipe }, { Location: `/api/recipes/${recipe.id}` });
}

async function replaceRecipe(req, res, id) {
  const records = await storage.readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Recipe not found');
  }

  const body = await parseBody(req);
  if (!body) {
    return sendError(res, 400, 'Invalid JSON');
  }

  const { errors, data } = validate(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const old = records[index];
  records[index] = {
    id: old.id,
    ...data,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await storage.writeAll(records);

  sendJson(res, 200, { data: records[index] });
}

async function updateRecipe(req, res, id) {
  const records = await storage.readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Recipe not found');
  }

  const body = await parseBody(req);
  if (!body) {
    return sendError(res, 400, 'Invalid JSON');
  }

  const { errors, data } = validate(body, true);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  records[index] = {
    ...records[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await storage.writeAll(records);

  sendJson(res, 200, { data: records[index] });
}

async function deleteRecipe(req, res, id) {
  const records = await storage.readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Recipe not found');
  }

  records.splice(index, 1);
  await storage.writeAll(records);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listRecipes,
  getRecipe,
  createRecipe,
  replaceRecipe,
  updateRecipe,
  deleteRecipe,
};