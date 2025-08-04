// scopes
let a=300

if (true) {
    let a= 10
    const b =20
    //  c = 30
    // console.log("Inner :",a);

}

// console.log(a);
// console.log(b);
// console.log(c);

function one (){
    const username = "Sharath"

    function two (){
        const website ="youtube"
        // console.log(username);
        
    }
    // console.log(website);
    // two()
}
// // one ()

// if (true) {
//     const username = "Sharath"
//     if(username === "Sharath"){
        // const website ="  youtube"
        // console.log(username + website);    
    // }
    // console.log(website);
    
// }
// console.log(username);

// ---------------------------------------Intresting 
// console.log(addone(5)
// );

// function addone (num) {
//     return num+1
// }


// const addTwo = function (num) {
//     return num+2
// }
// addTwo(5)

// arrow fncs

const user = {
    username : "Sharath",
    price : 999,

    welcomeMessage : function (){
        console.log(`${this.username}, welcomr to website`);
        console.log(this);
        
    }
}
// user.welcomeMessage()
// user.username="Kumar"
// user.welcomeMessage()

// console.log(this);

// function  chai (){
//     let username = "SharathK"
//     console.log(this.username);
// }
// chai()

const chai =  () => {
    let username = "SharathK"
    console.log(this);
}

// chai ()

// const addTwo = (num1 , num2) => {
//     return num1 + num2
// }
// console.log(addTwo(3,4));

// const addTwo = (num1 , num2) =>  num1 + num2

// const addTwo = (num1, num2 ) => (num1 + num2)

const addTwo = (num1, num2) => ({ username : "Sharath"})
    
console.log(addTwo(3,4));


// Immediately Invoked Function Expression  IIFE

(function chai (){               
    //    named IIFE
console.log(`DB CONNECTED`);

})();

(  (name) => {
console.log(`DB CONNECTED TWO ${name}`);

}) ("Sharath")

