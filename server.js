const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  if (req.url === '/api/products') {
    const data = fs.readFileSync('database.json');
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(data);
  } else {
    fs.readFile('index.html', (err, data) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('Server chal raha hai port ' + PORT);
});