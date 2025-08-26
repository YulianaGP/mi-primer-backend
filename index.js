import express from "express";
import api from "./routes/routesMovies.routes.js";

const app = express();
const port = 3000;

// Vamos a vincular las rutas a nuestro servidor
app.use(api);

// Levantar mi servidor
app.listen(port, () => {
    console.log(`Servidor levantado en http://localhost:${port}`);
});