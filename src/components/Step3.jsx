import React from "react";

const Step3 = () => {
  return (
    <div>
      Step3
      <label>Fullname-{localStorage.getItem("fullname")}</label>
      <label>Email-{localStorage.getItem("email")}</label>
      <label>Role-{localStorage.getItem("role")}</label>
      <label>ATC-{localStorage.getItem("atc")}</label>
    </div>
  );
};

export default Step3;
