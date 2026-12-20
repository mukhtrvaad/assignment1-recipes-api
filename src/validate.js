function validate(body, partial) {
  const errors = [];
  const data = {};

  if (body.name !== undefined) {
    if (typeof body.name === 'string' && body.name.trim() !== '') {
      data.name = body.name;
    } else {
      errors.push('name must be a non-empty string');
    }
  } else if (!partial) {
    errors.push('name is required');
  }

  if (body.cuisine !== undefined) {
    if (typeof body.cuisine === 'string' && body.cuisine.trim() !== '') {
      data.cuisine = body.cuisine;
    } else {
      errors.push('cuisine must be a non-empty string');
    }
  } else if (!partial) {
    errors.push('cuisine is required');
  }

  if (body.difficulty !== undefined) {
    if (['easy', 'medium', 'hard'].includes(body.difficulty)) {
      data.difficulty = body.difficulty;
    } else {
      errors.push('difficulty must be one of: easy, medium, hard');
    }
  } else if (!partial) {
    errors.push('difficulty is required');
  }

  if (body.cookingTime !== undefined) {
    if (Number.isInteger(body.cookingTime) && body.cookingTime > 0) {
      data.cookingTime = body.cookingTime;
    } else {
      errors.push('cookingTime must be an integer greater than 0');
    }
  } else if (!partial) {
    errors.push('cookingTime is required');
  }

  return { errors, data };
}

module.exports = { validate };