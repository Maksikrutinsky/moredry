import React from 'react';
import './App.css';
import './styles/Animations.css';
import './styles/EnhancedEffects.css';
import Header from './components/Header';
import NewsBar from './components/NewsBar';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';
import Home from './pages/Home';

function App() {
  return (
    <div className="App">
      <FloatingElements />
      <Header />
      <NewsBar />
      <main className="App-main">
        <Home />
      </main>
      <Footer />
    </div>
  );
}

export default App;
