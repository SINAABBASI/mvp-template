const http = require('http');
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<!doctype html>
    <html><body style="font-family: sans-serif; max-width: 600px; margin: 40px auto;">
      <h1>It works 🚀</h1>
      <p>Fresh project from the MVP template. Start building in <code>server.js</code>.</p>
    </body></html>`);
});

server.listen(PORT, () => console.log(`listening on ${PORT}`));
