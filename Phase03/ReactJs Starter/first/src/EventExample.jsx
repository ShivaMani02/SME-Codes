import { useState } from "react";

function EventExample() {
  const [name, setName] = useState("");

  const handleClick = () => {
    alert(`Hello, ${name || "World"}!`);
  };

  const handleChange = (e) => {
    setName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted with name:", name);
    alert(`Form submitted! Name: ${name}`);
  };

  return (
    <section className="example-section">
      <h2>⚡ Events Example</h2>

      <form onSubmit={handleSubmit} className="form-container">
        <div className="form-group">
          <label htmlFor="event-name">Enter your name</label>
          <input
            id="event-name"
            type="text"
            value={name}
            onChange={handleChange}
            placeholder="Type here..."
          />
        </div>

        <div className="btn-group">
          <button type="button" className="btn-secondary" onClick={handleClick}>
            Say Hello (onClick)
          </button>
          <button type="submit">Submit Form (onSubmit)</button>
        </div>
      </form>

      <p className="status-text">
        You typed: <strong>{name || "..."}</strong>
      </p>
    </section>
  );
}

export default EventExample;
