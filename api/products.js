const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  const data = fs.readFileSync(path.join(process.cwd(), 'database.json'));
  res.setHeader('Content-Type', 'application/json');
  res.end(data);
};
