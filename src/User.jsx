import React from "react";

const User = ({ user }) => {
  return (
    <div
      style={{
        border: "2px solid red",
        padding: "8px",
        borderRadius: "20px",
        margin: "10px",
      }}
    >
      <p>Name : {user.name}</p>
      <p>Email : {user.email}</p>
      <p>Username : {user.username}</p>
    </div>
  );
};

export default User;
