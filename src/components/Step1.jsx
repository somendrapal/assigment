import React, { useState } from "react";

const Step1 = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    console.log("name ", email, fullName);
    localStorage.setItem("fullname", fullName);
    localStorage.setItem("email", email);

    e.preventDefault();
  };

  return (
    <div>
      Step1
      <div>
        <label>Full Name</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Full Name"
          required
        />
      </div>
      <div>
        <label>Email</label>
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
      </div>
      <button
        onClick={handleSubmit}
        disabled={fullName && email == "" ? true : false}
      >
        Next
      </button>
    </div>
  );
};

export default Step1;
