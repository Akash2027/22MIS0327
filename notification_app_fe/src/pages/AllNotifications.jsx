import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/authService";
import { getTopNotifications } from "../utils/priorityHelper";
import { log } from "../utils/logger"; // add at top

const AllNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [top, setTop] = useState([]);



useEffect(() => {
  log("INFO", "AllNotifications page loaded");

  const loadData = async () => {
    const data = await fetchNotifications();
    setNotifications(data);
    setTop(getTopNotifications(data, 10));
  };

  loadData();
}, []);

  return (
    <div>
      <h2>🔥 Priority Notifications</h2>

      {top.map((n) => (
        <div key={n.ID} style={{ background: "#ffe0e0", margin: "5px" }}>
          <p>{n.Type}</p>
          <p>{n.Message}</p>
        </div>
      ))}

      <h2>All Notifications</h2>

      {notifications.map((n) => {
  const isViewed = localStorage.getItem(n.ID);

  return (
    <div
      key={n.ID}
      onClick={() => localStorage.setItem(n.ID, "viewed")}
      style={{
        background: isViewed ? "#ddd" : "#fff",
        margin: "5px",
        padding: "5px",
        cursor: "pointer"
      }}
    >
      <p>{n.Type}</p>
      <p>{n.Message}</p>
    </div>
  );
})}
    </div>
  );
};

export default AllNotifications;