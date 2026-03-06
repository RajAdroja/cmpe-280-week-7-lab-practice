import { useState } from "react";

export default function CounterWithReset() {
  const [count, setCount] = useState(0);
  const min = 0;
  const max = 10;

  return (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        alignItems: "center",
        padding: "1rem",
        border: "1px solid #ccc",
        borderRadius: "8px",
        width: "fit-content",
      }}
    >
      <button
        onClick={() => setCount(count - 1)}
        disabled={count <= min}
        style={{
          padding: "0.5rem 1rem",
          cursor: count <= min ? "not-allowed" : "pointer",
        }}
      >
        -1
      </button>

      <span
        aria-live="polite"
        style={{
          fontSize: "1.2rem",
          fontWeight: "bold",
          minWidth: "80px",
          textAlign: "center",
        }}
      >
        Count: {count}
      </span>

      <button
        onClick={() => setCount(count + 1)}
        disabled={count >= max}
        style={{
          padding: "0.5rem 1rem",
          cursor: count >= max ? "not-allowed" : "pointer",
        }}
      >
        +1
      </button>

      <button
        onClick={() => setCount(0)}
        style={{
          padding: "0.5rem 1rem",
          marginLeft: "1rem",
          backgroundColor: "#f44336",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Reset
      </button>
    </div>
  );
}
