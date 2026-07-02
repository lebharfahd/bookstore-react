// FILE: App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Bookstore from "./Bookstore";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <nav style={{ marginBottom: 20 }}>
          <Link to="/" style={{ marginRight: 15 }}>Home</Link>
          <Link to="/bookstore">Bookstore</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bookstore" element={<Bookstore />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;






