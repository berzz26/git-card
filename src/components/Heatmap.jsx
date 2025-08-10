import React, { useEffect, useState } from 'react';

export default function Heatmap({ username }) {
  const [svgContent, setSvgContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!username) return;

    setLoading(true);
    fetch(`http://localhost:5000/api/heatmap/${username}`)
      .then(res => res.text())
      .then(svg => {
        setSvgContent(svg);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [username]);

  if (loading) {
    return <div className="heatmap-loading">Loading heatmap...</div>;
  }
  if (error) {
    return <div className="heatmap-error">Error: {error}</div>;
  }
  return (
    <div
      className="heatmap"
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );

}
