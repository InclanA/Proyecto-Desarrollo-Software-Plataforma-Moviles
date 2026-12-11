import { useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Pro from "react-native-safe-area-context";
import Carga from "../../components/Cargando";

export default function Detalle() {
// aca mostaramos los detalles del producto
    const { id } = useLocalSearchParams();
    const productos = Pro();  

  if (!productos) {
    return <Carga />;
  }
 //aca busca los producto por su id y lo compara xd 
    const producto = productos.find(
        xd => (xd.id) === xd(id)
  );

  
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
    </View>
</ScrollView>
</SafeAreaView>
  );
}

const estilosxd = StyleSheet ({
contenedor: {
    flex:1 ,
},
productoss : {
    padding:15,
}
})