import React, { useState } from "react";
import { db } from "../../firebase/config";
import { collection, addDoc } from "firebase/firestore";

function AddEmployee() {
  const [emp, setEmp] = useState({ employeeId: "", name: "", address: "", dob: "", phone: "" });

  const generateAccessCode = (phone) => {
    // Example: take last 4 digits of phone + random 2 digits
    const last4 = phone.slice(-4);
    const random2 = Math.floor(Math.random() * 90 + 10); // 10-99
    return `${last4}${random2}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!emp.employeeId || !emp.name || !emp.address || !emp.dob || !emp.phone) {
      alert("Please fill all fields");
      return;
    }

    const accessCode = generateAccessCode(emp.phone);

    try {
      await addDoc(collection(db, "employees"), {
        ...emp,
        accessCode
      });
      alert(`✅ Employee Added! Access Code: ${accessCode}`);
      setEmp({ employeeId: "", name: "", address: "", dob: "", phone: "" });
    } catch (error) {
      console.error("Error adding employee:", error);
      alert("Error adding employee. Check console.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Add Employee</h3>
      <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
        <input
          className="form-control mb-2"
          placeholder="Employee ID"
          value={emp.employeeId}
          onChange={e => setEmp({ ...emp, employeeId: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={emp.name}
          onChange={e => setEmp({ ...emp, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Address"
          value={emp.address}
          onChange={e => setEmp({ ...emp, address: e.target.value })}
        />
        <input
          className="form-control mb-2"
          type="date"
          value={emp.dob}
          onChange={e => setEmp({ ...emp, dob: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Phone"
          value={emp.phone}
          onChange={e => setEmp({ ...emp, phone: e.target.value })}
        />
        <button type="submit" className="btn btn-primary">Add Employee</button>
      </form>
    </div>
  );
}

export default AddEmployee;
