import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Setup from "../pages/Setup";
import Interview from "../pages/Interview";
import Result from "../pages/Result";
import Resume from "../pages/Resume";
import Login from "../pages/Login";

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/setup" element={<Setup />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/result" element={<Result />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default AppRouter;