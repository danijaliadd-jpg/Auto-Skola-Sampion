import { useState } from "react";
import "../../styles/instructor.css";

export default function InstructorProfile() {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    school: "",
  });

  const [profilePhoto, setProfilePhoto] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="instructor-profile">
      <h2>Instructor Profile</h2>
      <div className="profile-section">
        <div className="profile-photo">
          <img
            src={profilePhoto || "https://via.placeholder.com/150"}
            alt="Profile"
          />
          <input
            type="file"
            onChange={(e) =>
              setProfilePhoto(URL.createObjectURL(e.target.files[0]))
            }
          />
        </div>

        <form className="profile-form">
          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="surname" placeholder="Surname" onChange={handleChange} />
          <input name="username" placeholder="Username" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            onChange={handleChange}
          />
          <input
            name="school"
            placeholder="Auto škola"
            onChange={handleChange}
          />
          <button type="button">Update Info</button>
        </form>
      </div>
    </div>
  );
}
