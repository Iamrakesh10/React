import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";    // must be installed
import "../Styles/User.css";


export default function Users() {

  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => setUsers(data));
  }, []);

  function handleView(id) {
    navigate(`/view/${id}`);
  }

  function handleEdit(id) {
    navigate(`/edit/${id}`);
  }

  function handleDelete(id) {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setUsers(users.filter(u => u.id !== id));
      });
  }

  return (
    <>
      <div className="user-table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.phone}</td>

                <td className="action-buttons">
                  <button className="view-btn" onClick={() => handleView(u.id)}>View</button>
                  <button className="edit-btn" onClick={() => handleEdit(u.id)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
