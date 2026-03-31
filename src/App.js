import './App.css';
import { Routes, Route } from 'react-router-dom';

import Home from "./components/Home/Home";
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Maria from './components/Maria/Maria';
import Montessori from './components/Montessori/Montessori';


// Programs
import ToddlerProgram from './components/Programs/ToddlerProgram';
import PrimaryProgram from './components/Programs/PrimaryProgram';
import ElementaryProgram from './components/Programs/ElementaryProgram';
import Gallery from './components/Gallery/Gallery';
import AlbumDetail from './components/Gallery/AlbumDetail';


function App() {
  return (
    < >
      <Routes>

        {/* Home page */}
        <Route exact path="/" element={<Home />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route exact path="/about-us" element={<About />} />
        <Route exact path="/Maria-Montessori" element={<Maria />} />
        <Route exact path="/montessori" element={<Montessori />} />


        {/* Programs */}
        <Route exact path="/programs/toddler-program" element={<ToddlerProgram />} />
        <Route exact path="/programs/primary-program" element={<PrimaryProgram />} />
        <Route exact path="/programs/elementary-program" element={<ElementaryProgram />} />
        <Route exact path="/gallery" element={<Gallery />} />
        <Route exact path="/gallery/:albumId" element={<AlbumDetail />} />


        {/* Default Page */}
        <Route path="*" element={<Home />} />

      </Routes>
    </>
  );
}

export default App;