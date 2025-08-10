import { useState } from "react";
import Heatmap from "./components/Heatmap";

function App() {
  const [username, setUsername] = useState("");
  const [submittedUser, setSubmittedUser] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedUser(username.trim());
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>GitHub Heatmap Viewer</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username"
        />
        <button type="submit">Get Heatmap</button>
      </form>

      {submittedUser && <Heatmap username={submittedUser} />}
    </div>
  );
}

export default App;
