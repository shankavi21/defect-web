import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../../firebase/config";
import { doc, getDoc, updateDoc } from "firebase/firestore";

function EditEmployee() {
  const { id } = useParams(); // id from route
  const navigate = useNavigate();

  const [emp, setEmp] = useState({
    employeeId: "",
    name: "",
    address: "",
    dob: "",
    phone: "",
    accessCode: ""
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const docRef = doc(db, "employees", id);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setEmp(snap.data());
        } else {
          alert("Employee not found");
        }
      } catch (error) {
        console.error("Error fetching employee:", error);
      }
    };
    loadData();
  }, [id]);

  const handleSave = async () => {
    if (!emp.employeeId || !emp.name || !emp.address || !emp.dob || !emp.phone || !emp.accessCode) {
      alert("Please fill all fields");
      return;
    }

    try {
      await updateDoc(doc(db, "employees", id), emp);
      alert("✅ Employee Updated!");
      navigate("/view-employees");
    } catch (error) {
      console.error("Error updating employee:", error);
      alert("Error updating employee. Check console.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Edit Employee</h3>
      <div className="card p-3 shadow-sm">
        <input className="form-control mb-2" placeholder="Employee ID" value={emp.employeeId} onChange={e => setEmp({ ...emp, employeeId: e.target.value })} />
        <input className="form-control mb-2" placeholder="Name" value={emp.name} onChange={e => setEmp({ ...emp, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Address" value={emp.address} onChange={e => setEmp({ ...emp, address: e.target.value })} />
        <input className="form-control mb-2" type="date" value={emp.dob} onChange={e => setEmp({ ...emp, dob: e.target.value })} />
        <input className="form-control mb-2" placeholder="Phone" value={emp.phone} onChange={e => setEmp({ ...emp, phone: e.target.value })} />
        <input className="form-control mb-2" placeholder="Access Code" value={emp.accessCode} onChange={e => setEmp({ ...emp, accessCode: e.target.value })} />
        <button className="btn btn-success" onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}

export default EditEmployee;
