import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import Users from "./Components/Users";
import ViewUser from "./Components/ViewUser";
import EditUser from "./Components/EditUser";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Login />} /> */}
          <Route path="/" element={<Users />} />
          <Route path="/view/:id" element={<ViewUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
