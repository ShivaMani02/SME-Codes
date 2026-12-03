import { useState } from "react";

const students = [
  { id: 1, name: "Shivansh" },
  { id: 2, name: "Atul" },
  { id: 3, name: "Raj" },
];

export const Conditionals = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section className="example-section">
      <h2>🔀 Conditionals &amp; Lists</h2>

      {/* Ternary operator */}
      <div className="example-block">
        <h3>Ternary: {isVisible ? "🌙 Dark" : "☀️ Light"}</h3>
        <button
          type="button"
          onClick={() => setIsVisible((prev) => !prev)}
        >
          Toggle Theme
        </button>
      </div>

      {/* Short-circuit (&&) */}
      <div className="example-block">
        <h3>Short-circuit (&amp;&amp;)</h3>
        {isVisible && (
          <p className="status-text">✅ This shows only when Dark mode is ON</p>
        )}
      </div>

      {/* Rendering a list with .map() */}
      <div className="example-block">
        <h3>List Rendering (.map)</h3>
        <ul className="student-list">
          {students.map((student) => (
            <li key={student.id}>{student.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
