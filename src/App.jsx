import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { MoodProvider } from './contexts/MoodContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Garden from './pages/Garden';
import Stats from './pages/Stats';
import Journal from './pages/Journal';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <MoodProvider>
        <Router>
          <div className="App">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/garden" element={<Garden />} />
                <Route path="/stats" element={<Stats />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        </Router>
      </MoodProvider>
    </ThemeProvider>
  );
}

export default App;
