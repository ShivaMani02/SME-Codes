import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BooksPage from "./pages/BooksPage";
import AuthorsPage from "./pages/AuthorsPage";
import StudentsPage from "./pages/StudentsPage";
import IssuedPage from "./pages/IssuedPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container pb-5">
        <Routes>
          <Route path="/" element={<BooksPage />} />
          <Route path="/authors" element={<AuthorsPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/issued" element={<IssuedPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
