const { getMovieByTitle } = require("./movieUtils");

// 1. Obtener el nombre de la película desde consola
const inputMovie = process.argv[2] ?? null;

console.log("Bienvenido a Movie Match");
console.log("========================");
console.log("Película a buscar:", inputMovie);

if (!inputMovie) {
  console.log("⚠️ Faltó el nombre de la película. Ejemplo: node movie.js 'The Godfather'");
  process.exit(1);
}

// 2. Usar la función reutilizable
const movie = getMovieByTitle(inputMovie);

// 3. Mostrar resultado
if (movie) {
  console.log("✅ Película encontrada:");
  console.log({
    title: movie.title,
    year: movie.year,
    genre: movie.genre,
    director: movie.director,
    plot: movie.plot
  });
} else {
  console.log("❌ Película no encontrada.");
}
