import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import FormBuilder from './pages/FormBuilder';
import FormRenderer from './pages/FormRenderer';
import FormsList from './pages/FormsList';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<FormBuilder />} />
          <Route path="/builder/:id" element={<FormBuilder />} />
          <Route path="/form/:id" element={<FormRenderer />} />
          <Route path="/forms" element={<FormsList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;