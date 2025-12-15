import React from 'react'
import Headers from './components/Headers'
import Hero from "./components/Hero";
import Courses from "./components/Courses";
import Teachers from "./components/Teachers";
import ContactForm from "./components/ContactForm";
import Footers from "./components/Footers";


function App() {

  return (
    <div>
      <Headers/>
      <Hero/>
      <Courses/>
      <Teachers/>
      <ContactForm/>
      <Footers/>
    </div>
  )
}

export default App
