import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentDashboard from "./pages/student/StudentDashboard";
import Profile from "./pages/student/Profile";
import Tests from "./pages/student/Tests";
import TestReview from "./pages/student/TestReview";
import Schedule from "./pages/student/Schedule";
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import InstructorProfile from "./pages/instructor/InstructorProfile";
import ScheduleClass from "./pages/instructor/ScheduleClass";
import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard.jsx";
import CreateUser from "./pages/superadmin/CreateUser.jsx";
import ManageTests from "./pages/superadmin/ManageTests.jsx";
import SuperAdminLayout from "./components/SuperAdminLayout.jsx";
import "./styles/global.css";

function App() {
  return (
    <Router>
      <Header />
      <main className="main-content">
        <Routes>
          {/* Student Routes */}
          <Route path="/" element={<StudentDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/test-review" element={<TestReview />} />
          <Route path="/schedule" element={<Schedule />} />

          {/* Instructor Routes */}
          <Route path="/instructor/dashboard" element={<InstructorDashboard />} />
          <Route path="/instructor/profile" element={<InstructorProfile />} />
          <Route path="/instructor/schedule-class" element={<ScheduleClass />} />

          {/* Super Admin Routes (with persistent layout) */}
          <Route path="/superadmin" element={<SuperAdminLayout />}>
            <Route path="dashboard" element={<SuperAdminDashboard />} />
            <Route path="create-user" element={<CreateUser />} />
            <Route path="manage-tests" element={<ManageTests />} />
          </Route>
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
