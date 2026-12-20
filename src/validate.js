function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validate(body, partial) {
  const errors = [];
  const data = {};

  if (body.description !== undefined) {
    if (typeof body.description === 'string' && body.description.trim() !== '') {
      data.description = body.description;
    } else {
      errors.push('description must be a non-empty string');
    }
  } else if (!partial) {
    errors.push('description is required');
  }

  if (body.amount !== undefined) {
    if (typeof body.amount === 'number' && Number.isFinite(body.amount) && body.amount > 0) {
      data.amount = body.amount;
    } else {
      errors.push('amount must be a number greater than 0');
    }
  } else if (!partial) {
    errors.push('amount is required');
  }

  if (body.category !== undefined) {
    if (typeof body.category === 'string' && body.category.trim() !== '') {
      data.category = body.category;
    } else {
      errors.push('category must be a non-empty string');
    }
  } else if (!partial) {
    errors.push('category is required');
  }

  if (body.date !== undefined) {
    if (isValidDate(body.date)) {
      data.date = body.date;
    } else {
      errors.push('date must be a valid date in format YYYY-MM-DD');
    }
  } else if (!partial) {
    errors.push('date is required');
  }

  return { errors, data };
}

module.exports = { validate };