import React, { use } from "react";
import User from "./User";
const Users = ({ dataPromise }) => {
  const userss = use(dataPromise);
  console.log(userss);
  return (
    <div>
      {userss.map((user) => (
        <User key={user.id} user={user}></User>
      ))}
    </div>
  );
};

export default Users;
