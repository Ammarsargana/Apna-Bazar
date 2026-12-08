const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
  try {
    const tries = [
      path.join(__dirname, 'database.json'),
      path.join(__dirname, '..', 'database.json'),
      path.join(process.cwd(), 'database.json'),
      path.join(process.cwd(), 'api', 'database.json')
    ];
    for (const p of tries) {
      if (fs.existsSync(p)) {
        const data = fs.readFileSync(p);
        res.setHeader('Content-Type', 'application/json');
        return res.end(data);
      }
    }
    res.status(500).json({ error: 'database.json not found', tried: tries });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
