import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import './App.css'

export default function App() {
  return (
    <div className="portfolio-shell" id="top">
      <Navbar />
      <main className="portfolio-main">
        <Hero />
      </main>
    </div>
  )
}
