import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase/config";
import { collection, query, where, getDocs } from "firebase/firestore";

function EmployeeDashboard() {
  const { employeeId } = useParams();
  const [assignedProjects, setAssignedProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(
          collection(db, "assignments"),
          where("employeeId", "==", employeeId)
        );
        const querySnapshot = await getDocs(q);
        const projects = [];
        for (let doc of querySnapshot.docs) {
          projects.push(doc.data());
        }
        setAssignedProjects(projects);
      } catch (error) {
        console.error("Error fetching projects: ", error);
      }
    };

    fetchProjects();
  }, [employeeId]);

  return (
    <div className="container mt-4">
      <h3>Employee Dashboard</h3>
      <h5>Employee ID: {employeeId}</h5>
      <hr />
      <h5>Assigned Projects:</h5>
      {assignedProjects.length === 0 ? (
        <p>No projects assigned yet.</p>
      ) : (
        <ul className="list-group">
          {assignedProjects.map((proj, idx) => (
            <li key={idx} className="list-group-item">
              <strong>Project ID:</strong> {proj.projectId} <br />
              <strong>Role:</strong> {proj.role}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default EmployeeDashboard;
