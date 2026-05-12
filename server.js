
const express = require('express');
const app = express();

app.use(express.json());

app.use('/api/catalogo', require('./routes/catalogoRoutes'));

const PUERTO = 3000;

app.listen(PUERTO, () => {
    console.log(`MercaFacil corriendo en http://localhost:${PUERTO}`);
});
