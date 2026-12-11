
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useContext } from "react";
import useProductos from "../../hooks/useProductos";
import Carga from "../../components/Cargando";
import { Elcarro } from "../../context/Context";

export default function Detalle() {
    const { id } = useLocalSearchParams();
    const productos = useProductos();
    const { añadir } = useContext(Elcarro);
    const router = useRouter();

    if (!productos) {
        return <Carga />;
    }

    const producto = productos.find(elproducto => String(elproducto.id) === String(id));

return (
<View style={estilos.contenedor}>
<Image
    source={{ uri: producto.imagen }}
    style={estilos.imagen}/>

<Text style={estilos.nombre}>{producto.nombre}</Text>
<Text style={estilos.precio}>{producto.precio}</Text>
<Text style={estilos.descripcion}>{producto.descripcion}</Text>
<Text>categoria : {producto.categoria}</Text>
<Text>stock disponible: {producto.stock}</Text>

<Pressable style={estilos.boton}
onPress={() => { 
    añadir(producto);
    router.push("/carrito");
}}>
<Text style={estilos.textoBoton}>al carro</Text>
</Pressable>
</View>
);
}

const estilos = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: "#7a8568",
    },
    imagen: {
        width: "100%",
        height: 200,
        resizeMode: "contain",
    },
    nombre: {
        padding: 10,
        textAlign: "center",
        color: "#ffffff",
        fontSize: 30,
        fontWeight: "bold",
    },
    precio: {
        fontSize: 22,
        color: "#e87518",
        fontWeight: "bold",
        marginVertical: 10,
    },
    descripcion: {
        fontSize: 16,
        marginBottom: 15,
    },
    boton: {
        backgroundColor: "#e87518",
        padding: 15,
        marginTop: 20,
        alignItems: "center",
    },
    textoBoton: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
