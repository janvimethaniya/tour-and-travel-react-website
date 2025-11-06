import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './componet/Navbar'
import Hero from './hero/Hero'
import Destination from './Destination/Destination'
import Point from './destination2/point'
import Trip from './trip/Trip'
import Footer from './footer/Footer'
import Journy from './journy/Journy'
import Rank from './rank/Rank'
import About from './about/About'
import Destination1 from './destination1/Destination1'
import Book from './book/Book'

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={   <>
              <Hero />
              <Rank />
              <Destination />
              <Point />
              <Trip />
              <Journy />
              <Footer />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/destination1" element={<Destination1 />} />
        <Route path="/book" element={<Book />} />
      </Routes>
    </Router>
  )
}

export default App
