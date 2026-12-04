import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Events from "./components/Events"
import Ministries from "./components/Ministries"
import Gallery from "./components/Gallery" 
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App(){
  return(
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Events/>
      <Ministries/>
      <Gallery/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App