import { useState } from 'react';
import Timeline from './components/Timeline';
import About from './components/About';
import './components/Profile.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProductDocs from './components/ProductDocs';
import Workflow from './components/WhyMe';
import AiChat from './components/AiChat';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <div id="whyme"><Timeline /></div>
          <Projects />
          <Workflow />
          <ProductDocs />
          <About />
          <AiChat />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>
        <Footer />
      </div>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

export default App;
