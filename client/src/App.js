import logo from './logo.svg';
import './App.css';
import { Routes, Route } from "react-router-dom"
import Dashboard from './components/Dashboard';
import Navbarr from './components/Navbarr';
import Shop from './components/Shop';
import React from 'react';

function App() {
  return (
    <div className="App">
      <Navbarr/>
       <Routes>
        <Route path="/" element={ <Shop/> } />
        <Route path="/Dashbord" element={ <Dashboard/> } />
      
      </Routes>



      </div>
 
  );
}

export default App;
