import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Productos({ producto }) {
    const router = useRouter();

return (
<Pressable style={estilos.tarjeta} onPress={() => 
    router.push(`/detalle/${producto.id}`)}>
    <Image source={{ uri: producto.imagen }} style={estilos.imagen}/>

    <Text style={estilos.nombre}>{producto.nombre}</Text>
    <Text style={estilos.descripcion}>{producto.descripcion                                                                                                                                                                                                                                 }</Text>
    <Text style={estilos.categoria}>{producto.categoria}</Text>
    <Text style={estilos.precio}>$ {producto.precio}</Text>
</Pressable>
);
}

const estilos = StyleSheet.create({
    tarjeta: {
        backgroundColor: "#7f95d1",
        padding: 15,
        marginBottom: 15,
        borderRadius: 12,
    },
    imagen: {
        width: "100%",
        height: 170,
        resizeMode: "contain",
    },
    nombre: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 10,
    },
    precio: {
        fontSize: 15,
        fontWeight: "bold",
        marginTop: 5,
    },
});