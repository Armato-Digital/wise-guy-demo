import Nav from './components/Nav'
import Hero from './components/Hero'
import QuickActions from './components/QuickActions'
import Experience from './components/Experience'
import HappyHour from './components/HappyHour'
import PrivateEvents from './components/PrivateEvents'
import InstagramSection from './components/InstagramSection'
import LocationHours from './components/LocationHours'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div style={{ backgroundColor: '#0d0a08', minHeight: '100vh' }}>
      <Nav />
      <main>
        <Hero />
        <QuickActions />
        <Experience />
        <HappyHour />
        <PrivateEvents />
        <InstagramSection />
        <LocationHours />
      </main>
      <Footer />
    </div>
  )
}
