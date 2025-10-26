import { useState } from "react";
import "../../styles/student.css";

export default function Profile() {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [idFront, setIdFront] = useState(null);
  const [idBack, setIdBack] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="profile-page">
      <h2>Student Profile</h2>

      <div className="profile-section">
        <div className="profile-photo">
          <img
            src={profilePhoto || "https://via.placeholder.com/150"}
            alt="Profile"
          />
          <input type="file" onChange={(e) => setProfilePhoto(URL.createObjectURL(e.target.files[0]))} />
        </div>

        <form className="profile-form">
          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="surname" placeholder="Surname" onChange={handleChange} />
          <input name="username" placeholder="Username" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" placeholder="Password" type="password" onChange={handleChange} />
          <input name="confirmPassword" placeholder="Confirm Password" type="password" onChange={handleChange} />

          <div className="id-upload">
            <label>ID Card - Front:</label>
            <input type="file" onChange={(e) => setIdFront(URL.createObjectURL(e.target.files[0]))} />
            {idFront && <img src={idFront} alt="ID Front" />}
            <label>ID Card - Back:</label>
            <input type="file" onChange={(e) => setIdBack(URL.createObjectURL(e.target.files[0]))} />
            {idBack && <img src={idBack} alt="ID Back" />}
          </div>

          <button type="button">Update Info</button>
        </form>
      </div>
    </div>
  );
}
