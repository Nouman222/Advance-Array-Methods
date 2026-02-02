// Level 1: Warm-up Tasks 
// 1
// ️ map 
// You have an array of numbers: 
// [1, 2, 3, 4, 5] 
// Task: 
// Create a new array where each number is multiplied by 3. 
let l1Task = [1, 2, 3, 4, 5] 
let c1Task = l1Task.map((e) => e * 3)
console.log("Task 1")
console.log(c1Task);


// 2
// ️ filter 
// You have an array: 
// [12, 5, 8, 130, 44] 
// Task: 
// Return only the numbers greater than 10. 
let arr2 = [12, 5, 8, 130, 44] 
let arr2Filter = arr2.filter((e) => e > 10 )
console.log("Task 2")
console.log(arr2Filter);

// 3
// ️ forEach 
// You have: 
// ["apple", "banana", "mango"] 
// Task: 
// Print each fruit in this format: 
// Fruit: apple
let fruit = ["apple", "banana", "mango"] 
console.log("Task 3")
fruit.forEach((e) => console.log(e))

// 4
// ️ map 
// You have an array of users: 
// const users = [ 
// { name: "Ali", age: 22 }, 
// { name: "Sara", age: 18 }, 
// { name: "Ahmed", age: 25 } 
// ]; 
// Task: 
// Create a new array that contains only the names.
const users = [ 
{ name: "Ali", age: 22 }, 
{ name: "Sara", age: 18 }, 
{ name: "Ahmed", age: 25 } 
]; 
let names = users.map(user => user.name);
console.log("Task 4");
console.log(names)

// 5
// ️ filter 
// Using the same users array above 
// Task: 
// Return only users who are 18 or older.
let adults = users.filter(user => user.age >= 18);
console.log("Task 5");
console.log(adults)

// 6
// ️ find 
// You have: 
// const products = [ 
// { id: 1, name: "Laptop" }, 
// { id: 2, name: "Phone" }, 
// { id: 3, name: "Tablet" } 
// ]; 
// Task: 
// Find the product with id === 2.
const products = [ 
{ id: 1, name: "Laptop" }, 
{ id: 2, name: "Phone" }, 
{ id: 3, name: "Tablet" } 
]; 
let findProduct = products.find((e) => e.id===2 )
console.log("Task 6")
console.log(findProduct)


// Level 3: Logic-Thinking Tasks 
// 7
// ️ every 
// You have: 
// const scores = [70, 85, 90, 60]; 
// Task: 
// Check if all scores are above 50. 
const scores = [70, 85, 90, 60]; 
let allAbove50 = scores.every(score => score > 50);
console.log("Task 7");
console.log(allAbove50);


// 8
// ️ some 
// You have: 
// const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"]; 
// Task: 
// Check if at least one email is a Gmail account. 
const emails = ["test@gmail.com", "hello@yahoo.com", "admin@gmail.com"]; 
const hasGmail = emails.some(email => email.includes("@gmail.com"));
console.log("Task 8");
console.log(hasGmail);















