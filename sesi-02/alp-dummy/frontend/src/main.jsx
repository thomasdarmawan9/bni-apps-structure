import React from 'react';
import { createRoot } from 'react-dom/client';
import { Inventory } from './Inventory.jsx';
import * as before from './api/before.mjs';
import * as after from './api/after.mjs';
import './style.css';

const version = new URLSearchParams(window.location.search).get('client') === 'before' ? 'before' : 'after';
createRoot(document.getElementById('root')).render(<Inventory api={version === 'before' ? before : after} version={version} />);
