import React from "react";
import {Routes,Route} from "react-router-dom";
import Home from "../pages/Home";
import Audio from "../pages/Audio"

export default function AppRoutes() {
    return(
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/audio" element={<Audio />}/>
        </Routes>
    );
}