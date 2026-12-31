import { useState, useEffect } from 'react';
import BioPage from './BioPage.jsx';
import AthleticPage from './AthleticPage.jsx';

// The running page lives at #running, so it has its own link and the back button works.
const isRunningHash = () => window.location.hash === '#running';

export default function App() {
  const [isRunning, setIsRunning] = useState(isRunningHash);

  useEffect(() => {
    const onHashChange = () => setIsRunning(isRunningHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isRunning]);

  return isRunning ? <AthleticPage /> : <BioPage />;
}
