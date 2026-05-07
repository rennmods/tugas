import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="container">
      <section className="hero-section">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>

        <div className="hero-image">
          <img src={heroImg} className="hero" alt="Tata dan Vina" />
        </div>

        <div className="content">
          <span className="badge">✨ XI.1 Generation</span>

          <h1>
            Tata & Vina <br />
            Kelas XI.1
          </h1>

          <p>
            Persahabatan, semangat belajar, dan cerita seru
            dari kelas XI.1 yang penuh kenangan dan kebersamaan.
          </p>

          <div className="buttons">
            <button
              className="primary-btn"
              onClick={() => setCount(count + 1)}
            >
              💖 Like {count}
            </button>

            <button className="secondary-btn">
              📚 XI.1 Squad
            </button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="card">
          <h3>🎓 Belajar Bersama</h3>
          <p>Kelas penuh semangat untuk meraih cita-cita.</p>
        </div>

        <div className="card">
          <h3>🤝 Solid Friendship</h3>
          <p>Kebersamaan yang selalu jadi cerita indah.</p>
        </div>

        <div className="card">
          <h3>✨ Full Memories</h3>
          <p>Momen sekolah yang tidak akan terlupakan.</p>
        </div>
      </section>
    </main>
  )
}

export default App