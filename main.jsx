import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./App.css";

import AuthProvider from "./context/AuthContext";
import BucketListProvider from "./context/BucketListContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <BucketListProvider>
        <App />
      </BucketListProvider>
    </AuthProvider>
  </BrowserRouter>
);