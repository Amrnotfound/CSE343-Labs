import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./style.css";

// Find <div id="root"> in index.html and let React draw <App /> inside it.
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
