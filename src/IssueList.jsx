import { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc, orderBy, query } from "firebase/firestore";
import { db } from "./firebase";

export default function IssueList() {
  const [issues, setIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const loadIssues = async () => {
    try {
      const q = query(collection(db, "issues"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((d) => ({
        id: d.id,
        title: d.data().title || "",
        description: d.data().description || "",
        priority: d.data().priority || "",
        status: d.data().status || "",
        assignedTo: d.data().assignedTo || "",
      }));
      console.log("Loaded issues:", data); // debug check
      setIssues(data);
    } catch (error) {
      console.error("Error loading issues:", error);
    }
  };

  useEffect(() => {
    loadIssues();
  }, []);

  const changeStatus = async (issue, newStatus) => {
    if (issue.status === "Open" && newStatus === "Done") {
      alert("Issue must move to 'In Progress' before 'Done'");
      return;
    }
    await updateDoc(doc(db, "issues", issue.id), { status: newStatus });
    loadIssues();
  };

  const filteredIssues = issues.filter(
    (issue) =>
      (statusFilter === "All" || issue.status === statusFilter) &&
      (priorityFilter === "All" || issue.priority === priorityFilter)
  );

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ marginBottom: "15px", color: "#333" }}>All Issues</h3>

      <div style={{ marginBottom: "15px", display: "flex", gap: "20px" }}>
        <div>
          <label>Status: </label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          >
            <option>All</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
        </div>

        <div>
          <label>Priority: </label>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            style={{ padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          >
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      {filteredIssues.map((issue) => (
        <div
          key={issue.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px",
            background: "#f9f9f9",
          }}
        >
          <h4>{issue.title}</h4>
          <p>{issue.description}</p>
          <p><b>Priority:</b> {issue.priority}</p>
          <p><b>Status:</b> {issue.status}</p>
          <p><b>Assigned To:</b> {issue.assignedTo}</p>

          <select
            value={issue.status}
            onChange={(e) => changeStatus(issue, e.target.value)}
            style={{ padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
          >
            <option>Open</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
        </div>
      ))}
    </div>
  );
}
