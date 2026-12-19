import "./App.css";

function App() {
  const name = "Kamran";
  const price = 12;
  const isAdmin = false;
  const students = ["test1", "test2", "test3", "test4"];

  function displayName() {
    return name;
  }

  const styles = {
    color: "white",
    backgroundColor: "black",
  };
  return (
    <>
      <h1 style={styles}>Wecome To {name}</h1>
      {price + 2}
      <p className="para" id="para">
        Your name is {displayName()}
      </p>
      <p>Your Role is {isAdmin ? "Admin" : "User"}</p>
      <ul>
        {students.map((stu) => (
          <li>{stu}</li>
        ))}
      </ul>
      {/* <Hero /> */}
    </>
  );
}

export default App;
