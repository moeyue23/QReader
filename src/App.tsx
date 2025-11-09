import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import NavBar from "./components/navBar";
import Home from "./pages/home";
import About from "./pages/about";

function App() {
  return (
    <Router>
     <div className="flex flex-col min-h-screen">
      <NavBar/>
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
     </div>
    </Router>
  )
}

export default App;
