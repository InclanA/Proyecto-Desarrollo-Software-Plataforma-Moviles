import { useState } from "react";
import { openBrowserAsync } from "expo-web-browser";
import { Platform } from "react-native";

const API_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

export default function useMercadoPago() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function pagar(datos) {
    setLoading(true);
    setError("");

    try {
      const respuesta = await fetch(`${API_URL}/checkout/mercado-pago`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(datos),
      });
      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo iniciar el pago");
      }

      await openBrowserAsync(resultado.checkout_url);
    } catch (errorPago) {
      setError(errorPago.message);
    } finally {
      setLoading(false);
    }
  }

  return { pagar, loading, error };
}