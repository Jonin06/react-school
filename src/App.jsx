import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Teachers from './components/Teachers'
import News from './components/News'
import Achievements from './components/Achievements'
import Contacts from './components/Contacts'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Teachers />
        <News />
        <Achievements />
        <Contacts />
      </main>
      <Footer />
    </>
  )
}

export default App

