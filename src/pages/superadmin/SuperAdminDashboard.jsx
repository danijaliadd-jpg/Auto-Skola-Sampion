import { useState } from "react";
import "../../styles/superadmin.css";

export default function SuperAdminDashboard() {
  const [selectedItem, setSelectedItem] = useState(null);

  // Mock data for demonstration
  const schools = [
    {
      id: 1,
      name: "Auto Škola Delta",
      instructors: [
        {
          id: 1,
          name: "Ivan Pavlović",
          email: "ivan@delta.com",
          students: [
            { id: 1, name: "Marko Petrović", email: "marko@gmail.com" },
            { id: 2, name: "Sara Ilić", email: "sara@gmail.com" },
          ],
        },
        {
          id: 2,
          name: "Ana Jovanović",
          email: "ana@delta.com",
          students: [
            { id: 3, name: "Nikola Petrović", email: "nikola@gmail.com" },
          ],
        },
      ],
    },
    {
      id: 2,
      name: "Auto Škola Šampion",
      instructors: [
        {
          id: 3,
          name: "Milan Kovačević",
          email: "milan@sampion.com",
          students: [],
        },
      ],
    },
  ];

  const handleSelect = (item) => setSelectedItem(item);

  return (
    <div className="superadmin-dashboard">
      <h2>Super Admin Dashboard</h2>
      <p>Manage auto schools, instructors, and students.</p>

      <div className="schools-container">
        {schools.map((school) => (
          <div key={school.id} className="school-card">
            <h3>{school.name}</h3>
            {school.instructors.map((inst) => (
              <div key={inst.id} className="instructor-card">
                <p>
                  <strong>{inst.name}</strong> ({inst.email})
                </p>
                <ul>
                  {inst.students.map((st) => (
                    <li
                      key={st.id}
                      onClick={() => handleSelect({ ...st, instructor: inst.name })}
                      className="clickable"
                    >
                      {st.name} <span>({inst.name})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="details-panel">
          <h4>Details</h4>
          <p><strong>Name:</strong> {selectedItem.name}</p>
          <p><strong>Email:</strong> {selectedItem.email}</p>
          {selectedItem.instructor && (
            <p><strong>Instructor:</strong> {selectedItem.instructor}</p>
          )}
        </div>
      )}
    </div>
  );
}
