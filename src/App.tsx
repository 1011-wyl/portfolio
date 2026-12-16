import CanvasBackground from './components/CanvasBackground';
import Hero from './components/Hero';
import Projects from './components/Projects';
import WhyMe from './components/WhyMe';
import AiChat from './components/AiChat';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <CanvasBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <main>
          <Hero />
          <Projects />
          <WhyMe />
          <AiChat />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
