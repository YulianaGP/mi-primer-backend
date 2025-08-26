// PASO 1: Importar el Router de Express
import { Router } from "express";
import { getAllMovies } from "../controllers/getAllMovies.controller.js";

// PASO 2: Crear una instancia del Router
export const api = Router();

// PASO 3: Crear los endpoints y asociar los controladores
api.get("/movies", getAllMovies);