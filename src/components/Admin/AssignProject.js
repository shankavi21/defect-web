import React, { useEffect, useState } from "react";
import { db } from "../../firebase/config";
import { collection, getDocs, addDoc } from "firebase/firestore";

function AssignProject() {
  const [projects, setProjects] = useState([]);
  const [emps, setEmps] = useState([]);
  const [assignment, setAssignment] = useState({ projectId:"", employeeId:"", role:"" });
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const projSnap = await getDocs(collection(db, "projects"));
      setProjects(projSnap.docs.map(d => ({ id: d.id, ...d.data() })));

      const empSnap = await getDocs(collection(db, "employees"));
      setEmps(empSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    loadData();
  }, []);

  const handleAssign = async () => {
    if(!assignment.projectId || !assignment.employeeId || !assignment.role){
      alert("Please select all fields");
      return;
    }

    // Store full info in assignment
    const newAssignment = {
      projectId: selectedProject.id,
      projectName: selectedProject.projectName,
      description: selectedProject.description,
      duration: selectedProject.duration,
      employeeId: selectedEmployee.id,
      employeeName: selectedEmployee.name,
      role: assignment.role
    };

    await addDoc(collection(db, "assignments"), newAssignment);
    alert("✅ Project Assigned!");
    
    // Reset form
    setAssignment({ projectId:"", employeeId:"", role:"" });
    setSelectedProject(null);
    setSelectedEmployee(null);
  };

  const handleProjectChange = (e) => {
    const projectId = e.target.value;
    setAssignment({...assignment, projectId});
    const proj = projects.find(p => p.id === projectId);
    setSelectedProject(proj || null);
  };

  const handleEmployeeChange = (e) => {
    const employeeId = e.target.value;
    setAssignment({...assignment, employeeId});
    const emp = emps.find(e => e.id === employeeId);
    setSelectedEmployee(emp || null);
  };

  return (
    <div className="container mt-4">
      <h3>Assign Project</h3>
      <div className="card p-3 shadow-sm">
        <select className="form-select mb-2" onChange={handleProjectChange} value={assignment.projectId}>
          <option value="">Select Project</option>
          {projects.map(p=> <option key={p.id} value={p.id}>{p.projectName}</option>)}
        </select>

        {selectedProject && (
          <div className="mb-2">
            <p><strong>Description:</strong> {selectedProject.description}</p>
            <p><strong>Duration:</strong> {selectedProject.duration}</p>
          </div>
        )}

        <select className="form-select mb-2" onChange={handleEmployeeChange} value={assignment.employeeId}>
          <option value="">Select Employee</option>
          {emps.map(e=> <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>

        <select className="form-select mb-2" onChange={e=>setAssignment({...assignment,role:e.target.value})} value={assignment.role}>
          <option value="">Select Role</option>
          <option>Backend Developer</option>
          <option>Frontend Developer</option>
          <option>Full Stack Developer</option>
        </select>

        <button className="btn btn-primary" onClick={handleAssign}>Assign</button>
      </div>
    </div>
  );
}

export default AssignProject;
