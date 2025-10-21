import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DTIpage01 from "./pages/DTIpage01.jsx";
import DTIpage02 from "./pages/DTIpage02.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function () {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path ="/dtipage01" element ={<DTIpage01/>} />
          <Route path ="/dtipage02" element ={<DTIpage02/>} />
          <Route path ="*" element ={<NotFound/>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
