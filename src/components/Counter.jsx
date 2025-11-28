import { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(1);

  function incrementa() {
    setCounter((current) => current + 1);
  }

  return (
    <div className="container">
      <h2>{counter}</h2>
      <button onClick={incrementa}>Incrementa</button>
    </div>
  );
}
