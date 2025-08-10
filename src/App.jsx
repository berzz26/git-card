import React, { useState } from 'react';
import Heatmap from './components/Heatmap';
import './App.css';

export default function App() {
  const [username, setUsername] = useState('');
  const [submittedUsername, setSubmittedUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedUsername(username.trim());
  };

  return (
    <div className="app">
      <h1>GitHub Heatmap Viewer</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Get Heatmap</button>
      </form>

      {submittedUsername && <Heatmap username={submittedUsername} />}
    </div>
  );
}
