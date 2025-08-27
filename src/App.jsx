import "./App.css";
import Home from "./component/Home";
import Login from "./component/Login";
import Signup from "./component/Signup";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <h1 className="relative container mx-auto p-6">
          <Link to="/signup">Crime Reporting</Link>
        </h1>

        <Routes>
          
          <Route path="/" element={<Navigate to="/signup" replace />} />
          
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;