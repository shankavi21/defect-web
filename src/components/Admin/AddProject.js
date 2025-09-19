import React, { useState } from "react";
import { db } from "../../firebase/config";
import { collection, addDoc } from "firebase/firestore";

function AddProject() {
  const [project, setProject] = useState({
    projectId: "",
    projectName: "",
    description: "",
    duration: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!project.projectId || !project.projectName || !project.description || !project.duration) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "projects"), {
        ...project,
        createdAt: new Date()
      });
      alert("✅ Project Added!");
      setProject({ projectId: "", projectName: "", description: "", duration: "" });
    } catch (error) {
      console.error("Error adding project:", error);
      alert("Error adding project. Check console.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Add Project</h3>
      <form onSubmit={handleSubmit} className="card p-3 shadow-sm">
        <input className="form-control mb-2" placeholder="Project ID" value={project.projectId} onChange={e => setProject({ ...project, projectId: e.target.value })} />
        <input className="form-control mb-2" placeholder="Project Name" value={project.projectName} onChange={e => setProject({ ...project, projectName: e.target.value })} />
        <textarea className="form-control mb-2" placeholder="Description" value={project.description} onChange={e => setProject({ ...project, description: e.target.value })}></textarea>
        <input className="form-control mb-2" placeholder="Duration" value={project.duration} onChange={e => setProject({ ...project, duration: e.target.value })} />
        <button type="submit" className="btn btn-primary">Add Project</button>
      </form>
    </div>
  );
}

export default AddProject;
