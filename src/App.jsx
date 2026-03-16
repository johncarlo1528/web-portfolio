import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import About from './components/About';
import Reflection from './components/Reflection';
import Skills from './components/Skills';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import TypingEffect from './components/TypingEffect';
import './App.css';

function Home() {
  return (
    <section id="home" className="home">
      <div className="container">
        <div className="home-content">
          <div className="home-text">
            <h1>Welcome to My Portfolio</h1>
            <p>I'm <TypingEffect text="John Carlo Estoy" speed={150} />, a web developer passionate about creating amazing experiences.</p>
            <Link to="/about" className="cta-button">Learn More</Link>
          </div>
          <img src="/profile.png" alt="Profile Picture" className="profile-pic-home" />
        </div>
      </div>
    </section>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <Router>
      <div className={`App ${darkMode ? 'dark' : 'light'}`}>
        <Header toggleTheme={toggleTheme} darkMode={darkMode} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/reflection" element={<Reflection />} />
            <Route path="/skills" element={<Skills />} />
          </Routes>
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </Router>
  );
}

export default App;
