/*
Un controlador siempre va a ser una función que recibe dos parámetros:
- req => Request (solicita el cliente)
- res => Response (responde el servidor)
*/


import fs from "fs";

export function getAllMovies(req, res) {
   try {
      const data = fs.readFileSync("./data/movies.json", "utf8");
      const peliculas = JSON.parse(data); // Parser el JSON a un objeto
      res.json(peliculas);
   } catch (error) {
      res.status(500).json({ error: "No se pudo leer el archivo de películas" });
   }
}