import { Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ExplorePage from "./pages/ExplorePage";
import CountryDetailPage from "./pages/CountryDetailPage";
import BucketListPage from "./pages/BucketListPage";

import PrivateRoute from "./components/Layout/PrivateRoute";
import Navbar from "./components/Layout/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/"
          element={
            <PrivateRoute>
              <ExplorePage />
            </PrivateRoute>
          }
        />

        <Route
          path="/country/:code"
          element={
            <PrivateRoute>
              <CountryDetailPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/bucketlist"
          element={
            <PrivateRoute>
              <BucketListPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;