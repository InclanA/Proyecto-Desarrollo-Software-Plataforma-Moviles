import { View, Text, FlatList, StyleSheet } from "react-native";
import useProductos from "../hooks/useProductos";
import Carga from "../components/Cargando";
import Productos from "../components/Productoss";

export default function Inicio() {
const productos = useProductos();

if (!productos) {
    return <Carga />;
}

return (
<View style={estilos.contenedor}>
<Text style={estilos.titulo}>el local de mr inclan :v</Text>
<FlatList
    data={productos}
    keyExtractor={item => String(item.id)}
    renderItem={({ item }) => (
        <Productos producto={item} />
    )}
/>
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
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
},
});