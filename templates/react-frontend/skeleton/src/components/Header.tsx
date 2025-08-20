import React from 'react';
{% if values.routing %}
import { Link } from 'react-router-dom';
{% endif %}

const Header: React.FC = () => {
  return (
    <header className="App-header">
      <div className="logo">${{ values.component_id }}</div>
      <nav>
        {% if values.routing %}
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
        {% else %}
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
        </ul>
        {% endif %}
      </nav>
    </header>
  );
};

export default Header;