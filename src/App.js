// App.js
// Root component — imports and renders UserList.
// All API logic lives inside UserList.js.

import React from "react";
import "./App.css";
import UserList from "./components/UserList";

const App = () => {
  return (
    <div className="app-wrapper">

      {/* ── Header ── */}
      <header className="page-header">
        <p className="eyebrow">Axios · useEffect · useState</p>
        <h1 className="page-title">User Directory</h1>
        <p className="page-sub">Fetched live from JSONPlaceholder API</p>
      </header>

      {/* ── User Grid — all fetch logic is inside UserList ── */}
      <UserList />

    </div>
  );
};

export default App;