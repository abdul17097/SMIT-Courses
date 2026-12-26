import React from "react";

export const Welcome = ({ name, message }) => {
  console.log(name);

  return (
    <div>
      Welcome {name}. {message}
    </div>
  );
};
