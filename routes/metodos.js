import { Router } from "express";
const routes = Router();

// Datos de ejemplo
const productos = [
    { id: 1, nombre: "Laptop Lenovo", categoria: "Computadoras", precio: 12500, existencia: 10 },
    { id: 2, nombre: "Mouse Logitech", categoria: "Accesorios", precio: 350, existencia: 25 },
    { id: 3, nombre: "Teclado Gamer", categoria: "Accesorios", precio: 850, existencia: 15 },
    { id: 4, nombre: "Monitor Samsung 24", categoria: "Monitores", precio: 3200, existencia: 8 },
    { id: 5, nombre: "Disco SSD 1TB", categoria: "Almacenamiento", precio: 1450, existencia: 12 }
];

// Pagina de inicio -> renderiza la vista index.ejs
routes.get("/", (req, res) => {
    res.render("index");
});

// Devuelve los productos en formato JSON
routes.get("/productos", (req, res) => {
    res.json(productos);
});

// Renderiza la vista productos.ejs con la lista de productos
routes.get("/lista", (req, res) => {
    res.render("productos", { titulo: "Catalogo de productos", productos: productos });
});

export default routes;
