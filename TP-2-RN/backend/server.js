const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const dbDir = path.join(__dirname, 'db');
const productos = path.join(dbDir, 'productos.json');
const usuarios = path.join(dbDir, 'usuarios.json');

function leerJson(filePath, fallback = []) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (e) {
    return fallback;
  }
}

app.get('/productos', (req, res) => {
    res.render('index');
});

app.get('/productos/:id', (req, res) => {
    const productosData = leerJson(productos);
    const producto = productosData.find(p => p.id === parseInt(req.params.id));
    if (!producto) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.render(producto);
});

app.post("/checkout", (req, res) => {
    const { productos: productosSeleccionados } = req.body;
    const productosData = leerJson(productos);
    const productosEnCarrito = productosData.filter(p => productosSeleccionados.includes(p.id));
  
    const usuariosData = leerJson(usuarios, []);
    usuariosData.push({ nombre, direccion, metodo_pago });
    fs.writeFileSync(usuarios, JSON.stringify(usuariosData, null, 2));

    res.render('checkout', { productosEnCarrito });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
