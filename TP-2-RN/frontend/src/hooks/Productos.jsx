import { useEffect, useState } from "react";
import { Platform } from "react-native";

const API_URL =
    Platform.OS === "android"
        ? "http://10.0.2.2:3000"
        : "http://localhost:3000";

export default function Pro() {
    const [productos, setProductos] =  useState();

useEffect(() => {
    fetch(`${API_URL}/productos`)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error("No se pudieron cargar los productos");
            }
            return respuesta.json();
        })
        .then(setProductos)
        .catch(() => setProductos([]));
}, []);
   return productos;
}