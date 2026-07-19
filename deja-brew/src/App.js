import React from "react";
import "./App.css";

import Navbar from "./components/nav";
import Menu from "./components/menu";
import Main from "./components/main";
import Footer from "./components/footer";
import Reservation from "./components/reservation";
import {BrowserRouter, Routes, Route} from "react-router-dom"

function App() {
  return (
    <div className="app">
      <Navbar />
      
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main/>}></Route>
          <Route path="/menu" element={<Menu/>}></Route>
          <Route path="/reservation" element={<Reservation/>}></Route>
        </Routes>
      </BrowserRouter>

      <Footer />
    </div>
  );
}

export default App;
