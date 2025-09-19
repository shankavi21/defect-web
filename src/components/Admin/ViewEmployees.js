import React, { useEffect, useState } from "react";
import { db } from "../../firebase/config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function ViewEmployees() {
  const [emps, setEmps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmps = async () => {
      const querySnapshot = await getDocs(collection(db, "employees"));
      setEmps(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchEmps();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await deleteDoc(doc(db, "employees", id));
      setEmps(emps.filter(e => e.id !== id));
    }
  };

  return (
    <div className="container mt-4">
      <h3>Employees</h3>
      <table className="table table-hover shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>DOB</th>
            <th>Phone</th>
            <th>Access Code</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {emps.map((e) => (
            <tr key={e.id}>
              <td>{e.employeeId || e.id}</td>
              <td>{e.name}</td>
              <td>{e.address}</td>
              <td>{e.dob}</td>
              <td>{e.phone}</td>
              <td>{e.accessCode || "N/A"}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => navigate(`/edit-employee/${e.id}`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(e.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewEmployees;
