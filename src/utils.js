function sendJson(res, status, data, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...headers,
  });
  res.end(JSON.stringify(data));
}

function sendError(res, status, message, details, headers = {}) {
  const error = { status, message };
  if (details) {
    error.details = details;
  }
  sendJson(res, status, { error }, headers);
}

async function parseBody(req) {
  req.setEncoding('utf-8');
  let body = '';
  for await (const chunk of req) {
    body += chunk;
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }

  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return null;
  }
  return data;
}

module.exports = { sendJson, sendError, parseBody };