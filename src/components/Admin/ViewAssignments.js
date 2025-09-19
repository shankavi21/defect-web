// src/components/Admin/ViewAssignments.js
import React, { useEffect, useState } from "react";
import { db } from "../../firebase/config";
import { collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";

function ViewAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);

  // Fetch assignments, projects, employees
  useEffect(() => {
    const fetchData = async () => {
      const assignSnap = await getDocs(collection(db, "assignments"));
      setAssignments(assignSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      const projSnap = await getDocs(collection(db, "projects"));
      setProjects(projSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      const empSnap = await getDocs(collection(db, "employees"));
      setEmployees(empSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchData();
  }, []);

  const padProjectId = (id) => `P${id.toString().padStart(4, "0")}`;
  const padEmployeeId = (id) => `E${id.toString().padStart(3, "0")}`;

  // Delete assignment
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      await deleteDoc(doc(db, "assignments", id));
      setAssignments(assignments.filter(a => a.id !== id));
    }
  };

  // Start editing
  const handleEdit = (assignment) => {
    setEditing(assignment);
  };

  // Save edited assignment
  const handleSave = async () => {
    if (!editing.projectId || !editing.employeeId || !editing.role) {
      alert("Please select Project, Employee and Role");
      return;
    }

    const proj = projects.find(p => p.id === editing.projectId);
    const emp = employees.find(e => e.id === editing.employeeId);

    const updatedAssignment = {
      projectId: proj.id,
      projectName: proj.projectName,
      description: proj.description,
      duration: proj.duration,
      employeeId: emp.id,
      employeeName: emp.name,
      role: editing.role
    };

    await updateDoc(doc(db, "assignments", editing.id), updatedAssignment);

    setAssignments(assignments.map(a => a.id === editing.id ? updatedAssignment : a));
    setEditing(null);
    alert("✅ Assignment updated!");
  };

  return (
    <div className="container mt-4">
      <h3>View Assignments</h3>
      <table className="table table-bordered shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Employee ID</th>
            <th>Employee Name</th>
            <th>Project ID</th>
            <th>Project Name</th>
            <th>Description</th>
            <th>Duration</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map(a => (
            <tr key={a.id}>
              {/* Employee */}
              <td>
                {editing && editing.id === a.id ? (
                  <select
                    className="form-select"
                    value={editing.employeeId}
                    onChange={e => setEditing({...editing, employeeId: e.target.value})}
                  >
                    <option value="">Select Employee</option>
                    {employees.map(e => (
                      <option key={e.id} value={e.id}>{padEmployeeId(e.id)}</option>
                    ))}
                  </select>
                ) : (
                  padEmployeeId(a.employeeId)
                )}
              </td>
              <td>{editing && editing.id === a.id ? (
                  employees.find(e => e.id === editing.employeeId)?.name || ""
                ) : a.employeeName}</td>

              {/* Project */}
              <td>
                {editing && editing.id === a.id ? (
                  <select
                    className="form-select"
                    value={editing.projectId}
                    onChange={e => setEditing({...editing, projectId: e.target.value})}
                  >
                    <option value="">Select Project</option>
                    {projects.map(p => (
                      <option key={p.id} value={p.id}>{padProjectId(p.id)}</option>
                    ))}
                  </select>
                ) : (
                  padProjectId(a.projectId)
                )}
              </td>
              <td>{editing && editing.id === a.id ? (
                  projects.find(p => p.id === editing.projectId)?.projectName || ""
                ) : a.projectName}</td>
              <td>{editing && editing.id === a.id ? (
                  projects.find(p => p.id === editing.projectId)?.description || ""
                ) : a.description}</td>
              <td>{editing && editing.id === a.id ? (
                  projects.find(p => p.id === editing.projectId)?.duration || ""
                ) : a.duration}</td>

              {/* Role */}
              <td>
                {editing && editing.id === a.id ? (
                  <select
                    className="form-select"
                    value={editing.role}
                    onChange={e => setEditing({...editing, role: e.target.value})}
                  >
                    <option value="">Select Role</option>
                    <option>Backend Developer</option>
                    <option>Frontend Developer</option>
                    <option>Full Stack Developer</option>
                  </select>
                ) : (
                  a.role
                )}
              </td>

              {/* Action */}
              <td>
                {editing && editing.id === a.id ? (
                  <button className="btn btn-success btn-sm me-2" onClick={handleSave}>Save</button>
                ) : (
                  <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(a)}>Edit</button>
                )}
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewAssignments;
