import { useEffect } from 'react';
import TopBar from './components/TopBar.jsx';
import Home from './components/Home.jsx';
import SceneBar from './components/SceneBar.jsx';
import About from './components/About.jsx';
import Journey from './components/Journey.jsx';
import Interests from './components/Interests.jsx';
import Journal from './components/Journal.jsx';
import Contact from './components/Contact.jsx';
import Projects from './components/Projects.jsx';

export default function App() {
  // The engine looks up elements by id, so it loads after the first render.
  useEffect(() => {
    import('./engine/index.js');
  }, []);

  return (
    <>
      <TopBar />
      <main>
        <Home />
      </main>
      <SceneBar />
      <About />
      <Journey />
      <Interests />
      <Journal />
      <Contact />
      <Projects />
    </>
  );
}
