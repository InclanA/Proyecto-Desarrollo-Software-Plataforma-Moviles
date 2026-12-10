import { useContext, useEffect, useState } from "react";
import { Platform, Pressable, Text, TextInput, View } from "react-native";
import useMercadoPago from "../hooks/useMercadoPago";
import { Elcarro } from "../context/Context";

const API_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

export default function Checkout() {
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [metodoPago, setMetodoPago] = useState("");
  const [error, setError] = useState("");
  const { pagar, loading, error: errorPago } = useMercadoPago();
  const { carrito } = useContext(Elcarro);

  useEffect(() => {
    fetch(`${API_URL}/checkout`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudo cargar el usuario");
        }
        return respuesta.json();
      })
      .then((usuario) => {
        setNombre(usuario.nombre);
        setDireccion(usuario.direccion);
        setMetodoPago(usuario.metodo_pago);
      })
      .catch((errorCarga) => {
        setError(errorCarga.message);
      });
  }, []);

  return (
    <View>
      <Text>Mi compra :v</Text>

      <Text>tu nombre: </Text>
      <TextInput
        placeholder="nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text>tu direccion: </Text>
      <TextInput
        placeholder="direccion"
        value={direccion}
        onChangeText={setDireccion}
      />

      <Text>tu metodo de pago: </Text>
      <TextInput
        placeholder="efectivo o tarjeta"
        value={metodoPago}
        onChangeText={setMetodoPago}
      />

      {error ? <Text>{error}</Text> : null}

      <Pressable
        disabled={loading || carrito.length === 0}
        onPress={() =>
          pagar({
            nombre,
            direccion,
            metodoPago,
            productosSeleccionados: carrito,
          })
        }
      >
        <Text>{loading ? "abriendo Mercado Pago..." : "comprar"}</Text>
      </Pressable>
      {errorPago ? <Text>{errorPago}</Text> : null}
    </View>
  );
}