import "../../styles/student.css";

export default function StudentDashboard() {
  // Example of upcoming classes — later you’ll load this from backend or instructor assignments
  const upcomingClasses = [
    { date: "2025-10-28", time: "16:00 - 16:45", instructor: "Ivan Pavlović" },
    { date: "2025-10-30", time: "15:00 - 15:45", instructor: "Ana Jovanović" },
  ];

  return (
    <div className="student-dashboard">
      <h2>Welcome to Auto Škola Šampion</h2>
      <p className="dashboard-subtitle">
        Here you can track your driving lessons, check your schedule, and access tests.
      </p>

      {/* Calendar Section */}
      <div className="calendar-section">
        <h3>Your Driving Class Schedule</h3>
        <div className="calendar-placeholder">
          <p>Calendar view coming soon...</p>
        </div>
      </div>

      {/* Upcoming Lessons */}
      <div className="upcoming-classes">
        <h3>Upcoming Driving Lessons</h3>
        {upcomingClasses.length === 0 ? (
          <p>No upcoming classes yet.</p>
        ) : (
          <table className="upcoming-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Instructor</th>
              </tr>
            </thead>
            <tbody>
              {upcomingClasses.map((lesson, index) => (
                <tr key={index}>
                  <td>{lesson.date}</td>
                  <td>{lesson.time}</td>
                  <td>{lesson.instructor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Quick Links */}
      <div className="dashboard-links">
        <h3>Quick Access</h3>
        <div className="links-grid">
          <a href="/profile" className="dashboard-card">
            <h4>Profile</h4>
            <p>View and update your personal information.</p>
          </a>
          <a href="/tests" className="dashboard-card">
            <h4>Tests</h4>
            <p>Start a new driving theory test or review past results.</p>
          </a>
          <a href="/schedule" className="dashboard-card">
            <h4>Schedule</h4>
            <p>See your assigned driving class calendar.</p>
          </a>
        </div>
      </div>
    </div>
  );
}
