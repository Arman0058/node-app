const http = require("http");

http.createServer((req, res) => {
  res.end("Hello from GitHub + AWS");
}).listen(3000);
