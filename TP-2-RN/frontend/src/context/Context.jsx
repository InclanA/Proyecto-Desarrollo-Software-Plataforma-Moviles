import { createContext, useState } from "react";
// Hacemos la creacion del contexto
export const Elcarro = createContext();

export function Carritox({children}){
    //compartimos los daros del carro con todas las pantallas de nuestra app
    const [carrito, setCarrito] = useState([]);

    function añadir (producto) {
        setCarrito((productosActuales) => [
            ...productosActuales,
            { ...producto, cantidad: 1 }
        ]);
    }
     return (
        <Elcarro.Provider value={{carrito, añadir}}>{children}</Elcarro.Provider>
    );
}
