import "../styles/CharacterSection.css";
import { useState, useEffect } from "react";

function CharacterSection() {
  const [isWebchatReady, setIsWebchatReady] = useState(false);
  
  const faqQuestions = [
    "¿Cuáles son los programas ofertados en la UP?",
    "¿Cuáles son los programas acreditados?",
    "¿Cuáles son los profesores de Ingeniería mecatrónica?",
    "¿Quienes son los profesores de Ingenieria de sistemas?",
    "¿Quién es el director de Ingeniería de sistemas",
    "¿Cuál es el perfil de egresado de Ingeniería de sistemas?",
  ];

  // Función no bloqueante para ceder el control al renderizador del navegador
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const sendQuestionToBot = async (question) => {
    if (!window.botpress || !window.botpress.sendMessage) {
      console.warn("⚠️ Botpress aún no está listo.");
      return;
    }

    try {
      // 1. Abrimos el chat de inmediato
      window.botpress.open();
      console.log("🟢 Enviando saludo inicial...");

      // 2. Enviamos el "Hola"
      await window.botpress.sendMessage("Hola");

      // 3. Dejamos respirar al hilo de ejecución de React y al DOM de Botpress.
      // 1500ms es el tiempo exacto para que el servidor responda y los tres puntos
      // se transformen en las burbujas de la Unipamplona en tiempo real.
      await delay(1500);

      // 4. Enviamos la pregunta frecuente sin interrumpir el renderizado
      await window.botpress.sendMessage(question);
      console.log("📤 Pregunta frecuente enviada con éxito:", question);

    } catch (error) {
      console.error("❌ Error en la comunicación con Botpress:", error);
    }
  };

  useEffect(() => {
    if (window.botpress && typeof window.botpress.sendMessage === "function") {
      setIsWebchatReady(true);
    }

    const handleBotpressReady = () => {
      setIsWebchatReady(true);
      console.log("✅ CharacterSection detectó que Botpress está listo.");
    };

    window.addEventListener("botpress-ready", handleBotpressReady);

    return () => {
      window.removeEventListener("botpress-ready", handleBotpressReady);
    };
  }, []);

  return (
    <div className="character-section">
      <div className="faq-section">
        <h3>Preguntas Frecuentes</h3>
        <div className="faq-grid">
          {faqQuestions.map((question, index) => (
            <button
              key={index}
              className="faq-question"
              onClick={() => sendQuestionToBot(question)}
              disabled={!isWebchatReady}
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <div className="welcome-message">
        <h2>¿Quien soy y que puedo hacer por ti?</h2>
        <br />
        <p>
          👋 ¡Hola Aprendiz/Aspirante! Soy el Asistente
          Administrativo Virtual de la Universidad de Pamplona, un chatbot diseñado para acompañarte
          en todos tus trámites y consultas relacionadas con nuestros procesos
          administrativos.
        </p>
      </div>
    </div>
  );
}

export default CharacterSection;