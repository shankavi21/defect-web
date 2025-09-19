import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Admin Components
import AddProject from "./components/Admin/AddProject";
import ViewProjects from "./components/Admin/ViewProjects";
import EditProject from "./components/Admin/EditProject";
import AddEmployee from "./components/Admin/AddEmployee";
import ViewEmployees from "./components/Admin/ViewEmployees";
import EditEmployee from "./components/Admin/EditEmployee";
import AssignProject from "./components/Admin/AssignProject";
import LiveLocation from "./components/Admin/LiveLocation";
import ViewAssignments from "./components/Admin/ViewAssignments";

// Employee Components
import EmployeeLogin from "./components/Employee/EmployeeLogin";
import EmployeeDashboard from "./components/Employee/EmployeeDashboard";

function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">
            Defect Tracker
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/add-project">Add Project</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/view-projects">View Projects</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/add-employee">Add Employee</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/view-employees">View Employees</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/assign-project">Assign Project</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/view-assignments">View Assignments</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/live-location">Live Location</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/employee-login">Employee Login</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Page Container */}
      <div className="container mt-4 p-4 rounded bg-light shadow-lg">
        <Routes>
          {/* Welcome Page with 4 Cards */}
          <Route
            path="/"
            element={
              <div className="container mt-5">
                {/* Heading */}
                <div className="text-center mb-5">
                  <h2 className="fw-bold">Welcome to Defect Tracker 🚀</h2>
                  <p className="text-muted">
                    Manage projects, employees, and assignments efficiently
                  </p>
                </div>

                {/* 4 Cards Dashboard */}
                <div className="row g-4">
                  {/* Projects Card */}
                  <div className="col-md-3 col-sm-6">
                    <div className="card shadow border-0 text-center p-4 h-100">
                      <h4 className="fw-bold mb-3">Projects</h4>
                      <p className="text-muted">
                        Manage and track all ongoing projects with ease.
                      </p>
                      <Link to="/view-projects" className="btn btn-primary mt-auto">
                        View Projects
                      </Link>
                    </div>
                  </div>

                  {/* Employees Card */}
                  <div className="col-md-3 col-sm-6">
                    <div className="card shadow border-0 text-center p-4 h-100">
                      <h4 className="fw-bold mb-3">Employees</h4>
                      <p className="text-muted">
                        Add and monitor employees in the system.
                      </p>
                      <Link to="/view-employees" className="btn btn-success mt-auto">
                        View Employees
                      </Link>
                    </div>
                  </div>

                  {/* Assignments Card */}
                  <div className="col-md-3 col-sm-6">
                    <div className="card shadow border-0 text-center p-4 h-100">
                      <h4 className="fw-bold mb-3">Assignments</h4>
                      <p className="text-muted">
                        Assign projects and track employee progress.
                      </p>
                      <Link to="/view-assignments" className="btn btn-warning mt-auto">
                        View Assignments
                      </Link>
                    </div>
                  </div>

                  {/* Employee Login Card */}
                  <div className="col-md-3 col-sm-6">
                    <div className="card shadow border-0 text-center p-4 h-100">
                      <h4 className="fw-bold mb-3">Employee Login</h4>
                      <p className="text-muted">
                        Secure login for employees to access their dashboard.
                      </p>
                      <Link to="/employee-login" className="btn btn-dark mt-auto">
                        Login
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            }
          />

          {/* Admin routes */}
          <Route path="/add-project" element={<AddProject />} />
          <Route path="/view-projects" element={<ViewProjects />} />
          <Route path="/edit-project/:id" element={<EditProject />} />
          <Route path="/add-employee" element={<AddEmployee />} />
          <Route path="/view-employees" element={<ViewEmployees />} />
          <Route path="/edit-employee/:id" element={<EditEmployee />} />
          <Route path="/assign-project" element={<AssignProject />} />
          <Route path="/view-assignments" element={<ViewAssignments />} />
          <Route path="/live-location" element={<LiveLocation />} />

          {/* Employee routes */}
          <Route path="/employee-login" element={<EmployeeLogin />} />
          <Route
            path="/employee-dashboard/:employeeId"
            element={<EmployeeDashboard />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
