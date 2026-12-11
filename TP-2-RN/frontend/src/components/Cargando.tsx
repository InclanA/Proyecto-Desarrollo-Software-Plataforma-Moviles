import { View, ActivityIndicator,StyleSheet } from "react-native";

export default function Carga(){
return(
    <View style={estilos.body}>
        <ActivityIndicator />
    </View>
)
}
const estilos = StyleSheet.create({
  body: {
    flex: 1,
    padding: 15, 
    justifyContent: "center",
  },
});