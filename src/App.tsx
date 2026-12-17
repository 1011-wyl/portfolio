import { useState } from 'react';
import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ProductDocs from './components/ProductDocs';
import WhyMe from './components/WhyMe';
import AiChat from './components/AiChat';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <CanvasBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar onOpenResume={() => setResumeOpen(true)} />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <Projects />
          <ProductDocs />
          <WhyMe />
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
