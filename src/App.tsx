import React, { useState } from 'react';
import Button from './Button';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Привет, София!</h1>
      <p>Я научилась настраивать Webpack! 🚀</p>
      <p>Счётчик: {count}</p>
      <Button 
        text="Нажми меня!" 
        onClick={() => setCount(count + 1)} 
      />
    </div>
  );
}

export default App;