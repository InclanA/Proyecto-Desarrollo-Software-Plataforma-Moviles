// nos permite navegar entre pantallas
import { Stack } from "expo-router";
import {Carritox} from "../context/Context";


export default function Layout() {
return (
<Carritox>
<Stack>
  <Stack.Screen name="index"
    options={{ title: "local de hard de inclan " }}
  />
  <Stack.Screen name="detalle/[id]"
    options={{ title: "los detalle de mis producto" }}
  />
  <Stack.Screen name="carrito"
    options={{ title: "mi carrito :v" }}
  />
  <Stack.Screen name="checkout"
    options={{ title: "finalizar tu compra" }}
  />
</Stack>
</Carritox>
  );
}
