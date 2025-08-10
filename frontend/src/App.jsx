//app.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../../frontend/src/pages/Login';
import Register from '../../frontend/src/pages/Register';
import Dashboard from '../../frontend/src/pages/Dashboard';
import Projects from '../../frontend/src/pages/Projects';
import ProjectDetails from '../../frontend/src/pages/ProjectDetails';
import PrivateRoute from './routes/PrivateRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <PrivateRoute>
              <Projects />
            </PrivateRoute>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <PrivateRoute>
              <ProjectDetails />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;