import React from "react";

const Button = ({ className, btnname, handleSubmit,icon,type }) => {
  return (
    <button className={className} onClick={handleSubmit} type={type}>
      {icon} {btnname}
    </button>
  );
};

export default Button;
