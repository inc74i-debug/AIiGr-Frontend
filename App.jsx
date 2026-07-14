import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Scan from "./Scan";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/scan" element={<Scan />} />
    </Routes>
  );
}
