const score =400
// console.log(score);

const balance = new Number (100)
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));

const annotherNumber =23.5678

// console.log(annotherNumber.toPrecision(3));

const hundreds = 100000
// console.log(hundreds.toLocaleString('en-IN'));

// Maths

// console.log(Math);

// console.log(Math.abs(-4));
// console.log(Math.round(4.2));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.2));

// console.log(Math.min(4,7,2,0,1));
// console.log(Math.max(5,9,2,57,7));

// console.log(Math.random());
// console.log((Math.random()*10)+1);

const min=10
const max=20

// console.log(Math.floor(Math.random() * (max-min + 1)) + min);

// dates 

let myDate = new Date()
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleString());
// console.log(myDate.toLocaleTimeString());

// console.log(typeof myDate);

// let myCreatedDate = new Date(2025,4,13)
let myCreatedDate = new Date(2025,4,13, 5, 3)

// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate =new Date()
// console.log(newDate);
// console.log(newDate.getMonth()+1);


newDate.toLocaleString('default',{
    weekday : "long",
    timeZone : balance
})
