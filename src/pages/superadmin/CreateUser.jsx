import { useState } from "react";
import "../../styles/superadmin.css";

export default function CreateUser() {
  const [role, setRole] = useState("");
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`User created: ${role}\n` + JSON.stringify(form, null, 2));
  };

  return (
    <div className="create-user-page">
      <h2>Create User</h2>
      <p>Select a role and fill in user information.</p>

      <label>Role:</label>
      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="">Select role</option>
        <option value="student">Student</option>
        <option value="instructor">Instructor</option>
      </select>

      {role && (
        <form className="user-form" onSubmit={handleSubmit}>
          <h3>{role === "student" ? "Student Information" : "Instructor Information"}</h3>

          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="surname" placeholder="Surname" onChange={handleChange} />
          <input name="username" placeholder="Username" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} />
          <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

          {role === "student" && (
            <>
              <input type="file" name="idFront" />
              <input type="file" name="idBack" />
            </>
          )}

          {role === "instructor" && (
            <input name="school" placeholder="Auto Škola" onChange={handleChange} />
          )}

          <button type="submit">Create User</button>
        </form>
      )}
    </div>
  );
}
