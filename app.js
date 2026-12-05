import express from "express";
import dotenv from "dotenv";
import misRutas from "./routes/metodos.js";

// Cargar variables de entorno
dotenv.config();

// crea la aplicacion
const app = express();

// Configurar EJS
app.set("view engine", "ejs");

// Obtener el puerto del archivo .env
const PUERTO = process.env.PUERTO || 3000;

// Montar las rutas
app.use("/api/metodos", misRutas);

// iniciar el puerto
app.listen(PUERTO, () => {
    console.log("El puerto fue inicializado " + PUERTO);
});
