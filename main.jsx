import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./App.css";
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // <-- Tailwind's file (has @tailwind directives)
import './App.css';   // <-- your overrides: IMPORT AFTER index.css
// import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(<App />);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
