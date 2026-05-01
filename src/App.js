
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'


/*PAGES*/
import Nav from './pages/Nav.js'
import Home from './pages/Home.js'
import About from './pages/About.js'
import Skills from './pages/Skills.js'
import Contact from './pages/Contact.js'
import ContactForm from './pages/ContactForm.js'
import NotFound from './pages/NotFound.js'

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={
            <>
              <Nav />   
              <section id="Home">
                <Home />
              </section>
              
              <section id="About">
                <About />
              </section>
              
              <section id="Skills">
                <Skills />
              </section>
              
              <section id="Contact">
                <Contact />
              </section>
            </>
          } />
          
          <Route path="contactform" element={
            <>
              <Nav />
              <ContactForm /> 
            </>
          }/>
            
             
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </Router>
    </div>
  );
}

export default App;



