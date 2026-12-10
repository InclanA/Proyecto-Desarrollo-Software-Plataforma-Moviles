const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const { MercadoPagoConfig, Order } = require("mercadopago");

const productos = require("../database/productos.json");
const usuarios = require("../database/usuarios.json");

const mercadoPagoClient = new MercadoPagoConfig({
    accessToken: process.env.ACCESS_TOKEN,
});
const mercadoPagoOrder = new Order(mercadoPagoClient);

function normalizarProductosSeleccionados(productosSeleccionados) {
    if (!Array.isArray(productosSeleccionados)) {
        return null;
    }

    return productosSeleccionados.map((seleccion) => {
        if (!seleccion) {
            return null;
        }

        const id = typeof seleccion === "number" ? seleccion : seleccion.id;
        const cantidad =
            typeof seleccion === "number" ? 1 : Number(seleccion.cantidad);
        const producto = productos.find((item) => item.id === Number(id));

        if (!producto || !Number.isInteger(cantidad) || cantidad <= 0) {
            return null;
        }

        return { ...producto, cantidad };
    });
}

router.get("/productos", (req, res) => {
    res.json(productos);
});

router.get("/productos/:id", (req, res) => {
const producto = productos.find(
        cadaproducto => cadaproducto.id === Number(req.params.id)
    );
res.json(producto);
});

router.get("/checkout", (req, res) => {
    const usuario = usuarios[0];

    if (!usuario) {
        return res.status(404).json({ error: "No hay usuarios registrados" });
    }

    res.json(usuario);
});

router.post("/checkout", (req, res) => {
    // obtiene los datos del usuario
    const {
        nombre,
        direccion,
        metodoPago,
        metodo_pago,
        productosSeleccionados
    } = req.body;
    const metodoPagoUsuario = metodo_pago ?? metodoPago;
    const usuario = usuarios.find(
        u =>
            u.nombre === nombre &&
            u.direccion === direccion &&
            u.metodo_pago === metodoPagoUsuario
    );

    // valida que los datos del usuario estén completos
    if (usuario === undefined) {
        return res.status(400).json({ error: "Usuario no encontrado" });
    }
    const {
        nombre: nombreUsuario,
        direccion: direccionUsuario,
        metodo_pago: metodoPagoUsuarioEncontrado
    } = usuario;

    if (!productosSeleccionados || productosSeleccionados.length === 0) {
        return res.status(400).json({ error: "No se seleccionaron productos" });
    }
    // obtiene los productos seleccionados y calcula el total
    const productosEncontrados = productos.filter(producto =>
        productosSeleccionados.includes(producto.id)
    );
    const total= productosEncontrados.reduce((acc, producto) => acc + (producto.precio * producto.cantidad), 0);

    // valida que la cantidad de cada producto sea mayor a cero
    const validacion = productosEncontrados.every(producto => producto.cantidad > 0);
    if (!validacion) {
        return res.status(400).json({ error: "Cantidad de producto inválida" });
    }

    // devuelve la respuesta con los productos encontrados y el total
    res.json({
        productos: productosEncontrados,
        total,
        usuario: {
            nombre: nombreUsuario,
            direccion: direccionUsuario,
            metodo_pago: metodoPagoUsuarioEncontrado
        }
    });
});

router.post("/checkout/mercado-pago", async (req, res) => {
        const {
            nombre,
            direccion,
            metodoPago,
            metodo_pago,
            productosSeleccionados
        } = req.body;
        const metodoPagoUsuario = metodo_pago ?? metodoPago;
        const usuario = usuarios.find(
            (item) =>
                item.nombre === nombre &&
                item.direccion === direccion &&
                item.metodo_pago === metodoPagoUsuario
        );

        if (!usuario) {
            return res.status(400).json({ error: "Usuario no encontrado" });
        }

        const productosEncontrados =
            normalizarProductosSeleccionados(productosSeleccionados);
        if (
            !productosEncontrados ||
            productosEncontrados.length === 0 ||
            productosEncontrados.some((producto) => producto === null)
        ) {
            return res.status(400).json({
                error: "Productos seleccionados inválidos"
            });
        }

        const total = productosEncontrados.reduce(
            (sum, producto) => sum + producto.precio * producto.cantidad,
            0
        );

        try {
            const order = await mercadoPagoOrder.create({
                body: {
                    type: "online",
                    processing_mode: "manual",
                    external_reference: `checkout-${crypto.randomUUID()}`,
                    total_amount: total.toFixed(2),
                    items: productosEncontrados.map((producto) => ({
                        title: producto.nombre,
                        description: producto.descripcion,
                        quantity: producto.cantidad,
                        unit_price: producto.precio.toFixed(2)
                    }))
                },
                requestOptions: {
                    idempotencyKey: crypto.randomUUID()
                }
            });

            res.json({
                order_id: order.id,
                checkout_url: order.checkout_url
            });
        } catch (error) {
            console.error("Error al crear la orden de Mercado Pago:", error);
            res.status(502).json({
                error: "No se pudo crear la orden de Mercado Pago"
            });
        }
});

module.exports = router;
