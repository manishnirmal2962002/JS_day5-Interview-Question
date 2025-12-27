//Give an example of closure.

function outerFunction() {
  let count = 0;

  function innerFunction() {
    count++;
    console.log(count);
  }

  return innerFunction;
}

const counter = outerFunction();

counter(); 
counter(); 
counter();

//Explain call(), apply() and, bind() methods. Give an example.
//Call()Method
function greet(city, country) {
  console.log(this.name + " from " + city + ", " + country);
}
const user = { name: "Manish" };
greet.call(user, "Satna", "India");

//apply() Method.
function greet(city, country) {
  console.log(this.name + " from " + city + ", " + country);
}
const User = { name: "Manish" };
greet.apply(User, ["Satna", "India"]);

//bind() methods.
function greet(city) {
  console.log(this.name + " from " + city);
}

const users = { name: "Manish" };

const boundFunction = greet.bind(users, "Satna");
boundFunction();

//Q9.Example of async/await.
async function fetchData() {
  try {
    let response = await fetch("https://api.example.com/data");
    let data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

//Q.What is the for...in loop in JavaScript?

const userr = { name: "Manish", age: 22 };

for (let key in userr) {
  console.log(key, userr[key]);
}
