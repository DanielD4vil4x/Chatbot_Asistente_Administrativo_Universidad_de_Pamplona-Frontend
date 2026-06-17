import Header from "./components/Header";
import CharacterSection from "./components/CharacterSection";
import BotpressChat from "./components/BotpressChat";
import "./App.css";

function App() {
  return (
    <>
      
      <div className="unipamplona-background"></div>

      <Header />

      {/* CONTENEDOR GENERAL */}
      <div className="main-container">
        {/* SECCIÓN IZQUIERDA */}
        <div className="left-section">
          <CharacterSection />
        </div>

        {/* SECCIÓN DERECHA (CHAT) */}
        <div className="right-section">
          <BotpressChat />
        </div>
      </div>

    </>
  );
}

export default App;