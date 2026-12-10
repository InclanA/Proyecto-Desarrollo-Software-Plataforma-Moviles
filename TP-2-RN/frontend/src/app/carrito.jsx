import { router } from "expo-router";
import { useContext } from "react";
import { Pressable, Text, View } from "react-native";
import { Elcarro } from "../context/Context";

export default function Carrito() {
  const { carrito } = useContext(Elcarro);

  return (
    <View>
      <Text>Mi carrito :v</Text>
      {carrito.map((producto, indice) => (
        <Text key={`${producto.id}-${indice}`}>
          {producto.nombre} x {producto.cantidad}
        </Text>
      ))}
      {carrito.length > 0 ? (
        <Pressable onPress={() => router.push("/checkout")}>
          <Text>Ir al checkout</Text>
        </Pressable>
      ) : (
        <Text>El carrito está vacío</Text>
      )}
    </View>
  );
}