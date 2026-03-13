import React, { useState } from 'react';

const Registration = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    gender: '',
    email: '',
    password: '',
    username: '',
    contactNo: '',
    location: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingRegistrations =
      JSON.parse(localStorage.getItem("EmployeRegistrations")) || [];

    const newRegistration = {
      ...formData,
      id: Math.floor(Math.random() * 900000) + 100000,
      registeredAt: new Date().toLocaleString()
    };

    existingRegistrations.push(newRegistration);

    localStorage.setItem(
      "EmployeRegistrations",
      JSON.stringify(existingRegistrations)
    );

    alert("Employee Registered Successfully!");

    setFormData({
      fullName: '',
      gender: '',
      email: '',
      password: '',
      username: '',
      contactNo: '',
      location: '',
    });
  };

  return (
    <div className="registration-container">
      <div className="registration-card">

        <h1>Employee Registration</h1>

        <form onSubmit={handleSubmit} className="registration-form">

          <input type="text" name="fullName" placeholder="Full Name"
            value={formData.fullName} onChange={handleChange} required />
            <br/>
          <select name="gender"
            value={formData.gender}
            onChange={handleChange}
            required>
                <br/>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
    <br/>
          <input type="email" name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange} required />
            <br/>

          <input type="text" name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange} required />
            <br/>
          <input type="password" name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange} required />
            <br/>
          <input type="text" name="contactNo"
            placeholder="Contact Number"
            value={formData.contactNo}
            onChange={handleChange} required />
            <br/>
          <input type="text" name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange} required />
            <br/>
          <button type="submit">Register</button>

        </form>
      </div>
    </div>
  );
};

export default Registration;