import { useEffect, useState } from "react";

export default function Pro() {
    const [productos, setProductos] =  useState();

useEffect(() => {
    fetch("http://localhost/3000/productos/:id")
        .then(axel => axel.json())
        .then(productos => setProductos(productos));
}, []);
   return productos;
}