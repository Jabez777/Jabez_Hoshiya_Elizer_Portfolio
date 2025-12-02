import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import SplineViewer from './components/SplineViewer';
import Contact from './components/Contact';
import StarsBackground from './components/StarsBackground';

function App() {
  return (
    <div className="App">
      <StarsBackground />
      <Navbar />
      <Home />
      <About />
      <Projects />
      <SplineViewer />
      <Contact />
    </div>
  );
}

export default App;

