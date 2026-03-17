import { useState } from "react";

function Contador() {
  const [count, setCount] = useState(0);

  function incrementar() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>Contador: {count}</h2>
      <button onClick={incrementar}>
        Clique aqui
      </button>
    </div>
  );
}

export default Contador;