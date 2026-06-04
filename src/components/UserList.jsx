// UserList.jsx
// Fetches a list of users from the JSONPlaceholder API using axios.
// Uses:
//   useEffect  → triggers the API call once after component mounts
//   useState   → stores the users list, loading state, and error state

import React, { useState, useEffect } from "react";
import axios from "axios";

// JSONPlaceholder endpoint — returns an array of 10 user objects
const API_URL = "https://jsonplaceholder.typicode.com/users";

const UserList = () => {

  // useState #1 — holds the fetched array of user objects
  // starts as empty array so .map() doesn't crash before data arrives
  const [listOfUser, setListOfUser] = useState([]);

  // useState #2 — true while the request is in flight
  const [loading, setLoading] = useState(true);

  // useState #3 — holds any error message if the request fails
  const [error, setError] = useState(null);

  // useEffect with empty [] dependency array — runs ONCE after first render
  // This is the correct place for API calls: never put them in the render body
  useEffect(() => {

    // axios.get() sends a GET request to the API URL
    // .then() receives the response once it arrives
    // response.data is the parsed JSON array — axios handles parsing automatically
    axios
      .get(API_URL)
      .then((response) => {
        // Ensure we display up to 12 users. JSONPlaceholder returns 10,
        // so clone/add items when the API returns fewer than the desired count.
        const fetched = response.data || [];
        const desired = 12;
        const users = [...fetched];

        // Start nextId after the highest existing numeric id, fallback to length+1
        const maxId = fetched.length ? Math.max(...fetched.map((u) => Number(u.id) || 0)) : 0;
        let nextId = maxId + 1 || fetched.length + 1;

        while (users.length < desired && fetched.length) {
          const src = fetched[users.length % fetched.length];
          const clone = {
            ...src,
            id: nextId,
            name: `${src.name} ${nextId}`,
            username: `${src.username}${nextId}`,
            email: `user${nextId}@example.com`,
          };
          users.push(clone);
          nextId += 1;
        }

        setListOfUser(users);
        setLoading(false); // request finished — hide loader
      })
      .catch((err) => {
        // .catch() handles network errors or bad responses
        setError("Failed to fetch users. Please try again.");
        setLoading(false);
        console.error("Axios error:", err);
      });

  }, []); // empty array = run this effect only once on mount

  // ── Helper: generate avatar initials from name ────────────
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // ── Helper: assign a consistent color per user index ──────
  const colors = [
    "#c9a84c", "#5b8dee", "#e05c5c", "#3dc78a",
    "#a05ce0", "#e08a3d", "#3dbde0", "#e05ca8",
    "#7de05c", "#5c73e0",
  ];
  const getColor = (index) => colors[index % colors.length];

  // ── Render: Loading state ─────────────────────────────────
  if (loading) {
    return (
      <div style={styles.centeredState}>
        <div style={styles.spinner} />
        <p style={styles.stateText}>Fetching users...</p>
      </div>
    );
  }

  // ── Render: Error state ───────────────────────────────────
  if (error) {
    return (
      <div style={styles.centeredState}>
        <p style={styles.errorIcon}>⚠</p>
        <p style={styles.errorText}>{error}</p>
      </div>
    );
  }

  // ── Render: Data state — map listOfUser to cards ──────────
  return (
    <div style={styles.grid}>
      {/*
        Map through listOfUser array.
        Each user object has: id, name, username, email, phone,
        website, address, and company.
        key uses user.id — unique identifier from the API.
      */}
      {listOfUser.map((user, index) => (
        <div key={user.id} style={styles.card}>

          {/* Avatar circle with initials */}
          <div style={{ ...styles.avatar, background: getColor(index) }}>
            {getInitials(user.name)}
          </div>

          {/* User name and username */}
          <h2 style={styles.name}>{user.name}</h2>
          <p style={styles.username}>@{user.username}</p>

          {/* Divider */}
          <div style={styles.divider} />

          {/* Contact details */}
          <div style={styles.details}>

            <div style={styles.detailRow}>
              <span style={styles.detailIcon}>✉</span>
              <span style={styles.detailText}>{user.email}</span>
            </div>

            <div style={styles.detailRow}>
              <span style={styles.detailIcon}>✆</span>
              <span style={styles.detailText}>{user.phone}</span>
            </div>

            <div style={styles.detailRow}>
              <span style={styles.detailIcon}>🌐</span>
              <span style={styles.detailText}>{user.website}</span>
            </div>

            <div style={styles.detailRow}>
              <span style={styles.detailIcon}>🏢</span>
              <span style={styles.detailText}>{user.company.name}</span>
            </div>

            <div style={styles.detailRow}>
              <span style={styles.detailIcon}>📍</span>
              <span style={styles.detailText}>
                {user.address.city}, {user.address.zipcode}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ── Inline Styles ─────────────────────────────────────────
const styles = {

  // Responsive grid — auto-fills columns based on available width
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "1.5rem",
    width: "100%",
  },

  // Individual user card
  card: {
    background: "linear-gradient(160deg, #1a2340 0%, #0d1220 100%)",
    border: "1px solid rgba(201,168,76,0.18)",
    borderRadius: "16px",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "default",
  },

  // Initials avatar circle
  avatar: {
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.3rem",
    fontWeight: 700,
    color: "#0f0b00",
    marginBottom: "0.85rem",
    flexShrink: 0,
  },

  name: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "1.1rem",
    fontWeight: 700,
    color: "#e8e4dc",
    marginBottom: "3px",
    lineHeight: 1.2,
  },

  username: {
    fontSize: "0.78rem",
    color: "#c9a84c",
    letterSpacing: "0.08em",
    marginBottom: "0",
    fontFamily: "'DM Sans', sans-serif",
  },

  divider: {
    height: "1px",
    width: "100%",
    background: "linear-gradient(to right, transparent, rgba(201,168,76,0.35), transparent)",
    margin: "1rem 0",
  },

  details: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    textAlign: "left",
  },

  detailRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
  },

  detailIcon: {
    fontSize: "0.8rem",
    flexShrink: 0,
    marginTop: "1px",
    width: "16px",
  },

  detailText: {
    fontSize: "0.78rem",
    color: "#7a8299",
    fontFamily: "'DM Sans', sans-serif",
    lineHeight: 1.4,
    wordBreak: "break-all",
  },

  // Loading and error state containers
  centeredState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "4rem 2rem",
    width: "100%",
    gap: "1rem",
  },

  spinner: {
    width: "36px",
    height: "36px",
    border: "3px solid rgba(201,168,76,0.2)",
    borderTop: "3px solid #c9a84c",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },

  stateText: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.875rem",
    color: "#6a7390",
    letterSpacing: "0.08em",
  },

  errorIcon: {
    fontSize: "2rem",
    color: "#c9a84c",
  },

  errorText: {
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.875rem",
    color: "#c04040",
  },
};

export default UserList;