// Loops (iteration)                      ctrl + d for multicursor    alt + shilf + downarrow for duplicate

for (let i = 0; i <= 10; i++) {
    const element = i; 
    if(element == 5){
        // console.log("5 is better number");
        
    }
    // console.log(element);
}

for (let i = 1; i <=10; i++) {
    // console.log(`Outter Loop value : ${i}`);
    
   for (let j = 1; j <= 10; j++) {
    // console.log(`Inner Loop value : ${j} and inner loop ${i}`);
    // console.log(i + '*' + j + ' = ' + i*j);
    
   }
    
}

let myArray=["Flash", "Batman","Superman"]
// console.log(myArray.length);

for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    // console.log(element);
    
}


// Break and Continue

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        // console.log(`Detected 5`);
        break
    }
//    console.log(`Value of i is ${index}`); 
}

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        // console.log(`Detected 5`);
        continue
    }
//    console.log(`Value of i is ${index}`); 
}

// while
let index =0 
while (index <= 10) {
    // console.log(`Value of index is ${index}`);
    index += 2
}

let myArray2= ['Flash' ,'Batman', 'Superman']
let arr = 0
while (arr < myArray2.length) {
    // console.log(`Value is ${myArray2[arr]}`);
    arr ++
}

// do

let score = 11
do {
    // console.log(`Score is ${score}`);
    score++
} while (score <= 10);

// for of 

const arr1 =[1,2,3,4,5]

for (const num of arr1) {
    // console.log(num);    
}

const greetings = "Hello World !!"
for (const greet of greetings) {
    // console.log(`Each char is ${greet}`);   
}

// Maps 

const map = new Map()
map.set('Superman','Dc')
map.set('Ironman','Marvel')
map.set('Shakthiman','Indian')
map.set('Superman','Dc')

// console.log(map);

for (const [key , value] of map) {
    // console.log(key, ':-' ,value);
}

const myObject = {
    'Game1':'NFS',
    'Game2':'Siderman'
}

// for (const [key, value] of myObject) {
//     console.log(key, ':-' ,value);
    
// }

