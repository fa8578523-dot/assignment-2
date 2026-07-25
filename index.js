//Convert the string "123" to a number and add 7. (0.5 Grade)
// Output Example: 130

let nume1 ="123";
let result=Number9(st) +7;
console.log(result);

//2 let result =number2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
//• Input Example: 0
//• Output Example: "Invalid"

let value =0;
if (value){
    console.log("invalid");

}


//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
//• Output Example:1, 3, 5, 7, 9

for (let i=1;i<=10;i++){
    if(i%2===0){
        continue;

    }
    console.log(i);
}


 
//4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
//• Input Example: [1, 2, 3, 4, 5]
//• Output Example: [2,4]

let arr =[1,2,3,4,5];
let even =arr.filter(num =>num %2===0);
console.log(even);

//5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
//• Input Example: [1, 2, 3], [4, 5, 6]
//• Output Example: [1, 2, 3, 4, 5, 6]

let arr1=[1,2,3];
let arr2=[4,5,6];
let merged=[arr1,arr2];
console.log(merged);

//6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
//• Input Example: 2
// • Output Example: “Monday”
let day = 2;

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid");
}

//7. Create an array of strings and return their lengths using map method (0.5 Grade)
//• Input: ["a", "ab", "abc"]
//• Output Example: [1, 2, 3]

let words = ["a", "ab", "abc"];

let lengths = words.map(word => word.length);

console.log(lengths); // [1, 2, 3]

//8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
//• Input Example: 15
//• Output Example: “Divisible by both”

function check(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible";
}

console.log(check(15));

//9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
//• Input Example: 5
//• Output Example: 25

const square = num => num * num;

console.log(square(5)); // 25

//10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
//• Input Example: const person = {name: 'John', age: 25}
//• Output Example: 'John is 25 years old'

function personInfo(person) {
  const { name, age } = person;
  return `${name} is ${age} years old`;
}

console.log(personInfo({ name: "John", age: 25 }));
// John is 25 years old

//11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
//• Input Example: 1, 2, 3, 4, 5
//• Output Example: 15
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15


//12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
//• Output Example: “Success”

function successPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}

successPromise().then(result => console.log(result));

//13. Write a function to find the largest number in an array. (0.5 Grade)
//• Input Example: [1, 3, 7, 2, 4]
//• Output Example: 7

function largestNumber(arr) {
  return Math.max(...arr);
}

console.log(largestNumber([1, 3, 7, 2, 4])); // 7

//14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
//• Input Example: name: "John", age: 30}
//• Output Example: ["name", "age"]

function getKeys(obj) {
  return Object.keys(obj);
}

console.log(getKeys({ name: "John", age: 30 }));
// ["name", "age"]

//15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
//• Input: "The quick brown fox"
//• Output: ["The", "quick", "brown", "fox"]

function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox"));
// ["The", "quick", "brown", "fox"]

//B. Part 2: Essay Questions (2.5 Grade):
//1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)

let arr = [1, 2, 3];
arr.forEach(num => console.log(num));

//2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
console.log(a); // undefined
var a = 10;

// console.log(b); // ReferenceError
let b = 20;

//3. What are the main differences between == and ===? (0.5 Grade)

5 == "5"   // true
5 === "5"  // false

//4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
try {
  let x = y;
} catch (error) {
  console.log(error.message);
}

//5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)

let num = Number("10");//10

