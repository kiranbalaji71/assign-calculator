import { useState } from "react";
import "./App.css";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  const handleCalculate = () => {
    if (!expression.trim()) {
      setResult("Error");
      return;
    }

    try {
      // Allow only mathematical expressions.
      if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        setResult("Error");
        return;
      }

      const answer = Function(`"use strict"; return (${expression})`)();

      setResult(String(answer));
    } catch {
      setResult("Error");
    }
  };

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "C",
    "0",
    "=",
    "+",
  ];

  return (
    <main className="calculator">
      <h1>React Calculator</h1>

      <input
        type="text"
        value={expression}
        onChange={(e) => setExpression(e.target.value)}
        aria-label="Calculator input"
      />
      <div className="result">{result !== "" && result}</div>
      <section className="calculator-buttons">
        {buttons.map((button) => (
          <button
            key={button}
            type="button"
            onClick={() => {
              if (button === "C") {
                handleClear();
              } else if (button === "=") {
                handleCalculate();
              } else {
                handleClick(button);
              }
            }}
          >
            {button}
          </button>
        ))}
      </section>
    </main>
  );
}

export default App;
