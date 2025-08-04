// Primitive data type
// String, Number, Boolean , null, undefined, Symbol , BigInt

// Refernce (Non Primitive)
// Array, Objects, Functions

// const id = Symbol('123')
// const anotherId = Symbol('123')
// console.log(id === anotherId);

// const bigNumber = 34567856745678n

// const heros=["batman","Sharath","cat"]
// let Myobj ={
//     name : "Sharath123",
//     age : 12,

// }

// const myFunction = function () {
//     console.log("Hello");
    
// }

// console.log(typeof bigNumber);


// Stack(premitive) nd Heap memory(non-premitive)

// let myname="Sharathkumar"

// let anotherName = myname
// anotherName = "ZORO"
// console.log(myname);
// console.log(anotherName);

// let userOne ={
//     email : "sharath@google.com",
//     upi : "user@ybl"
// }

// let userTwo = userOne

// userTwo.email = "User@google.com"
// console.log(userOne.email);
// console.log(userTwo.email);

// const name ="Sharath"
// const repoCount = 50

// console.log(name + repoCount + "Value");

// console.log(`Hello my name is ${name} nd my repo count is ${repoCount} `);

const gameName = new String ('Sharath-1-com')

// console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length);

// console.log(gameName.toLocaleUpperCase());
// console.log(gameName.charAt(2));
// console.log(gameName.indexOf('t'));

// const newString = gameName.substring(0,4)
// console.log(newString);

// const anotherString = gameName.slice(-7,4)
// console.log(anotherString);

const newStringOne = "    Sharath123    "
console.log(newStringOne);

console.log(newStringOne.trim());


const url ="https://Sharath.com/sharath%20Kumar"
 console.log(url.replace('%20','-'));
   
console.log(url.includes('Sharath'));
console.log(url.includes('Sharath12'));

console.log(gameName.split('-'));
