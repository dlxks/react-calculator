import React, { useState } from 'react';
import { evaluate } from 'mathjs';
import Display from './components/Display';
import ButtonPanel from './components/ButtonPanel';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleButtonClick = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('');
    } else if (value === '=') {
      try {
        const evalResult = evaluate(input);
        setResult(evalResult.toString());
      } catch {
        setResult('Error');
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  return (
    <div className="calculator">
      <h2>React Calculator</h2>
      <Display input={input} result={result} />
      <ButtonPanel onButtonClick={handleButtonClick} />
    </div>
  );
}

export default App;
