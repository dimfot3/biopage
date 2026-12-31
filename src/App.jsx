import { useState, useEffect, useRef } from 'react';
import BioPage from './BioPage.jsx';
import AthleticPage from './AthleticPage.jsx';

// The running page lives at #running, so it has its own link and the back button works.
// There is no window while the page is prerendered at build time.
const isRunningHash = () => typeof window !== 'undefined' && window.location.hash === '#running';

export default function App() {
  const [isRunning, setIsRunning] = useState(isRunningHash);
  const shown = useRef(isRunning);

  useEffect(() => {
    const onHashChange = () => setIsRunning(isRunningHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Start at the top when switching pages, but not on first load.
  useEffect(() => {
    if (shown.current === isRunning) return;
    shown.current = isRunning;
    window.scrollTo(0, 0);
  }, [isRunning]);

  return isRunning ? <AthleticPage /> : <BioPage />;
}
