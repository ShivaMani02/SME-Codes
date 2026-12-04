import { useContext } from "react";
import { UserContext } from "./ContextAPI.jsx";

const Footer = () => {
  const user = useContext(UserContext);
  return (
    
    <footer className="footer">
      <p>Copyright © 2024 Shivansh Vasu. All rights reserved.</p>
      <p>{user.name} Amount: ${user.amount}</p>
    </footer>
  );
};

export default Footer;
