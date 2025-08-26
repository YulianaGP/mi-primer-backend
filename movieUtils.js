const fs = require("fs");
const path = require("path");

/**
 * Busca una película por su título en movies.json
 * @param {string} title - Título de la película a buscar
 * @returns {object|null} - Objeto de la película encontrada o null
*/
function getMovieByTitle(title) {
  // Ruta robusta: siempre busca el archivo en la carpeta /data
  const dataPath = path.join(__dirname, "data", "movies.json");
  const dataMovies = fs.readFileSync(dataPath, "utf-8");
  const movies = JSON.parse(dataMovies);
  return movies.find(m => m.title === title) || null;
}

function getMoviesFromJSON() {
  const data = fs.readFileSync("./data/movies.json", "utf-8");
  return JSON.parse(data);
}

function getRandomMovie() {
  const movies = getMoviesFromJSON();
  const randomIndex = Math.floor(Math.random() * movies.length);
  return movies[randomIndex];
}

module.exports = { getMovieByTitle };
module.exports = { getRandomMovie };
