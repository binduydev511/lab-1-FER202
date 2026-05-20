import React from "react";
import ReactDOM from "react-dom/client";
import App from "./components/App.js";
import Person from "./components/person.js";

// Execute ES6 Class exercise (logs to console)
console.log("--- Running ES6 Class Exercise ---");
const person = new Person("John", 25);
person.sayHello();
console.log("----------------------------------");

// Mount modern React 19 App
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
