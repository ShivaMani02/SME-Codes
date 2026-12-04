import { createContext, useContext, useState } from "react";

// 1. Create Context (with a default value)
export const UserContext = createContext({ name: "Shivansh", role: "Admin", amount: 1000 });


function Dashboard() {
  return <Profile />;
}

function Profile() {
  return <UserDetails />;
}

// 3. Read Context with useContext()
function UserDetails() {
  const user = useContext(UserContext);

  return (
    <div className="example-block">
      <h3>1. User Context</h3>
      <img src="https://i.ibb.co/yv3swLV/i6f-ROrw-L514-maxresdefault.jpg" alt="User Avatar" />
      <p>
        Hello, <strong>{user.name}</strong> ({user.role}) - Balance: ${user.amount.toFixed(2)}
      </p>
    </div>
  );
}

export default function ContextAPI() {
  const [user, setUser] = useState({ name: "Shivansh", role: "Admin", amount: 1000 });

  const updateUser = () => {
    setUser((prevUser) => ({
      ...prevUser,
      amount: prevUser.amount + 100,
    }));
  };

  return (
    <UserContext.Provider value={user}>
      <section className="example-section">
        <h2>🧩 Context API Example</h2>
        <Dashboard />
        <button onClick={updateUser} className="update-button">
          Add $100 to Balance
        </button>
      </section>
    </UserContext.Provider>
  );
}   
