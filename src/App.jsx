import './App.css'

function App() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          Dev<span>Mates.</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore Projects</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Log in</button>
          <button className="signup-btn">Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">

        <div className="badge">
          ✨ Built for student creators
        </div>

        <h1>
          Great ideas deserve
          <br />
          <span>great teammates.</span>
        </h1>

        <p>
          Connect with talented students, find your perfect
          collaborators and turn your ideas into real projects.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Find Your Team →
          </button>

          <button className="secondary-btn">
            Explore Projects
          </button>
        </div>

        <div className="hero-note">
          🌍 Connect. Collaborate. Create.
        </div>

      </section>

      {/* Features Section */}
      <section className="features" id="explore">

        <h2>Everything you need to build together.</h2>

        <div className="feature-container">

          <div className="feature-card">
            <div className="feature-icon">🤝</div>
            <h3>Find Collaborators</h3>
            <p>
              Meet students who share your interests,
              skills and passion for building.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Explore Projects</h3>
            <p>
              Discover exciting projects and find
              opportunities to contribute.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Build Together</h3>
            <p>
              Turn your ideas into reality by
              working with like-minded students.
            </p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Student Collab. Made for student creators.</p>
      </footer>

    </div>
  )
}

export default App