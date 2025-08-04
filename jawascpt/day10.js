// if 

// const temperature = 41
// const isUserLoggedIn = true
// if (2 === "2") {
//     console.log("Executed");
    
// }

// if (temperature === 67) {
//     console.log("less than 50");
// }
// else{
//     console.log("temperature greater than 50"); 
// }

// const score = 200
// if(score > 100){
//     const power = "Fly"
//     console.log(`User Power : ${power}`);
// }
// console.log(`User Power : ${power}`);

// const balance = 1000
//  if (balance > 500) console.log("test"),console.log("test2");

// if(balance < 500){
//     console.log("less than 500");
// } else if (balance < 750){
//     console.log("less than 750");
// }else{
//     console.log("less than 1200");  
// }

// const UserLoggedIn = true
// const debitCard = true
// const loggedInFromGoogle = false
// const loggedInFromEmail =true
// if(UserLoggedIn && debitCard){
//     console.log("Allow to buy course"); 
// }
// if (loggedInFromGoogle || loggedInFromEmail) {
//     console.log("User Logged in");
// }

// switch 

// switch (key) {
//     case value:
        
//         break;

//     default:
//         break;
// }

// const month = "March"
// switch (month) {
//     case "Jan":
//         console.log("January");
//         break;
//     case Feb:
//         console.log("Feb");
//         break;
//     case March:
//         console.log("March");
//         break;        
//     case 4:
//         console.log("April");
//         break;        
//     default:
//         break;
// }

// const userEmail = []
// if (userEmail) {
//     console.log("Got user email");
// }
// else {
//     console.log("Don't have user email"); 
// }

// falsy value
// false, 0, -0, BigInt 0n, {},null, undefined,NaN

// truthy value
// "0", 'false'," ", [ ],{ },function(){}

// if (userEmail.length === 0) {
//     console.log("Array is empty");  
// }
// const emptyObj= {}

// if (Object.keys(emptyObj).length === 0){
//     console.log("Object is empty"); 
// }


// Nullish Coalescing Operator (??) : null undefined
let val1;
// val1 = 5 ?? 10
// val1 =null ?? 10
// val1 = undefined ?? 15
val1 = null ?? 10 ?? 15

console.log(val1);

// Terniary Operartor
// condition ? true : false

const iceTeePrice =100
iceTeePrice <= 80 ? console.log("Less than 80") : console.log("more than 80");

