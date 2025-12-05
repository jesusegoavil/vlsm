// index.js
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const { handleRegister, handleLogin } = require("./auth");

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// carpeta pública
app.use(express.static(path.join(__dirname, "public")));

// Rutas de registro (dos alias)
app.post("/registro", handleRegister);   // usado por registro.html (campo 'usuario')
app.post("/register", handleRegister);   // compatibilidad API (campo 'username')

// Ruta login
app.post("/login", handleLogin);

// (Opcional) prueba de salud
app.get("/ping", (req, res) => res.send("pong"));

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
