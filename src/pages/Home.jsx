import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutMe from '../components/AboutMe'
import Skills from '../components/Skills'

const Home = () => {
  return (
    <div> 
        <Navbar /> 
        <HeroSection />  
        <AboutMe />  
        <Skills /> 
    </div> 
  )
}

export default Home