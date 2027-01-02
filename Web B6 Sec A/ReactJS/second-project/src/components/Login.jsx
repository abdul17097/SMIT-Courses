import React from "react";

export const Login = () => {
  const handleSumbit = (event) => {
    event.preventDefault();
    console.log("Form Submitted");
  };
  return (
    <div>
      <h1>Login</h1>
      <form action="" onSubmit={handleSumbit}>
        <label htmlFor="">Email</label> <br />
        <input type="email" />
        <br />
        <label htmlFor="">Password</label> <br />
        <input type="password" />
        <br />
        {/* <input type="submit" /> */}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
