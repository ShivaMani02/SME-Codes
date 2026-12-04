import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./style.css";
import App from "./App.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import UseStateExample from "./UseStateExample.jsx";
import { Event } from "./Event.jsx";
import { Conditionals } from "./Conditionals.jsx";
import Form from "./Form.jsx";
import FetchAPI from "./FetchAPI.jsx";
import ContextAPI, { UserContext } from "./ContextAPI.jsx";
import PageNotFound from "./PageNotFound.jsx";

const user = { name: "Shivansh", role: "Admin", amount: 1000 };

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
    <UserContext.Provider value={user}>
        <Navbar />
    </UserContext.Provider>
      
      <main className="container">
        <Routes>
          <Route path="/" element={<Conditionals />} />
          <Route path="/use-state" element={<UseStateExample />} />
          <Route path="/event" element={<Event />} />
          <Route path="/form" element={<Form />} />
          <Route path="/fetch-api" element={<FetchAPI />} />
          <Route
            path="/app/:number"
            element={<App title="Iphone" desc="Phone Iphone 16" price="100000" />}
          />
          <Route path="context" element={<ContextAPI />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <UserContext.Provider value={user}>
          <Footer />
      </UserContext.Provider>
      
    </BrowserRouter>
  </StrictMode>
);
