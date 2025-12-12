import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../Styles/Userview.css";

export default function ViewUser() {

  const { id } = useParams();
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  return (
    <div className="user-details-container">
    <div className="user-card">
      <h2 className="center-text">User Details</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
    </div>
  </div>
  );
}
