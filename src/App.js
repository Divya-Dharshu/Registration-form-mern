import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    gender: "",
    email: "",
    sid: "",
    course: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Registration Form</h2>
        <p className="subtitle">Fill out the form carefully for registration</p>

        <form onSubmit={handleSubmit}>
          <label>Student Name</label>
          <div className="row">
            <input name="fname" placeholder="First Name" onChange={handleChange} />
            <input name="lname" placeholder="Last Name" onChange={handleChange} />
          </div>

          <div className="row">
            <div>
              <label>Gender</label>
              <select name="gender" onChange={handleChange}>
                <option value="">Please Select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label>Student E-mail</label>
              <input
                name="email"
                type="email"
                placeholder="example@email.com"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row">
            <div>
              <label>Student ID</label>
              <input name="sid" onChange={handleChange} />
            </div>

            <div>
              <label>List of Classes</label>
              <select name="course" onChange={handleChange}>
                <option value="">Please Select</option>
                <option>React</option>
                <option>Node.js</option>
                <option>MongoDB</option>
              </select>
            </div>
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default App;

