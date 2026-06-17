import '../styles/Header.css'

function Header() {
  return (
    <header>
      <div className="header-content">
        <div className="logo-section">
          <div className="logo">
            <img 
              src="../logoUnipamplona.svg" 
              alt="UP Logo" 
              className="logo-image"
            />
          </div>
          <div className="header-text">
            <h1>ChatBot Unipamplona</h1>
            <p>Asistente Administrativo Virtual - Universidad de Pamplona</p>
          </div>
        </div>

        <div className="status-indicator">
          <div className="status-dot"></div>
          <span>En linea</span>
        </div>
      </div>
    </header>
  )
}

export default Header