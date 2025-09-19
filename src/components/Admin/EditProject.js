import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../../firebase/config";
import { doc, getDoc, updateDoc } from "firebase/firestore";

function EditProject() {
  const { id } = useParams(); // id from route
  const navigate = useNavigate();

  const [project, setProject] = useState({
    projectId: "",
    projectName: "",
    description: "",
    duration: ""
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const docRef = doc(db, "projects", id);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          setProject(snap.data());
        } else {
          alert("Project not found");
        }
      } catch (error) {
        console.error("Error fetching project:", error);
      }
    };
    loadData();
  }, [id]);

  const handleSave = async () => {
    if (!project.projectId || !project.projectName || !project.description || !project.duration) {
      alert("Please fill all fields");
      return;
    }

    try {
      await updateDoc(doc(db, "projects", id), project);
      alert("✅ Project Updated!");
      navigate("/view-projects");
    } catch (error) {
      console.error("Error updating project:", error);
      alert("Error updating project. Check console.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Edit Project</h3>
      <div className="card p-3 shadow-sm">
        <input className="form-control mb-2" placeholder="Project ID" value={project.projectId} onChange={e => setProject({ ...project, projectId: e.target.value })} />
        <input className="form-control mb-2" placeholder="Project Name" value={project.projectName} onChange={e => setProject({ ...project, projectName: e.target.value })} />
        <textarea className="form-control mb-2" placeholder="Description" value={project.description} onChange={e => setProject({ ...project, description: e.target.value })}></textarea>
        <input className="form-control mb-2" placeholder="Duration" value={project.duration} onChange={e => setProject({ ...project, duration: e.target.value })} />
        <button className="btn btn-success" onClick={handleSave}>Save</button>
      </div>
    </div>
  );
}

export default EditProject;
