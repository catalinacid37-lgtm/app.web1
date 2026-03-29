const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <h1>Hola 👋</h1>
        <form action="/enviar" method="POST">
            <input name="nombre" placeholder="Nombre">
            <input name="edad" placeholder="Edad">
            <button type="submit">Enviar</button>
        </form>
    `);
});

app.post('/enviar', (req, res) => {
    const { nombre, edad } = req.body;

    res.send(`
        <h1>Datos recibidos</h1>
        <p>Nombre: ${nombre}</p>
        <p>Edad: ${edad}</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});
