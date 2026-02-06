import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Filmography from "./pages/Filmography";
import Skills from "./pages/Skills";
import About from "./pages/About";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filmography" element={<Filmography />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
      </Routes>
    </>
  );
};

export default App;
