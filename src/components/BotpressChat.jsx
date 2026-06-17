import "../styles/BotpressChat.css";
import React, { useEffect } from "react";

export default function BotpressChat() {
  const isInitialized = React.useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    if (window.botpress && window.botpress.sendMessage) return;


    const injectScript = document.createElement("script");
    injectScript.src = "https://cdn.botpress.cloud/webchat/v3.3/inject.js";
    injectScript.async = true;
    document.body.appendChild(injectScript);

    injectScript.onload = () => {
      const waitForBotpress = setInterval(() => {
        if (window.botpress) {
          clearInterval(waitForBotpress);
          if (isInitialized.current) return;
          
          console.log("🚀 Inicializando Botpress...");
          isInitialized.current = true;

          window.botpress.init({
            botId: import.meta.env.VITE_BOTPRESS_BOT_ID,
            clientId: import.meta.env.VITE_BOTPRESS_CLIENT_ID,
            configuration: {
              version: "v2",
              composerPlaceholder: "Saluda y escribe tu pregunta",
              botName: "Chatbot UP",
              botAvatar: "https://files.bpcontent.cloud/2026/05/04/21/20260504213950-V288Q3GW.png",
              botDescription: "Asistente Administrativo Unipamplona",
              color: "#f73f39",
              variant: "solid",
              headerVariant: "solid",
              themeMode: "light",
              fontFamily: "inter",
              radius: 4,
              feedbackEnabled: false,
              hideWidget: false,
              embeddedChatId: "bp-embedded-webchat",
              soundEnabled: false,
              proactiveMessageEnabled: false,
              // IMPORTANTE: Evitamos que retenga sesiones muertas que confundan al RAG
              cleanConversationHistory: true 
            }
          });

          window.botpress.on("webchat:ready", () => {
            console.log("Botpress completamente listo.");
            window.botpress.open(); // Nos aseguramos de que esté abierto
            window.dispatchEvent(new Event("botpress-ready"));
          });
        }
      }, 500);
    };

    return () => {
      // No destruimos Botpress en cleanup para evitar problemas con HMR de Vite
      // y re-renders de React que matan el widget
    };
  }, []);

  return <div id="bp-embedded-webchat"></div>;
}