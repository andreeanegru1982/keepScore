import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScoreBoard } from "./Features/ScoreBoard/ScoreBoard";
import { Navigation } from "./Features/Nav/Navigation";

import './App.css';

export function App() {
  return (
    <BrowserRouter>
    <Navigation />
      <Routes>
        <Route path="/" element={<h1>Homepage</h1>}></Route>
        <Route path="score" element={< ScoreBoard/>}></Route>
        <Route path="*" element={<h1>404 Not Found</h1>}></Route>


      </Routes>
    </BrowserRouter>
  )
    
}
