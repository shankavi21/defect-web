// src/routes.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddProject from "./components/Admin/AddProject";
import ViewProjects from "./components/Admin/ViewProjects";
import AddEmployee from "./components/Admin/AddEmployee";
import ViewEmployees from "./components/Admin/ViewEmployees";
import AssignProject from "./components/Admin/AssignProject";
import EmployeeLogin from "./components/Employee/EmployeeLogin";
import EmployeeDashboard from "./components/Employee/EmployeeDashboard";

import LiveLocation from "./components/Admin/LiveLocation";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<h1>Defect Tracker - Welcome</h1>} />
        <Route path="/add-project" element={<AddProject />} />
        <Route path="/view-projects" element={<ViewProjects />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/view-employees" element={<ViewEmployees />} />
        <Route path="/assign-project" element={<AssignProject />} />
        <Route path="/employee-login" element={<EmployeeLogin />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        <Route path="/live-location" element={<LiveLocation />} />
      </Routes>
    </Router>
  );
}

export default AppRoutes;
