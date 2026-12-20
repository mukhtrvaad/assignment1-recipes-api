const crypto = require('crypto');
const storage = require('./storage');
const { sendJson, sendError, parseBody } = require('./utils');
const { validate } = require('./validate');

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      fullName: 'Mukhtarova Dana',
      group: 'SE-2530',
      variant: 9,
      resource: 'expenses',
      endpoints: [
        'GET /',
        'GET /api/expenses?category=<value>',
        'GET /api/expenses/:id',
        'POST /api/expenses',
        'PUT /api/expenses/:id',
        'PATCH /api/expenses/:id',
        'DELETE /api/expenses/:id',
      ],
    },
  });
}

async function listExpenses(req, res, id, query) {
  let records = await storage.readAll();

  const category = query.get('category');
  if (category !== null) {
    records = records.filter(
      (expense) => expense.category.toLowerCase() === category.toLowerCase()
    );
  }

  sendJson(res, 200, { count: records.length, data: records });
}

async function getExpense(req, res, id) {
  const records = await storage.readAll();
  const expense = records.find((r) => r.id === id);

  if (!expense) {
    return sendError(res, 404, 'Expense not found');
  }
  sendJson(res, 200, { data: expense });
}

async function createExpense(req, res) {
  const body = await parseBody(req);
  if (!body) {
    return sendError(res, 400, 'Invalid JSON');
  }

  const { errors, data } = validate(body, false);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const expense = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const records = await storage.readAll();
  records.push(expense);
  await storage.writeAll(records);

  sendJson(res, 201, { data: expense }, { Location: `/api/expenses/${expense.id}` });
}

async function replaceExpense(req, res, id) {
  const records = await storage.readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Expense not found');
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

async function updateExpense(req, res, id) {
  const records = await storage.readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Expense not found');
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

async function deleteExpense(req, res, id) {
  const records = await storage.readAll();
  const index = records.findIndex((r) => r.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Expense not found');
  }

  records.splice(index, 1);
  await storage.writeAll(records);

  res.writeHead(204);
  res.end();
}

module.exports = {
  getInfo,
  listExpenses,
  getExpense,
  createExpense,
  replaceExpense,
  updateExpense,
  deleteExpense,
};