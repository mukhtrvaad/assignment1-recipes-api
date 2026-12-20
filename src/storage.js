const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'expenses.json');

async function writeAll(records) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(records, null, 2));
}

async function readAll() {
  try {
    const text = await fs.readFile(FILE, 'utf-8');
    return JSON.parse(text);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await writeAll([]);
      return [];
    }
    throw error;
  }
}

module.exports = { readAll, writeAll };