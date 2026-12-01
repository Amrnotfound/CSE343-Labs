import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Don't touch this file. It finds <div id="root"> in index.html and draws <App /> inside it.
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
