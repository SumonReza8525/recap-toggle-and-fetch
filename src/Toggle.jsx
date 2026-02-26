import React, { useState } from "react";

const Toggle = () => {
  const [situation, setSituation] = useState(true);

  const handleClick = () => {
    setSituation(!situation);
  };

  return (
    <div>
      <p
        style={{
          borderRadius: "20px",
          height: "50px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "20px",
          fontSize: "24px",
          border: situation ? "4px solid purple" : "4px solid green",
        }}
      >
        {situation ? "Hello,React Learners!!" : null}
      </p>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: situation == true ? "purple" : "green",
          color: "white",
          width: "80px",
          height: "40px",
          border: "none",
          borderRadius: "10px",
          fontSize: "20px",
          marginLeft: "30px",
          cursor: "pointer",
        }}
      >
        {situation == false ? "Show" : "Hide"}
      </button>
    </div>
  );
};

export default Toggle;
