import React from 'react'
import Header from './components/Header.jsx'
import Showcase from './components/Showcase.jsx'
import About_us from './components/About_us.jsx'
import Destinations from './components/Destinations.jsx'
import Programs from './components/Programs.jsx'
import Blog from './components/Blog.jsx'
import Photo from './components/Photo.jsx'
import Footer from './components/Footer.jsx'

const App = () => {
  return (
<div>
  <Header/>
  <Showcase/>
  <About_us/>
  <Programs/>
  <Destinations/>
   <Blog/>
  <Photo/>
  <Footer/>
</div>
  )
}

export default App