import "./App.css";
import Home from "./component/Home";
import Login from "./component/Login";
import { BrowserRouter, Routes, Route,  Link  } from "react-router-dom";
import Signup from "./component/Signup";
import img from "./component/crime.jpg"
function App() {
  return (
    <>
     <BrowserRouter>
     <h1 className="relative container mx-auto p-6">
      <img src={img} alt="" />
          <Link to="/">Crime Reporting</Link>
        </h1>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;