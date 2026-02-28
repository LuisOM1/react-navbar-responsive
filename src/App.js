import React from 'react'
import './App.css'
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Contact from './components/pages/Contact';
import About from './components/pages/About';
import SignUp from './components/pages/SignUp';
import Home from './components/pages/Home';
import Category from './components/pages/Category';
import Categories_data from './components/pages/Categories_data';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/sign-up' element={<SignUp />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Category data={Categories_data.products} />} />
        <Route path='/services' element={<Category data={Categories_data.services} />} />
        <Route path='/benefits' element={<Category data={Categories_data.benefits} />} />
      </Routes>
    </Router>

  )
}

export default App;
