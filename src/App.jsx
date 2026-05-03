import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  return (
    <div className="min-h-screen bg-bank-light font-sans" dir="rtl">
      <Navbar />
      <Hero />
      <Features />
      <ChatbotWidget />
    </div>
  );
}

export default App;
