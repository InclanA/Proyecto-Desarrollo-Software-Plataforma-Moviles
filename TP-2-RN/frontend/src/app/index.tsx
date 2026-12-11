import { View,StyleSheet,ScrollView,Text,FlatList} from 'react-native';
import Pro from "../hooks/Productos";
import Carga from "../components/Cargando";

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
