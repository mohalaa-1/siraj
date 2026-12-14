import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.js';
createRoot(document.getElementById('root')).render(React.createElement(HashRouter, null,
    React.createElement(App, null)));
