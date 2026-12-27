import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Before } from './before.jsx';
import { After } from './after/TransferFeature.jsx';
import './style.css';

function App() {
  const [version, setVersion] = useState('after');
  return (
    <main>
      <header>
        <h1>Riwayat transfer</h1>
        <p>Lab komposisi komponen dan state React</p>
        <div role="group" aria-label="Versi implementasi">
          <button aria-pressed={version === 'before'} onClick={() => setVersion('before')}>Before</button>
          <button aria-pressed={version === 'after'} onClick={() => setVersion('after')}>After</button>
        </div>
      </header>
      {version === 'after' ? <After /> : <Before />}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
