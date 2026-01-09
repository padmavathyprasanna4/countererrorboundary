import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  if (count === 5) {
    throw new Error("Counter reached 5");
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default Counter;
