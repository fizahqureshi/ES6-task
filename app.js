// global scope
var x = "ES6 task";
let y = "ES6 task";
const z = "ES6 task";
console.log(x);
console.log(y);
console.log(z);

// function scope
function myFunction() {
   var a = "jawan pakistan";
   let b = "module b";
   const c = "web & app dev";
  console.log(a); 
  console.log(b); 
  console.log(c); 
}
myFunction();
console.log(a);
console.log(b);
console.log(c); // inside the function its working but outside the function it gives uncaught reference error

//block scope
if (true) {
  var d = "fiza";
  let e = "soha";
  const f = "zimal";
}
console.log(d); 
console.log(e); 
console.log(f); 
//var is not block-scoped it escapes the if block and can be accessed outside. let and const are block-scoped they only exist inside the block so trying to access them outside throws a ReferenceError.

//hoisting with var
console.log(g); 
var g = 10;
console.log(g); 
//var before declaration is undefined. After set it g = 10 it shows 10.

//hoisting with let
console.log(h); 
let h = 5;
console.log(h); 

//hosting with const
console.log(b); 
const b = 10;
console.log(b); 
//hoisting with let and const before declariation throws a reference error

// redeclariation 
var x = 10;
var x = 20; 
console.log(x); //Working the second var just overwrites the first one.
// let i= 10;
// let i = 20; // Syntax error identifier i has already been declared let does not allow redeclaration in the same scope.
// const j = 10;
// const j = 20; // Syntax error identifier j has already been declared same as let even stricter because const also cannot be reassigned.

//reassignment
var k = 10;
k = 20; 
console.log(k); // Working var allows reassignment.

let l = 30;
l = 40; 
console.log(l); // Working let allows reassignment.

const m = 50;
m = 60; // typeError const cannot be reassigned after its initial value.


// temporal dead zone(tdz)
{
  console.log(n); 
  let n = 10;
  console.log(n); 
}

{
  console.log(o); 
  const o = 20;
  console.log(o); 
}
//let and const exist in memory but are locked away until the line where you declare them. that’s why logging them early gives a reference error.

// when to use var let and const
//var
function greet() {
  if (true) {
    var message = "Hello";
  }
  console.log(message); // var is good for function scoped variables.
}
greet();
//let
if (true) {
  let count = 98;
  console.log(count); 
}
console.log(count); // let is good for block scoped variables.
//const
const PI = 3.14159;
function calculateArea(radius) {
  return PI * radius * radius;
}
console.log(calculateArea(5)); // const is good for fixed values like  constant
// inshort
//var lives everywhere in the function or globally.
// let lives only inside the curly braces {} where you write it.
// const same as let but you can’t change its value.


//string interpolation
let firstName = "Jawan";
let lastName = "pakistan";
let fullName = `${firstName} ${lastName}`;
console.log(fullName); 
//backticks ` not quotes ' " are used for template literals. ${ } is used to insert variables inside the string.

// multi line string
let address = `
block 8
clifton
karachi
`;
console.log(address);
//no need for \n new line just press enter inside the backticks `.

// simple expression
let num1 = 72;
let num2 = 8;
let result = `The sum of ${num1} and ${num2} is ${num1 + num2}.`;
console.log(result);
//key point... inside a template literal, you can put expressions like ${num1 + num2} directly.

// function calls
function multiply(a, b) {
  return a * b;
}
let num3 = 6;
let num4 = 7;
let result1 = `The product of ${num1} and ${num2} is ${multiply(num1, num2)}.`;
console.log(result1);
//Function multiply calculates the product.inside the template literal, ${multiply(num1, num2)} runs the function and inserts the result directly into the string.

// creating a tagged tempkate
function logTag(strings, ...values) {
  console.log("Strings:", strings);
  console.log("Values:", values);
}
let name = "fiza";
let age = 19;
logTag`My name is ${name} and I am ${age} years old.`;
//a tag function lets you customize how template literals work. instead of just making a string, you can process parts of it.


// formatting
function toUpper(strings, ...values) {
  let result = "";
for (let i = 0; i < strings.length; i++) {
    result += strings[i];          
    if (i < values.length) {
      result += values[i];       
    }
  }
  return result.toUpperCase();
}
let name1 = "fiza";
let city = "karachi";
let message = toUpper`Hi my name is ${name} and I live in ${city}.`;
console.log(message);
//the function toUpper receives the template parts.it rebuilds the string.then we call .toUpperCase() to make everything uppercase.

// conditional logic
let currentHour = new Date().getHours();
let message1 = `${currentHour < 12 ? "Good morning!" : "Good afternoon!"}`;
console.log(`It is ${currentHour} o'clock. ${message1}`);

// loops within template literals
let shoppingList = ["dresses", "heels", "perfumes", "jewellery"];
let htmlList = `
  <ul>
    ${shoppingList.map(item => `<li>${item}</li>`).join("")}
  </ul>
`;
console.log(htmlList);

// escaping backtick
let text = `This string contains a backtick: \``;
console.log(text);


// nested template lieteral
let tableData = [
  ["khaadi", "tom ford", "jimmy choo"],
  ["nishat", "gucci", "ysl"],
  ["outfitters", "burberry", "dior"]
];
let table = `
  <table border="1">
    ${tableData
      .map(
        row => `
        <tr>
          ${row.map(cell => `<td>${cell}</td>`).join("")}
        </tr>
      `
      )
      .join("")}
  </table>
`;
console.log(table);
//outer template literal builds the <table>. inside, we use .map() to loop through rows. each row uses another template literal to build <tr> and its <td> cells.

//simple condition
let age2 = 20;
let canVote = age2 >= 18 ? "Yes" : "No";
console.log(canVote);

// even or odd
let number = 7;
let evenOrOdd = number % 2 === 0 ? "Even" : "Odd";
console.log(evenOrOdd);

// grade evalution
let score = 85;
let grade = score >= 90 ? "A" :
            score >= 80 ? "B" :
            score >= 70 ? "C" :
            score >= 60 ? "D" : "F";
console.log(grade);
//check each condition from top to bottom.

//login status
let isLoggedIn = true;
let statusMessage = isLoggedIn && true ? "Welcome back!" : "Please log in";
console.log(statusMessage);

// discount eligibility
let isMember = true;
let purchaseAmount = 150;
let discount = (isMember && purchaseAmount > 100) 
  ? purchaseAmount * 0.10 
  : 0;
console.log(discount);
//isMember && purchaseAmount > 100 checks both conditions.if true apply 10% discount.Otherwise  discount is 0.

// determine max value
function maxValue(a, b) {
  return a > b ? a : b;
}
let result2 = maxValue(65, 45);
console.log(result2); 
//a > b ? a : b  if a is bigger return a. Otherwise return b.

//greeting message
function greet(name) {
  return (!name || name.trim() === "")
    ? "Hello, guest!"
    : `Hello, ${name}!`;
}
console.log(greet("fiza")); 
console.log(greet(""));      
console.log(greet());    


// mapping
let numbers = [1, 2, 3, 4, 5];
let newNumbers = numbers.map(num => num % 2 === 0 ? num * 2 : num * 3);
console.log(newNumbers);
//map() creates a new array with the updated values.

//filtering value
let words = ["cat", "lion", "pen", "moon", "sun"];
let longWords = words.filter(word => word.length > 3 ? true : false);
console.log(longWords);
//filter() keeps items where the condition is true.

// copying array
let originalArray = [1, 2, 3, 4, 5];
let copiedArray = [...originalArray];
console.log("Original:", originalArray);
console.log("Copied:", copiedArray);
console.log(originalArray === copiedArray);
//...originalArray spreads out the elements into a new array.both arrays look the same but are stored separately in memory (false when compared by reference).


// merging arrays
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let mergedArray = [...array1, ...array2];
console.log(mergedArray);
//...array1 spreads out all elements of array1....array2 spreads out all elements of array2.together inside [ ...array1, ...array2 ], they form one combined array.

// adding elements to an array
let number3 = [2, 3, 4];
let updatedNumbers = [1, ...number3, 5];
console.log(updatedNumbers);

//copying object
let originalObject = {
  name: "fiza",
  age: 19,
  city: "karachi"
};

let copiedObject = { ...originalObject };
console.log("Original:", originalObject);
console.log("Copied:", copiedObject);
console.log(originalObject === copiedObject); 

// merging object
let object1 = {
  name: "Ali",
  age: 25,
  city: "karachi"
};

let object2 = {
  age: 24,
  city: "islamabad",
  country: "pakistan"
};
let mergedObject = { ...object1, ...object2 };
console.log(mergedObject);
//if keys overlap, the last object wins

// updateing object properties
let user = {
  name: "ayan",
  age: 19,
  email: "ayan@gmail.com"
};
let updatedUser = {
  ...user,
  email: "ayan123@gmail.com", 
  address: "block 8 clifton" 
};
console.log(updatedUser);
//...user copies all original properties then we overwrite email with a new one


// passing array elements as a arguments
function sum(a, b, c) {
  return a + b + c;
}
let number4 = [5, 10, 15];
let result4 = sum(...numbers);
console.log(result4);
//...numbers spreads the array [5, 10, 15] into sum(5, 10, 15) the function then adds them up and returns the result.

//combining multiple arrays
function combineArrays(...arrays) {
  return [].concat(...arrays); 
}
let result5 = combineArrays([1, 2], [3, 4], [5, 6]);
console.log(result5);
//...arrays  collects all arrays passed into the function  [].concat(...arrays)  spreads each array into concat, merging them into one.


// rest parameter with spread operator
function multiply(factor, ...numbers) {
  return numbers.map(num => num * factor);
}
let result6 = multiply(3, 1, 2, 3, 4, 5);
console.log(result6);

// spread operator with nested structures
let nestedArray = [[1, 2], [3, 4], [5, 6]];
let copiedArray1 = [...nestedArray];
copiedArray1[0][0] = 99;
copiedArray1[1].push(7);
console.log("Original:", nestedArray);
console.log("Copied:", copiedArray1);

// sum function
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3));        
console.log(sum(10, 20));        
console.log(sum(5, 10, 15, 20)); 
console.log(sum()); 
//...numbers gathers all arguments into an array reduce() adds them up starting from 0.  


// average function
function average(...numbers) {
  if (numbers.length === 0) return 0; 
  let sum = numbers.reduce((total, num) => total + num, 0);
  return sum / numbers.length;
}
console.log(average(10, 20, 30));     
console.log(average(5, 15));        
console.log(average(2, 4, 6, 8, 10)); 
console.log(average()); 
//...numbers collects all arguments into an array reduce() adds them up. Divide the sum by numbers. length to get the average.If no numbers are passed, it returns 0.   

//first and rest
let numbers6 = [10, 20, 30, 40, 50];
let [first, ...rest] = numbers6;
console.log("First:", first);
console.log("Rest:", rest);
//[first, ...rest] = numbers  first gets the first element (10). rest gets an array of the remaining elements ([20, 30, 40, 50]).

//skip and rest
let colors = ["red", "blue", "green", "yellow", "purple"];
let [ , , ...remainingColors] = colors;
console.log("Remaining colors:", remainingColors);
//[ , , ...remainingColors] → skips the first two elements  remainingColors gets everything after them.

//basic destructuring
let person = {
  name5: "Ahmmed",
  age: 23,
  email: "ahmed@gmail.com",
  address: "block 8"
};
let { name5, email, ...rest1} = person;
console.log("Name:", name);
console.log("Email:", email);
console.log("Rest:", rest1);


// nested destructring
let student = {
  id: 101,
  name6: "hunain",
  grades: [90, 85, 88],
  info: {
    age: 20,
    major: "Computer Science"
  }
};
let { id, name6, info: { major }, ...rest2 } = student;

// Log results
console.log("ID:", id);
console.log("Name:", name6);
console.log("Major:", major);
console.log("Rest:", rest2);

// filter even numbers
function filterEven(...numbers) {
  return numbers.filter(num => num % 2 === 0);
}
console.log(filterEven(1, 2, 3, 4, 5, 6));   
console.log(filterEven(10, 15, 20, 25));    
console.log(filterEven(7, 9, 13));   
//...numbers collects all arguments into an array. .filter(num => num % 2 === 0) keeps only the even ones.     

// combine and sort arrays
function combineAndSort(...arrays) {
  let combined = [].concat(...arrays);
  return combined.sort((a, b) => a - b);
}
console.log(combineAndSort([3, 1], [5, 2], [8, 7]));  
console.log(combineAndSort([10, 4], [6], [9, 1]));  
//...arrays collects all given arrays. [].concat(...arrays) merges them into a single array. .sort((a, b) => a - b) sorts numbers in ascending order.

// basic destructring 
let fruits = ["apple", "banana", "cherry"];
let [firstFruit, secondFruit, thirdFruit] = fruits;
console.log("First Fruit:", firstFruit);
console.log("Second Fruit:", secondFruit);
console.log("Third Fruit:", thirdFruit);

//skippping element
let colors1 = ["red", "green", "blue", "yellow"];
let [primaryColor, , tertiaryColor] = colors1;
console.log("Primary Color:", primaryColor);
console.log("Tertiary Color:", tertiaryColor);

//rest operator
let numbers3 = [1, 2, 3, 4, 5];
let [firstNumber, ...remainingNumbers] = numbers3;
console.log("First Number:", firstNumber);
console.log("Remaining Numbers:", remainingNumbers);

//basic destructring
let person1 = {
  name7: "ali",
  age3: 25,
  city2: "lahore"
};
let { name7, age3, city2 } = person1;
console.log("Name:", name7);
console.log("Age:", age3);
console.log("City:", city2);


// renaming variables
let car = {
  make: "Ford",
  model: "Mustang",
  year: 2025
};
let { make: carMake, model: carModel, year: carYear } = car;
console.log("Car Make:", carMake);
console.log("Car Model:", carModel);
console.log("Car Year:", carYear);


//default value
let settings = {
  theme: "dark"
};
let { theme, language = "English" } = settings;
console.log("Theme:", theme);
console.log("Language:", language);
//language = English if the language property is missing, it uses "English" by default. theme is taken directly from the object.

// array of array
let nestedArray1 = [[1, 2], [3, 4], [5, 6]];
let [[q], [r], [s]] = nestedArray1;
console.log("q:", q);
console.log("r:", r);
console.log("s:", s);

// object within an object
const userProfile = {
  username: "aroush",
  details: {
    email6: "aroush@gmail.com",
    address6: "dha phase 2"
  }
};
const { username, details: { email6, address6 } } = userProfile;
console.log(username); 
console.log(email6);  
console.log(address6); 
//Creating an object with a nested object (details). Using nested destructuring to directly extract username, email, and address. Logging them individually.


// mix of array and object
const data = {
  id1: 101,
  info: [
    { name8: "Alice" },
    { age4: 25 }
  ]
};
const { id1, info: [{ name8 }, { age4 }] } = data;
console.log(id1);  
console.log(name8); 
console.log(age4); 

// array parameters
function printCoordinates([x, y]) {
  console.log("x:", x);
  console.log("y:", y);
}
printCoordinates([10, 20]);
printCoordinates([5, 15]);
printCoordinates([0, 0]);


//object parameter
function displayUser({ name, age }) {
  console.log(name, age);
}
displayUser({ name: "elaya", age: 25 });
displayUser({ name: "ilham", age: 30 });  
displayUser({ name: "arham", age: 22 }); 


//list property name// Create a book object
const book = {
  title: "leaves of grass",
  author: "walt whitman",
  year: 1855
};
const keys = Object.keys(book);
console.log(keys); 

//count properties
const student1 = {
  name: "Ali",
  age: 14,
  grade: "9th",
  school: "IIFE"
};
const keys1 = Object.keys(student);
const numberOfProperties = keys1.length;
console.log(numberOfProperties); 

//iterate keys
const product = {
  name: "Laptop",
  price: 70000,
  category: "Electronics"
};
const keys2 = Object.keys(product);
keys2.forEach(key => {
  console.log(`${key}: ${product[key]}`);
});

//list property values
const movie = {
  title: "Teefa in Trouble",
  director: "Ahsan Rahim",
  year: 2018,
  genre: "Action-Comedy"
};
const values = Object.values(movie);
console.log(values);


// sum values
const scores = {
  math: 85,
  science: 90,
  english: 78
};
const values2 = Object.values(scores);
const total = values2.reduce((sum, value) => sum + value, 0);
console.log(total); 

// iterate over values
const user6 = {
  username: "ahmed_khan",
  email: "ahmed.khan@gmail.com",
  location: "Karachi"
};
const values8 = Object.values(user6);
values8.forEach(value => console.log(value));

//list entries
const car2 = {
  make: "Tesla",
  model: "Model 3",
  year: 2024
};
const entries = Object.entries(car2);
console.log(entries);

//convert object to array
const person2 = {
  firstName: "Ayesha",
  lastName: "Khan",
  age: 25
};
const entries2 = Object.entries(person2);
console.log(entries2);
//Object.entries(obj)  returns an array of [key, value] pairs. Useful for looping over both keys and values.

//iterate over entries
const setting = {
  theme: "dark",
  notifications: true,
  privacy: "high"
};
const entries3 = Object.entries(setting);
entries3.forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});
//Object.entries(obj)  returns [key, value] pairs. we can use array destructuring ([key, value]) to easily access both .Great for looping when we need both property name and value.

//filter keys
const inventory = {
  apples: 15,
  bananas: 8,
  oranges: 12,
  grapes: 5
};
const result8 = Object.keys(inventory).filter(key => inventory[key] > 10);
console.log(result8);
//Object.keys(obj)  returns an array of keys. Use filter() to check each key’s value. Access value with inventory[key].

//transforms values
const temperatures = {
  morning: 20,
  afternoon: 30,
  evening: 25
};
const fahrenheitArray = Object.entries(temperatures).map(([key, value]) => {
  return [key, (value * 9/5) + 32]; // Celsius → Fahrenheit
});
const fahrenheitTemps = Object.fromEntries(fahrenheitArray);
console.log(fahrenheitTemps);
//Object.entries(obj)  gives [key, value] pairs for iteration. map()  transforms each pair (here Celsius  Fahrenheit). Object.fromEntries(array)  converts the array of pairs back to an object.Formula: F = C × 9/5 + 32


//key value swap
// Create roles object with Muslim names
const roles = {
  admin: "Fiza",
  editor: "Ahmed",
  viewer: "Sara"
};
const swappedArray = Object.entries(roles).map(([key, value]) => [value, key]);
const swappedRoles = Object.fromEntries(swappedArray);
console.log(swappedRoles);
//Object.entries(obj)  returns [key, value] pairs. map()  used here to swap keys and values. Object.fromEntries(array)  converts the array back to an object.

//simple callback
const printGreeting = (message) => {
  console.log(message);
};

const greet = (name, callback) => {
  const message = `Hello, ${name}! Welcome.`;
  callback(message);
};

greet("Fiza", printGreeting);


//Asynchronous Callback:
const displayData = (data) => {
  console.log("Data received:", data);
};
const fetchData = (callback) => {
  const data = { id: 1, name: "Fiza", role: "admin" };
  setTimeout(() => {
    callback(data);
  }, 2000); 
};
fetchData(displayData);
//setTimeout  simulates a delayed asynchronous operation. Callback function  passed to fetchData and called once data is ready. displayData(data)  logs the fetched data.


// simple arrow function
const add = (a, b) => a + b;
console.log(add(3, 5));
//Arrow function syntax: (parameters) => expression  Short form returns the value implicitly (no need for return or {}). add(3, 5)  returns 8.

//varaiable scope
const outer = () => {
  const x = "Hello!";
  const inner = () => {
    console.log(x);
  };
  inner();
};
outer();
//Closure: inner function can access variables from its outer function. x is declared in outer but accessible in inner. Calling outer() automatically calls inner() and logs x.

//closure
const createCounter = () => {
  let count = 0; 
  return () => {
    count++;
    console.log(count);
  };
};
const counter1 = createCounter();
const counter2 = createCounter();
counter1(); 
counter1(); 
counter2(); 
counter1(); 
counter2(); 
//Closure: The inner function retains access to count even after createCounter finishes execution.Each call to createCounter() creates a new independent count variable. counter1 and counter2 maintain separate states.


//default parameter with other arguments
const calculateArea = (width = 10, height = 5) => {
  return width * height;
};
console.log(calculateArea(7, 3)); 
console.log(calculateArea()); 
//Default parameters: (width = 10, height = 5)  used if no arguments are passed. Returns area = width × height. Calling with arguments overrides defaults.Calling without arguments uses default values.


//square numbers
const numbers9 = [1, 2, 3, 4, 5];
const squaredNumbers = numbers9.map(num => num ** 2);
console.log(squaredNumbers);
//map()  creates a new array by transforming each element. num ** 2  squares each number. Original array numbers is not modified.


//log numbers
const numbers7 = [1, 2, 3, 4, 5];
numbers7.forEach(number => console.log(number));


// log words lenght
const words5 = ["apple", "banana", "cherry"];
words5.forEach(word => console.log(word.length));

//Concatenate Strings:
const words8 = ["Hello", "world", "this", "is", "JavaScript"];
const sentence = words8.reduce((acc, word) => acc + " " + word, "");
console.log(sentence.trim());

// simple promise
const delay = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};
delay(2000).then(() => console.log("Hello, world!"));

// promise chain
const fetchData1 = () => {
  return new Promise((resolve, reject) => {
    const data = { id: 1, name: "Fiza", role: "admin" };
    resolve(data);
  });
};
fetchData1().then((data) => console.log("Fetched data:", data));

//error handling
const fetchUserData = (user) => {
  return new Promise((resolve, reject) => {
    if (user.age === undefined) {
      reject("Error: Age property is missing!");
    } else {
      resolve(user);
    }
  });
};
fetchUserData({ name: "Fiza", age: 25 })
  .then((data) => console.log("User data:", data))
  .catch((error) => console.log(error));
fetchUserData({ name: "Ahmed" })
  .then((data) => console.log("User data:", data))
  .catch((error) => console.log(error));
 //Promise can resolve for success or reject for error. reject() is used to handle missing/invalid data. .catch() handles errors from rejected promises. 

 //Simulate network request
const getWeather = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const success = Math.random() > 0.5; 
      if (success) {
        resolve({ temperature: 28, condition: "Sunny" });
      } else {
        reject("Error: Failed to fetch weather data!");
      }
    }, 1000); 
  });
};
getWeather()
  .then((data) => console.log("Weather data:", data))
  .catch((error) => console.log(error));
  //setTimeout simulates network latency. Promise resolves on success and rejects on error. .then() handles the resolved value. .catch() handles the rejected value.


  
  //Simple async Function
const delay1 = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const sayHello = async () => {
  await delay1(2000); 
  console.log("Hello, world!");
};
sayHello();
//async function  allows use of await inside it. await pauses execution until the promise resolves.delay(2000) simulates a 2-second delay.


//fetch data with async await
const fetchUserData1 = (user) => {
  return new Promise((resolve, reject) => {
    if (user.age === undefined) {
      reject("Error: Age property is missing!");
    } else {
      resolve(user);
    }
  });
};
const getUserData = async (user) => {
  try {
    const data = await fetchUserData1(user);
    console.log("User data:", data);
  } catch (error) {
    console.log(error);
  }
};
getUserData({ name: "Fiza", age: 25 });
getUserData({ name: "Ahmed" });
//async function allows use of await to pause until the promise resolves. try/catch  handles errors from rejected promises. fetchUserData(user) returns a promise that may resolve or reject.


//fetch and process the data
const fetchUser = () => {
  return new Promise((resolve) => {
    const user = { name: "Fiza", age: 25 };
    setTimeout(() => resolve(user), 1000);
  });
};

const fetchPosts = (user) => {
  return new Promise((resolve) => {
    const posts = [
      { id: 1, title: "Post 1 by " + user.name },
      { id: 2, title: "Post 2 by " + user.name }
    ];
    setTimeout(() => resolve(posts), 1000);
  });
};
const getUserAndPosts = async () => {
  try {
    const user = await fetchUser();
    console.log("User:", user);

    const posts = await fetchPosts(user);
    console.log("Posts:", posts);
  } catch (error) {
    console.log("Error:", error);
  }
};
getUserAndPosts();
//Promises simulate asynchronous operations (like fetching data). async/await  makes chaining Promises easier to read. fetchUser()  returns a promise with user data.fetchPosts(user)  returns a promise with posts for that user. try/catch  handles any errors from async operations.


//Error Handling in async/await
const fetchUser2 = (found = true) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (found) {
        resolve({ name: "Fiza", age: 25 });
      } else {
        reject("Error: User not found!");
      }
    }, 1000); 
  });
};
const getUserInfo = async (found) => {
  try {
    const user = await fetchUser2(found);
    console.log("User data:", user);
  } catch (error) {
    console.log(error);
  }
};
getUserInfo(true);
getUserInfo(false);
//Promise can resolve with data or reject with an error. async/await makes asynchronous code easier to read. try/catch handles errors from rejected promises.

//simulates api calls
const apiCall = (id) => {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 2000) + 500;
    setTimeout(() => {
      const success = Math.random() > 0.2; 
      if (success) {
        resolve(`Data from API call ${id}`);
      } else {
        reject(`Error: API call ${id} failed`);
      }
    }, delay);
  });
};
const getData = async () => {
  try {
    const result1 = await apiCall(1);
    console.log(result1);

    const result2 = await apiCall(2);
    console.log(result2);

    const result3 = await apiCall(3);
    console.log(result3);
  } catch (error) {
    console.log(error);
  }
};

getData();
//Promises simulate asynchronous API calls with setTimeout. Random delay using Math.random() to mimic network latency. async/await → calls happen in sequence, waiting for each to complete. try/catch → handles errors from rejected promises.














































