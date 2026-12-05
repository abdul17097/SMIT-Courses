// Nullish Coalescing Operator (??)

// let role = undefined;
// let result = role ?? "Guest";

// console.log(result);

// Recursive Functions
// Base and Recursive Case
// function countDown(num) {
//   if (num == 0) {
//     console.log("Finshed!");
//     return;
//   }
//   console.log(num);

//   countDown(num - 1);
// }

// countDown(10);

// Example: Factorial;

// function factorial(n) {
//   if (n === 0 || n === 1) {
//     return 1;
//   }

//   return n * factorial(n - 1);
// }

// console.log(factorial(10));

// var, let, const

// var a;
// console.log(a);

// a = 10;

// console.log(b); // Referance Error

// let b = 20;

// this

const user = {
  name: "Test",
  displayName: function () {
    console.log(this.name);
  },

  address: {
    // name: "Hello",
    greet: function () {
      console.log(this.name);
    },
  },
  //   displayName: () => {
  //     console.log(this.name);
  //   },
};

// user.displayName();
user.address.greet();
