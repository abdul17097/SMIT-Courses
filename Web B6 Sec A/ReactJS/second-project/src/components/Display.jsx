export const Display = () => {
  const handleName = (name) => {
    alert(`Your name is ${name}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      console.log("Form Submitted");
    }
  };
  return (
    <div>
      <h2>Display Component</h2>
      <input onKeyDown={handleKeyDown} type="text" placeholder="search" />
      <br />
      {/* <button onClick={handleName} style={{ cursor: "pointer" }}>
        Show Name
      </button> */}
      <button onClick={() => handleName("waqas")} style={{ cursor: "pointer" }}>
        Show Name
      </button>
      {/* <button onClick={() => alert("xyz")} style={{ cursor: "pointer" }}>
        Show Name
      </button> */}
      <label htmlFor="">Name:</label>
      <input
        type="text"
        placeholder="enter your name"
        onChange={(event) => console.log(event.target.value)}
      />
    </div>
  );
};
