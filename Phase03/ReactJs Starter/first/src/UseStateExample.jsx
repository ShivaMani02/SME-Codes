import { useState } from "react";

function UseStateExample() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section className="example-section">
      <h2>🔢 useState Examples</h2>

      {/* Counter */}
      <div className="example-block">
        <h3>
          Counter: <span className="badge">{count}</span>
        </h3>
        <div className="btn-group">
          <button type="button" onClick={() => setCount((prev) => prev + 1)}>
            Increment
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setCount((prev) => prev - 1)}
          >
            Decrement
          </button>
          <button
            type="button"
            className="btn-outline"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Toggle */}
      <div className="example-block">
        <h3>Toggle Visibility</h3>
        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
        >
          {isVisible ? "Hide" : "Show"} Text
        </button>
        {isVisible && (
          <p className="status-text">👋 Hello! I am visible right now.</p>
        )}
      </div>
    </section>
  );
}

export default UseStateExample;
