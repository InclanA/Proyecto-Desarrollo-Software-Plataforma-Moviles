import { router, useLocalSearchParams } from "expo-router";
import { useContext } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Pro from "../../hooks/Productos";
import Carga from "../../components/Cargando";
import { Elcarro } from "../../context/Context";

export default function Detalle() {
// aca mostaramos los detalles del producto
    const { id } = useLocalSearchParams();
    const productos = Pro();
    const { añadir } = useContext(Elcarro);

  if (!productos) {
    return <Carga />;
  }
 //aca busca los producto por su id y lo compara xd 
    const producto = productos.find(
        xd => String(xd.id) === String(id)
  );

  if (!producto) {
    return <Carga />;
  }
  
return (
<SafeAreaView style={estilosxd.contenedor}>
<ScrollView>
    <View style={estilosxd.productoss}>
        <Text>{producto.nombre}</Text>
        <Text>detalle del producto :v</Text>
        <Text>precio{producto.precio}</Text>
        <Text>categoria{producto.categoria}</Text>
        <Text>descripcion{producto.descripcion}</Text>
        <Text>stock{producto.stock}</Text>
        <Pressable
            onPress={() => {
                añadir(producto);
                router.push("/carrito");
            }}
        >
            <Text>Agregar al carrito</Text>
        </Pressable>
    </View>
</ScrollView>
</SafeAreaView>
  );
}

const estilosxd = StyleSheet.create({
contenedor: {
    flex:1 ,
},
productoss : {
    padding:15,
}
})