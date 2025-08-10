import { useEffect, useState } from "react";
import ActivityCalendar from "react-activity-calendar";

export default function Heatmap({ username }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/api/heatmap/${username}`)
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error(err));
  }, [username]);

  if (!data.length) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "900px", margin: "2rem auto" }}>
      <ActivityCalendar
        data={data}
        colorScheme="light"
        theme={{
          level0: "#ebedf0",
          level1: "#c6e48b",
          level2: "#7bc96f",
          level3: "#239a3b",
          level4: "#196127"
        }}
        labels={{
          months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          totalCount: "{{count}} contributions in {{year}}"
        }}
      />
    </div>
  );
}
