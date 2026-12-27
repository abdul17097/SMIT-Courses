import "./App.css";
import Navbar from "./components/Navabr";
import { ProductCard } from "./components/ProductCard";
import { Welcome } from "./components/Welcome";

function App() {
  // const name = "Kamran";
  // const price = 12;
  // const isAdmin = false;
  // const students = ["test1", "test2", "test3", "test4"];
  // const isDark = false;
  // function displayName() {
  //   return name;
  // }

  // const styles = {
  //   color: "white",
  //   backgroundColor: "black",
  // };

  const products = [
    {
      id: 1,
      title: "Laptop",
      description: "High-performance laptop with 16GB RAM and 512GB SSD.",
      availableStock: 10,
      price: 85000,
    },
    {
      id: 2,
      title: "Smartphone",
      description: "Smartphone with 128GB storage and 8GB RAM.",
      availableStock: 25,
      price: 55000,
    },
    {
      id: 3,
      title: "Wireless Headphones",
      description: "Noise-cancelling wireless headphones with clear sound.",
      availableStock: 15,
      price: 8500,
    },
    {
      id: 4,
      title: "Smart Watch",
      description:
        "Smartwatch with fitness tracking and heart rate monitoring.",
      availableStock: 20,
      price: 12000,
    },
    {
      id: 5,
      title: "Keyboard",
      description: "Mechanical keyboard with RGB backlighting.",
      availableStock: 30,
      price: 4500,
    },
  ];

  return (
    <>
      <Navbar cartQuantity={100} />
      <div className="flex flex-wrap justify-around gap-5">
        {products.map((item) => (
          <ProductCard data={item} key={item.id} />
        ))}
      </div>
      {[3, 5, 7, 8, 9, 0, 7].map((item, index) => (
        <p key={index}>Hello {item}</p>
      ))}

      {/* <Welcome name="Waqas" message={"Hope You are doing well!"} />
      <Welcome name="Ali  " message={"Hope You are doing well!"} />
      <Welcome name="Anas" message={"Hope You are doing well!"} /> */}

      {/* <h1 style={styles}>Wecome To {name}</h1>
      {price + 2}
      <p className="para" id="para">
        Your name is {displayName()}
      </p>
      <p>Your Role is {isAdmin ? "Admin" : "User"}</p>
      <ul>
        {students.map((stu) => (
          <li>{stu}</li>
        ))}
      </ul> */}
      {/* <Hero /> */}
      {/* <div className="border-2 mr-10 border-red-900  pb-10  text-6xl font-medium font-serif ">
        hello
      </div> */}
      {/* <div className="border flex  flex-col items-center justify-center gap-[10px] h-[500px] bg-[brown]"> */}
      {/* <div className="border flex flex-wrap justify-around items-center gap-[10px] h-[500px] bg-[brown]"> */}
      {/* <div
        className={`border ${isDark ? "bg-gray-800" : "bg-white"} grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 xl:grid-cols-6 h-[500px] `}
      >
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
        <div className="h-25 border bg-white md:bg-[green] lg:bg-[yellow] xl:bg-[pink] hover:scale-110"></div>
      </div> */}
    </>
  );
}

export default App;
