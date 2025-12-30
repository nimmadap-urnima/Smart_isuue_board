import { useState, useEffect } from "react";
import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import Signup from "./Signup";
import Login from "./Login";
import CreateIssue from "./CreateIssue";
import IssueList from "./IssueList";

export default function App() {
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Auth Page
  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f0f4f7",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: "400px",
            background: "#fff",
            padding: "40px",
            borderRadius: "10px",
            boxShadow: "0 0 15px rgba(0,0,0,0.1)",
          }}
        >
          <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>
            Smart Issue Board
          </h1>

          <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <button
              onClick={() => setShowSignup(false)}
              style={{
                padding: "10px 20px",
                marginRight: "10px",
                background: showSignup ? "#ddd" : "#4CAF50",
                color: showSignup ? "#333" : "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Login
            </button>
            <button
              onClick={() => setShowSignup(true)}
              style={{
                padding: "10px 20px",
                background: showSignup ? "#4CAF50" : "#ddd",
                color: showSignup ? "#fff" : "#333",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Signup
            </button>
          </div>

          <div style={{ marginTop: "20px" }}>{showSignup ? <Signup /> : <Login />}</div>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        background: "#e8f0fe",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ color: "#333" }}>Welcome, {user.email}</h2>
        <button
          onClick={() => auth.signOut()}
          style={{
            padding: "10px 20px",
            background: "#f44336",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        <CreateIssue />
        <hr style={{ margin: "40px 0", border: "0.5px solid #ccc" }} />
        <IssueList />
      </div>
    </div>
  );
}
