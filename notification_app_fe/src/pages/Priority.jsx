import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/authService";
import { getTopNotifications } from "../utils/priorityHelper";
import { log } from "../utils/logger";

const Priority = () => {
  const [top, setTop] = useState([]);

  useEffect(() => {
    log("INFO", "Priority page loaded");

    const loadData = async () => {
      const data = await fetchNotifications();
      setTop(getTopNotifications(data, 10));
    };

    loadData();
  }, []);

  return (
    <div>
      <h2>🔥 Priority Notifications</h2>

      {top.map((n) => (
        <div key={n.ID}>
          <p>{n.Type}</p>
          <p>{n.Message}</p>
        </div>
      ))}
    </div>
  );
};

export default Priority;