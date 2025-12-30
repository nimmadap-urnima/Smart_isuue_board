import { useState } from "react";
import { addDoc, collection, serverTimestamp, getDocs } from "firebase/firestore";
import { auth, db } from "./firebase";

export default function CreateIssue() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [assignedTo, setAssignedTo] = useState("");
  const [warning, setWarning] = useState("");

  const handleCreate = async () => {
    if (!title || !description) {
      alert("Title and description are required");
      return;
    }

    try {
      // Check for similar issues
      const snapshot = await getDocs(collection(db, "issues"));
      const isSimilar = snapshot.docs.some((doc) =>
        doc.data().title.toLowerCase().includes(title.toLowerCase())
      );

      if (isSimilar) {
        setWarning("A similar issue already exists. You may continue if needed.");
      } else {
        setWarning("");
      }

      // Add new issue
      await addDoc(collection(db, "issues"), {
        title: title,
        description: description,
        priority: priority,
        status: "Open",
        assignedTo: assignedTo,
        createdBy: auth.currentUser.email,
        createdAt: serverTimestamp(),
      });

      alert("Issue created successfully");

      // Reset form
      setTitle("");
      setDescription("");
      setPriority("Low");
      setAssignedTo("");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "10px",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
        marginBottom: "30px",
      }}
    >
      <h3 style={{ marginBottom: "15px", color: "#333" }}>Create Issue</h3>

      {warning && <div style={{ color: "orange", marginBottom: "10px" }}>{warning}</div>}

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: "10px", marginBottom: "10px", width: "100%", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{ padding: "10px", marginBottom: "10px", width: "100%", borderRadius: "5px", border: "1px solid #ccc", resize: "vertical" }}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{ padding: "10px", marginBottom: "10px", width: "100%", borderRadius: "5px", border: "1px solid #ccc" }}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input
        type="text"
        placeholder="Assigned To (email or name)"
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
        style={{ padding: "10px", marginBottom: "10px", width: "100%", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button
        onClick={handleCreate}
        style={{ padding: "10px 20px", background: "#4CAF50", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", width: "100%" }}
      >
        Create Issue
      </button>
    </div>
  );
}
