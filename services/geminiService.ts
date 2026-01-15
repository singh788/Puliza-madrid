
import { ChatMessage } from "../types";

/**
 * Mock responses for the Chat Advisor to avoid API credit consumption.
 * This acts as a "Demo Mode" logic.
 */
const MOCK_RESPONSES: Record<string, string> = {
  "default": "¡Hola! Actualmente estoy en modo demostración. Puedo ayudarte con dudas sobre logística, plazos y maquinaria en Madrid. ¿Qué te gustaría saber?",
  "logistica": "En Madrid utilizamos furgonetas ECO (ZBE) para acceder sin restricciones al centro y barrios como Salamanca o Chamberí. Optimizamos el transporte mediante partners de car-sharing profesional.",
  "maquinaria": "Nuestro equipo estándar incluye la vaporeta industrial Kärcher SG 4/4 y aspiradores de alto rendimiento para polvo fino de yeso. No usamos herramientas domésticas.",
  "plazos": "Para una promoción estándar de 100m², solemos completar la limpieza profunda en unas 6-8 horas, dejando el inmueble listo para la entrega de llaves inmediata.",
  "precio": "Nuestros precios oscilan entre 3,2€ y 6,5€ por m² dependiendo del estado de la obra y el nivel de acabado requerido (Standard o Premium).",
  "zbe": "Accedemos a todas las Zonas de Bajas Emisiones de Madrid gracias a nuestra flota ECO, garantizando que nunca habrá retrasos por restricciones de tráfico."
};

export const getAIAdvisorResponse = async (history: ChatMessage[], userMessage: string): Promise<string> => {
  // Simulate network delay for "AI feeling"
  await new Promise(resolve => setTimeout(resolve, 1000));

  const input = userMessage.toLowerCase();

  if (input.includes("logística") || input.includes("transporte") || input.includes("furgoneta")) {
    return MOCK_RESPONSES["logistica"];
  }
  if (input.includes("máquina") || input.includes("karcher") || input.includes("vapor") || input.includes("herramientas")) {
    return MOCK_RESPONSES["maquinaria"];
  }
  if (input.includes("tiempo") || input.includes("tardáis") || input.includes("plazo") || input.includes("entrega")) {
    return MOCK_RESPONSES["plazos"];
  }
  if (input.includes("precio") || input.includes("cuánto") || input.includes("presupuesto") || input.includes("coste")) {
    return MOCK_RESPONSES["precio"];
  }
  if (input.includes("zbe") || input.includes("centro") || input.includes("restricción")) {
    return MOCK_RESPONSES["zbe"];
  }

  return MOCK_RESPONSES["default"];
};
