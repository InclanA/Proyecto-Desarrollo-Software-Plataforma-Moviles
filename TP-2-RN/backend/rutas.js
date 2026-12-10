const express = require("express");
const router = express.Router();

const productos = require("./productos.json");

router.get("/productos", (req, res) => {
    res.json(productos);
});

router.get("/productos/:id", (req, res) => {
const producto = productos.find(
        cadaproducto => cadaproducto.id === Number(req.params.id)
    );
res.json(producto);
});

module.exports = router;
