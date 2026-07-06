import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieAPP from './components/MovieAPP';
// Make sure the path below matches where your MovieDetails component actually is!
import MovieDetails from './components/MovieDetails'; 

function App() {
  return (
    // Wrap the entire app in the Router so navigation works everywhere
    <Router>
      <div className="min-h-screen bg-gray-950">
        
        {/* Navbar / Header */}
        <header className="w-full py-6 shadow-lg bg-gray-900 border-b border-gray-800 text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center tracking-wide">
            🎬 MOVIES NATION
          </h1>
        </header>

        {/* Main Content */}
        <main>
          <Routes>
            {/* The routes will swap out the components based on the URL */}
            <Route path="/" element={<MovieAPP />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

export default App;