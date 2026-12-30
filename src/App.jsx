
import './App.css'

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">🍓 Tiny Café</div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#play">Play</a>
        </div>
      </nav>

      <main className="hero" id="home">
        <h1>Welcome to Tiny Café!</h1>

        <p>
          A little café filled with sweet treats,
          lovely customers and strawberry dreams.
        </p>

        <button className="play-button" id="play">
          Start Your Café ♡
        </button>
      </main>

      <footer className="footer">
        Made with love and strawberries ♡
      </footer>

    </div>
  )
}

export default App