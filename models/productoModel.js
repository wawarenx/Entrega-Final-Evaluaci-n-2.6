
const pool = require('../db/connection');

async function insertarProducto(nombre, precio, categoria) {
    const sql = `
        INSERT INTO productos (nombre, precio, categoria)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE precio = VALUES(precio)
    `;

    const [resultado] = await pool.query(sql, [nombre, precio, categoria]);
    return resultado;
}

async function obtenerTodos() {
    const [filas] = await pool.query(
        'SELECT * FROM productos ORDER BY categoria, nombre'
    );
    return filas;
}

async function reportePorCategoria() {
    const [filas] = await pool.query(`
        SELECT
            categoria,
            COUNT(*) AS total_productos,
            MIN(precio) AS precio_min,
            MAX(precio) AS precio_max,
            AVG(precio) AS precio_promedio
        FROM productos
        GROUP BY categoria
        ORDER BY total_productos DESC
    `);

    return filas;
}

async function obtenerStats() {
    const [filas] = await pool.query(`
        SELECT
            COUNT(*) AS total_productos,
            MIN(precio) AS precio_minimo,
            MAX(precio) AS precio_maximo,
            ROUND(AVG(precio), 2) AS precio_promedio
        FROM productos
    `);

    return filas[0];
}

async function buscarPorCategoria(categoria) {
    const [filas] = await pool.query(
        'SELECT * FROM productos WHERE categoria = ? ORDER BY nombre',
        [categoria]
    );

    return filas;
}

module.exports = {
    insertarProducto,
    obtenerTodos,
    reportePorCategoria,
    obtenerStats,
    buscarPorCategoria
};
