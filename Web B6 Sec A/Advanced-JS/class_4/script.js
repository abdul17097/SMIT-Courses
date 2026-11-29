// Synchrnous & Asynchronous

// console.log("First ");
// console.log("Second ");
// console.log("Third ");

// console.log("Start");

// const start = Date.now(); // save the current time (in ms)
// while (Date.now() - start < 3000) {
//   // keep looping until 3 seconds pass
// }

// console.log("After waiting");
// console.log("End");

// console.log("Start");

// setTimeout(() => {
//   console.log("Oeration Completed");
// }, 3000);

// console.log("End");

// Promise
// const yourPromise = new Promise((resolve, reject) => {
//   let isCourseCompleted = false;

//   if (isCourseCompleted) {
//     resolve("You are Lucky");
//   } else {
//     reject("You are BadQismat");
//   }
// });

// yourPromise
//   .then((message) => console.log(message))
//   .catch((error) => console.log(error))
//   .finally(() => {
//     console.log("Promise Completed");
//   });

// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then((result) => {
//     return result.json();
//   })
//   .then((data) => {
//     console.log(data);
//   });

// console.log(response);
// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then((result) => result.json())
//   .then((data) => {
//     console.log(data); // Logs the actual products object
//   })
//   .catch((error) => {
//     console.error("Error fetching data:", error);
//   });

// console.log("Start");
// const result = async () => {
//   let posts = await fetch("https://jsonplaceholder.typicode.com/posts");
//   let data = await posts.json();
//   //   console.log(data);

//   data?.forEach((element) => {
//     console.log(element.title);
//   });
// };

// result();

console.log("End");

(function () {
  console.log("Hello world");
})();
