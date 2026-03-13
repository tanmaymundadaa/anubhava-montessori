import './App.css';
import { Routes, Route } from 'react-router-dom';

import Home from "./components/Home/Home";
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Maria from './components/Maria/Maria';

// Programs
import ToddlerProgram from './components/Programs/ToddlerProgram';
import PrimaryProgram from './components/Programs/PrimaryProgram';
import ElementaryProgram from './components/Programs/ElementaryProgram';

function App() {
  return (
    < >
      <Routes>

        {/* Home page */}
        <Route exact path="/" element={<Home />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route exact path="/about-us" element={<About />} />
        <Route exact path="/Maria-Montessori" element={<Maria />} />

        {/* Programs */}
        <Route exact path="/programs/toddler-program" element={<ToddlerProgram />} />
        <Route exact path="/programs/primary-program" element={<PrimaryProgram />} />
        <Route exact path="/programs/elementary-program" element={<ElementaryProgram />} />

        {/* Default Page */}
        <Route path="*" element={<Home />} />

      </Routes>
    </>
  );
}

export default App;