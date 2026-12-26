import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home";
import { Navbar } from "./components/Navbar";
import { Standings } from "./pages/Standings";
import { Races } from "./pages/Races";
import RaceResults from "./components/Tables/RaceResults";

export function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/standings" element={<Standings />}></Route>
        <Route path="/races" element={<Races />}></Route>
        <Route path="/races/:season/:round" element={<RaceResults />} />
      </Routes>
    </>
  );
}
