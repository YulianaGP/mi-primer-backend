// server.js
const http = require("http");
const { getRandomMovie } = require("./movieUtils");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    const movie = getRandomMovie();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(movie));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Ruta no encontrada");
  }
});

server.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
