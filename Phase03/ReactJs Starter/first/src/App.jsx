import Desc from "./Desc";

function App({ title, desc, price = 0 }) {
  const handleClick = () => {
    console.log(`${title} clicked!`);
  };

  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="card-desc">{desc}</p>
      <p className="card-price">Price: ₹{price}</p>
      <Desc onAction={handleClick} />
    </article>
  );
}

export default App;
