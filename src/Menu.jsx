import { useState } from "react";

function Menu() {
  const [tab, setTab] = useState("Home");

  function changeTab() {
    if (tab === "Home") {
      return (
        <div style={{ margin: "5px" }}>
          <p>HOME</p>
          <p>This is the Home Page</p>
        </div>
      );
    } else if (tab === "Articles") {
      return (
        <div style={{ margin: "5px" }}>
          <p>ARTICLES</p>
          <p>Here you can scroll through articles</p>
        </div>
      );
    } else {
      return (
        <div style={{ margin: "5px" }}>
          <p>CONTACT US</p>
          <ul>
            <li>Phone</li>
            <li>Email</li>
            <li>Facebook</li>
          </ul>
        </div>
      );
    }
  }
  return (
    <>
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setTab("Home")}
          style={{
            backgroundColor: tab === "Home" ? "#4CAF50" : "#e0e0e0",
            color: tab === "Home" ? "white" : "black",
            padding: "10px 20px",
            margin: "5px",
            borderRadius: "5px",
            border: "none",
          }}
        >
          Home
        </button>
        <button
          onClick={() => setTab("Articles")}
          style={{
            backgroundColor: tab === "Articles" ? "#4CAF50" : "#e0e0e0",
            color: tab === "Articles" ? "white" : "black",
            padding: "10px 20px",
            margin: "5px",
            borderRadius: "5px",
            border: "none",
          }}
        >
          Articles
        </button>
        <button
          onClick={() => setTab("Contact Us")}
          style={{
            backgroundColor: tab === "Contact Us" ? "#4CAF50" : "#e0e0e0",
            color: tab === "Contact Us" ? "white" : "black",
            padding: "10px 20px",
            margin: "5px",
            borderRadius: "5px",
            border: "none",
          }}
        >
          Contact Us
        </button>
      </div>
      <div>{changeTab()}</div>
    </>
  );
}

export default Menu;
