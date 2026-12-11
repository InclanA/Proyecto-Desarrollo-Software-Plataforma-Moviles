import { View, Text, TextInput, Pressable } from "react-native";

export default function Checkout() {
return (
  <View>
    <Text>Mi compra :v</Text>
    
    <Text>tu nombre: </Text>
    <TextInput placeholder="nombre"/>

    <Text>tu direccion: </Text>
    <TextInput placeholder="direccion"/>

    <Text>tu metodo de pago: </Text>
    <TextInput placeholder="ofectico o tarjerta"/>

<Pressable>
  <Text>comprar</Text>
</Pressable>
</View>
);
}