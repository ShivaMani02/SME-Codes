import { useParams, useNavigate } from "react-router";
import Desc from "./Desc";

function App({ title, desc, price = 0 }) {
  const navigate = useNavigate();
  const { number } = useParams();
  const capitalName = number ? number.toUpperCase() : "";

  const handleClick = () => {
    console.log(`${title} clicked!`);
    navigate("/form");
  };

  return (
    <article className="card">
      {capitalName && (
        <span className="badge card-greeting">Hello! {capitalName}</span>
      )}
      <h3>{title}</h3>
      <p className="card-desc">{desc}</p>
      <p className="card-price">Price: ₹{price}</p>
      <Desc onAction={handleClick} />
    </article>
  );
}

export default App;
