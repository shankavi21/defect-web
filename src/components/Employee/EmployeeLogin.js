import React, { useState } from "react";
import { db } from "../../firebase/config";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function EmployeeLogin() {
  const [employeeId, setEmployeeId] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!employeeId || !accessCode) {
      alert("Please enter Employee ID and Access Code");
      return;
    }

    try {
      const q = query(
        collection(db, "employees"),
        where("employeeId", "==", employeeId),
        where("accessCode", "==", accessCode)
      );
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        navigate(`/employee-dashboard/${employeeId}`);
      } else {
        alert("Invalid Employee ID or Access Code");
      }
    } catch (error) {
      console.error("Login error: ", error);
      alert("Error logging in. Check console.");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-4">Employee Login</h3>
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Employee ID</label>
          <input
            type="text"
            className="form-control"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="Enter Employee ID"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Access Code</label>
          <input
            type="password"
            className="form-control"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            placeholder="Enter Access Code"
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
}

export default EmployeeLogin;
