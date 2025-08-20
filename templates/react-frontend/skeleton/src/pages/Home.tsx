import React from 'react';
{% if values.stateManagement == 'redux' %}
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { increment } from '../store/counterSlice';
{% endif %}
{% if values.stateManagement == 'context' %}
import { useAppContext } from '../context/AppContext';
{% endif %}

const Home: React.FC = () => {
  {% if values.stateManagement == 'redux' %}
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  {% endif %}
  {% if values.stateManagement == 'context' %}
  const { count, incrementCount } = useAppContext();
  {% endif %}

  return (
    <div className="home-page">
      <h1>Welcome to ${{ values.component_id }}</h1>
      <p>${{ values.description }}</p>
      
      {% if values.stateManagement != 'none' %}
      <div className="counter-section">
        <h2>Counter Example</h2>
        <p>Current count: {count}</p>
        <button 
          onClick={() => {
            {% if values.stateManagement == 'redux' %}dispatch(increment()){% endif %}
            {% if values.stateManagement == 'context' %}incrementCount(){% endif %}
          }}
        >
          Increment
        </button>
      </div>
      {% endif %}
    </div>
  );
};

export default Home;