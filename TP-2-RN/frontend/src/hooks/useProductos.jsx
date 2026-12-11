import { useEffect, useState } from "react";

export default function useProductos() {
    const [productos, setProductos] =  useState();

//y aca se carga los productos cuando entramos ala app
useEffect(() => {
    fetch("https://app-de-inclanyale.onrender.com/productos")
        .then(axel => axel.json())
        .then(datos => setProductos(datos))
        .catch(error => console.log("error xd", error));
}, []);
   return productos;
}