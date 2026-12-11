import { createContext, useState } from "react";

export const Elcarro = createContext();

export function Carritox({ children }) {
    const [carrito, setCarrito] = useState([]);

function añadir(producto) {
    setCarrito([...carrito, producto]);
}

function quitar(indice) {
    setCarrito(carrito.filter((index) => index !== indice));
}

return (
    <Elcarro.Provider value={{ carrito, añadir, quitar }}>{children}</Elcarro.Provider>
    );
}