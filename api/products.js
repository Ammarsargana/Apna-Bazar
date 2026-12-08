const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  try {
    const p = path.join(__dirname, 'database.json');
    const data = fs.readFileSync(p);
    res.setHeader('Content-Type', 'application/json');
    return res.end(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

