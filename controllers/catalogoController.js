
const cheerio = require('cheerio');
const fs = require('fs').promises;
const path = require('path');
const Producto = require('../models/productoModel');

async function importarCatalogo(req, res) {
    try {
        const ruta = path.join(__dirname, '../catalogos/catalogo_proveedor.html');

        const html = await fs.readFile(ruta, 'utf-8');

        const $ = cheerio.load(html);

        if ($('.producto').length === 0) {
            return res.status(400).json({
                ok: false,
                error: 'No se encontraron elementos .producto en el HTML'
            });
        }

        const resultado = { importados: 0, errores: 0 };
        const promesas = [];

        $('.producto').each(function () {
            const nombre = $(this).find('.nombre').text().trim();
            const precio = parseInt($(this).find('.precio').text());
            const categoria = $(this).find('.categoria').text().trim();

            if (nombre && !isNaN(precio)) {
                promesas.push(
                    Producto.insertarProducto(nombre, precio, categoria)
                        .then(() => resultado.importados++)
                        .catch(() => resultado.errores++)
                );
            }
        });

        await Promise.all(promesas);

        res.json({
            ok: true,
            mensaje: 'Catalogo importado',
            ...resultado
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
}

async function listarProductos(req, res) {
    try {
        const productos = await Producto.obtenerTodos();

        res.json({
            ok: true,
            total: productos.length,
            productos
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
}

async function verReporte(req, res) {
    try {
        const reporte = await Producto.reportePorCategoria();

        res.json({
            ok: true,
            reporte
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
}

async function verStats(req, res) {
    try {
        const stats = await Producto.obtenerStats();

        res.json({
            ok: true,
            stats
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
}

async function buscarProductos(req, res) {
    try {
        const { categoria } = req.query;

        if (!categoria) {
            return res.status(400).json({
                ok: false,
                error: 'Debes indicar una categoria. Ejemplo: /buscar?categoria=Lacteos'
            });
        }

        const productos = await Producto.buscarPorCategoria(categoria);

        res.json({
            ok: true,
            categoria,
            total: productos.length,
            productos
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            error: error.message
        });
    }
}

module.exports = {
    importarCatalogo,
    listarProductos,
    verReporte,
    verStats,
    buscarProductos
};
