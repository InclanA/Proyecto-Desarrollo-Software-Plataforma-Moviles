import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Carga from "../components/Cargando";
import Pro from "../hooks/Productos";

export default function App(){
  const productos = Pro()

if(!productos){
    return <Carga/>;
  }

return(
<ScrollView style={estilos.scroll}>
<View style={estilos.elcss}>
  <Text>mi local de hardware :v </Text>
</View>
</ScrollView>
);
}

const estilos = StyleSheet.create({
  scroll: {
    flex: 1,
    padding: 15, 
    justifyContent: "center",
  },
  elcss:{
  backgroundColor: "blue",    
  }
});
