import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./page/Login"
import DashboardAgent from "./page/DashboardAgent";
import PrivateRoute from "../components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardAgent />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;