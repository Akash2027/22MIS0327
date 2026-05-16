import { useState } from "react";
import AllNotifications from "./pages/AllNotifications";
import Priority from "./pages/Priority";

function App() {
  const [page, setPage] = useState("all");

  return (
    <div style={{ padding: "20px" }}>
      
      {/* Navigation Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setPage("all")}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            cursor: "pointer",
            background: page === "all" ? "#ccc" : "#fff",
            border: "1px solid #000"
          }}
        >
          All Notifications
        </button>

        <button
          onClick={() => setPage("priority")}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            background: page === "priority" ? "#ccc" : "#fff",
            border: "1px solid #000"
          }}
        >
          Priority
        </button>
      </div>

      {/* Page Rendering */}
      {page === "all" ? <AllNotifications /> : <Priority />}
    </div>
  );
}

export default App;