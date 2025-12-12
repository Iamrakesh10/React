import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  function handleSubmit(e) {
    e.preventDefault();

    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(user)
    })
      .then(res => res.json())
      .then(() => navigate("/"));

      alert("User details updated successfully!");
  } 

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Edit User</h2>

      <input type="text"
        value={user.name || ""}
        onChange={e => setUser({ ...user, name: e.target.value })}
        placeholder="Name"
      /><br /><br />

      <input type="email"
        value={user.email || ""}
        onChange={e => setUser({ ...user, email: e.target.value })}
        placeholder="Email"
      /><br /><br />

      <input type="phone"
        value={user.phone || ""}
        onChange={e => setUser({ ...user, phone: e.target.value })}
        placeholder="Phone"
      /><br /><br />

      <button>Save</button>
    </form>
  );
}
