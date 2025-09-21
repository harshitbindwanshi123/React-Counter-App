import React, { useState } from "react";
import "./CounterApp.css";

function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>Counter App</h1>
      <h2 className="count">{count}</h2>

      <div className="button-group">
        <button className="btn increment" onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <button className="btn decrement" onClick={() => setCount(count - 1)}>
          Decrement
        </button>
        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterApp;
