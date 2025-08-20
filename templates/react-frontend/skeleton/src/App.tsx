import React from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
{% if values.routing %}
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
{% endif %}
{% if values.stateManagement == 'redux' %}
import { Provider } from 'react-redux';
import { store } from './store';
{% endif %}
{% if values.stateManagement == 'context' %}
import { AppProvider } from './context/AppContext';
{% endif %}

function App() {
  return (
    {% if values.stateManagement == 'redux' %}<Provider store={store}>{% endif %}
    {% if values.stateManagement == 'context' %}<AppProvider>{% endif %}
    {% if values.routing %}
    <Router>
      <div className="App">
        <Header />
        <main className="App-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
    {% else %}
    <div className="App">
      <Header />
      <main className="App-content">
        <h1>Welcome to ${{ values.component_id }}</h1>
        <p>${{ values.description }}</p>
      </main>
      <Footer />
    </div>
    {% endif %}
    {% if values.stateManagement == 'context' %}</AppProvider>{% endif %}
    {% if values.stateManagement == 'redux' %}</Provider>{% endif %}
  );
}

export default App;