import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="App-footer">
      <p>&copy; {new Date().getFullYear()} ${{ values.component_id }}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;