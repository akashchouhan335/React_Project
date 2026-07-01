import React from "react";
import { Link, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Agents from "./pages/Agents";
import Project from "./pages/Project";

const App = () => {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Agents" element={<Agents />} />
        <Route path="/Project" element={<Project />} />
      </Routes>
    </div>
  );
};

export default App;
