import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './App.css';

// Import Components
import Sidebar from './components/Sidebar';

// Import Pages
import ESAD from './pages/ESAD/ESAD';
import EM from './pages/EM';
import DevOps from './pages/DevOps';

function App() {
  return (
      <Router>
        <div className="app-container">
          <Sidebar />
          <main className="content">
            <Routes>
              {/* Redirect from root to the default page */}
              <Route path="/" element={<Navigate to="/esad" />} />
              <Route path="/esad" element={<ESAD />} />
              <Route path="/em" element={<EM />} />
              <Route path="/devops" element={<DevOps />} />
            </Routes>
          </main>
        </div>
      </Router>
  );
}

export default App;