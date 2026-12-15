const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.send("Hola Mundo desde el back - Grupo 7"));
app.get("/api/hola", (req, res) => res.json({ mensaje: "Hola Mundo", grupo: 7 }));

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
