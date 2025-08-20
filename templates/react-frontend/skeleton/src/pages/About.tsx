import React from 'react';

const About: React.FC = () => {
  return (
    <div className="about-page">
      <h1>About ${{ values.component_id }}</h1>
      <p>This is a React application created using the Backstage Scaffolder.</p>
      <p>${{ values.description }}</p>
      
      <h2>Technical Details</h2>
      <ul>
        <li><strong>Framework:</strong> React with TypeScript</li>
        {% if values.routing %}<li><strong>Routing:</strong> React Router</li>{% endif %}
        {% if values.stateManagement != 'none' %}<li><strong>State Management:</strong> {{ values.stateManagement }}</li>{% endif %}
        <li><strong>Owner:</strong> {{ values.owner }}</li>
      </ul>
    </div>
  );
};

export default About;