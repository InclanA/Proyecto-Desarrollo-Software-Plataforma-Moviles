import { View, Text, FlatList, StyleSheet, Image, Pressable } from "react-native";
import { useContext } from "react";
import { Elcarro } from "../context/Context";

export default function Carrito() {
    const { carrito, quitar } = useContext(Elcarro);

return (

<View style={estilos.contenedor}>

<Text style={estilos.titulo}>mi carrito :v</Text>
<FlatList
    data={carrito}
    keyExtractor={(item, index) => String(index)}
    renderItem={({ item, index }) => (
        
<View style={estilos.tarjeta}>

<Image source={{ uri: item.imagen }} style={estilos.imagen}/>

<View style={estilos.info}>
    <Text style={estilos.nombre}>{item.nombre}</Text>
    <Text style={estilos.precio}>${item.precio}</Text>

<Pressable onPress={() => quitar(index)}>
    <Text style={estilos.eltextoparaeliminar}>eliminar</Text>
</Pressable>

</View>
</View>
)}
/>
<View>

<Pressable style={estilos.boton} onPress={() => {alert("gracias por comprar ")}}>
    <Text style={estilos.texto}>finalizar compra</Text>
</Pressable>

</View>
</View>
);
}


const estilos = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: "#7a8568",
    },
    titulo: {
        fontSize: 27,
        fontWeight: "bold",
        color: "#ffffff",
        marginBottom: 20,
    },
    tarjeta: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#7f95d1",
        padding: 12,
        borderRadius: 12,
        marginBottom: 15,
    },
    imagen: {
        width: 90,
        height: 90,
        resizeMode: "contain",
    },
    info: {
        flex: 1,
        marginLeft: 15,
    },
    nombre: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
    },
    precio: {
        color: "white",
        fontSize: 20,
        marginTop: 8,
        fontWeight: "bold",
    },
    eltextoparaeliminar: {
        backgroundColor: "#864b4b",
        color:"white",
        padding: 8,
        borderRadius: 6,
        alignSelf: "flex-start",
        marginTop: 10,
    },
    total: {
        color: "#faf9f8",
        fontSize: 25,
        fontWeight: "bold",
        marginBottom: 15,
    },
    boton: {
        backgroundColor: "#7f95d1",
        color:"white",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    texto: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },
});
