import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

const ParticleBackground = lazy(() => import('./components/3d/ParticleBackground'));

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  useEffect(() => {
    // Guarantee the loading overlay clears cleanly even on slower devices
    const maxLoaderTimeout = window.setTimeout(() => {
      setSceneReady(true);
    }, 1200);
    return () => window.clearTimeout(maxLoaderTimeout);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-aurora-midnight text-aurora-white">
        <Loader isVisible={!sceneReady} />

        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>

        <Navbar />

        <main>
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onSceneReady={handleSceneReady}
          />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>

        <Footer />

        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
