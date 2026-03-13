import React, { useState, useEffect } from 'react';

export default function AddEmploye() {

  const [employe, setEmploye] = useState([]);
  const [deleteMessage, setDeleteMessage] = useState('');

  useEffect(() => {

    const storedEmploye =
      JSON.parse(localStorage.getItem("EmployeRegistrations")) || [];

    setEmploye(storedEmploye);

  }, []);

  const handleDelete = (employeId) => {

    if (window.confirm("Are you sure you want to delete?")) {

      const updatedEmploye =
        employe.filter(emp => emp.id !== employeId);

      setEmploye(updatedEmploye);

      localStorage.setItem(
        "EmployeRegistrations",
        JSON.stringify(updatedEmploye)
      );

      setDeleteMessage("Employee Deleted Successfully");

      setTimeout(() => setDeleteMessage(""), 3000);
    }
  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>View Employees</h2>

      {deleteMessage && <p>{deleteMessage}</p>}

      {employe.length === 0 ? (

        <p>No Employees Registered</p>

      ) : (

        <table border="1" width="100%" cellPadding="10">

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Location</th>
              <th>Registered At</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {employe.map((emp, index) => (

              <tr key={index}>

                <td>{emp.id}</td>
                <td>{emp.fullName}</td>
                <td>{emp.email}</td>
                <td>{emp.contactNo}</td>
                <td>{emp.location}</td>
                <td>{emp.registeredAt}</td>

                <td>
                  <button
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}