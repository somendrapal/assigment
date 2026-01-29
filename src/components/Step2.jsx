import React, { useEffect, useState } from "react";

const Step2 = () => {
  const [role, setRole] = useState("");
  const [atc, setATC] = useState(false);
  const [status, setStatus] = useState(true);
  const handleSubmit = () => {
    localStorage.setItem("role", role);
    localStorage.setItem("atc", atc);
  };
  let checkStatus = async () => {
    setATC(!atc);
    if (atc == false && role == "") {
      setStatus(true);
    } else {
      setStatus(false);
    }
  };

  return (
    <div>
      Step2
      <div>
        <label>Role</label>
        <select
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Full Name"
        >
          <option disabled value={""}>
            select Role
          </option>

          <option value={"developer"}>Develoer</option>
          <option value={"designer"}>Designer</option>
          <option value={"manager"}>Manager</option>
        </select>
      </div>
      <div>
        <label>Email</label>
        <input type="checkBox" value={atc} onClick={checkStatus} required />
      </div>
      <button
        onClick={handleSubmit}

        // disabled={fullName && email == "" ? true : false}
      >
        Back
      </button>
      <button onClick={handleSubmit} disabled={status}>
        Next
      </button>
    </div>
  );
};

export default Step2;
