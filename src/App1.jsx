import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import '@ant-design/v5-patch-for-react-19';

import 'antd/dist/reset.css'; // For AntD v5 reset
import { Routes ,Route} from "react-router-dom";
import Home from "./MaterialUI/Pages/Home";
import About from "./MaterialUI/Pages/About";




function App() {
 

  return (
    <>
    <Routes>
      <Route path="/"  element={<Home/>}/>
      <Route path="/about" element={<About/>}/>

    </Routes>



    </>
  );
}

export default App;
