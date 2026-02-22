import Header from './components/Header'
import Hero from './components/Hero'
import Accommodations from './components/Accommodations'
import Amenities from './components/Amenities'
import Casino from './components/Casino'
import Dining from './components/Dining'
import Footer from './components/Footer'
import RedirectOverlay from './components/RedirectOverlay'

function App() {
  return (
    <>
      <RedirectOverlay />
      <div className="min-h-screen bg-navy overflow-x-hidden">
        <Header />
        <main>
          <Hero />
          <Accommodations />
          <Amenities />
          <Casino />
          <Dining />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
