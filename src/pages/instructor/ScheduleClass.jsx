import { useState } from "react";
import { useSchedule } from "../../context/ScheduleContext.jsx";
import "../../styles/instructor.css";

export default function ScheduleClass() {
  const { scheduledClasses, addClass } = useSchedule();

  const [student, setStudent] = useState("");
  const [startTime, setStartTime] = useState("");
  const [classCount, setClassCount] = useState(1);

  const students = ["Marko Petrović", "Ana Jovanović", "Ivan Ilić"];

  const handleAddClass = () => {
    if (!student || !startTime) {
      alert("Please select a student and start time.");
      return;
    }

    const start = new Date(`1970-01-01T${startTime}:00`);
    const end = new Date(start.getTime() + classCount * 45 * 60000);
    const formatTime = (d) => d.toTimeString().slice(0, 5);

    const newClass = {
      student,
      start: formatTime(start),
      end: formatTime(end),
      count: classCount,
      date: new Date().toLocaleDateString(), // just for display
    };

    addClass(newClass);
  };

  return (
    <div className="schedule-class-page">
      <h2>Schedule Driving Classes</h2>

      <div className="schedule-form">
        <label>Student:</label>
        <select onChange={(e) => setStudent(e.target.value)}>
          <option value="">Select student</option>
          {students.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <label>Start Time:</label>
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <label>Number of Classes (45min each):</label>
        <input
          type="number"
          min="1"
          max="4"
          value={classCount}
          onChange={(e) => setClassCount(e.target.value)}
        />

        <button type="button" onClick={handleAddClass}>
          Add to Calendar
        </button>
      </div>

      <div className="scheduled-classes">
        <h3>Scheduled Classes</h3>
        {scheduledClasses.length === 0 ? (
          <p>No classes scheduled yet.</p>
        ) : (
          <ul>
            {scheduledClasses.map((c, i) => (
              <li key={i}>
                {c.date}: {c.student} — {c.start} to {c.end} ({c.count}×45min)
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
