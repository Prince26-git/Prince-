import "./App.css";

function App() {
  return (
    <div className="container">
      <header className="navbar">
        <h1>My Responsive Website</h1>
        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h2>Welcome to My Website</h2>
        <p>This is a simple responsive website made using React JS.</p>
        <button>Learn More</button>
      </section>

      <section className="cards">
        <div className="card">Card 1</div>
        <div className="card">Card 2</div>
        <div className="card">Card 3</div>
      </section>

      <footer className="footer">
        <p>© 2026 My Website | Made with React</p>
      </footer>
    </div>
  );
}

export default App;
