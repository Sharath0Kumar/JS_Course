// arrays

const myArray =[0,1,2,3,4,5]
const myHeros =["sharath", "BAtman"]
const myArray2 = new Array(1,2,3,4)

// console.log(myArray[0]);

// myArray.push(6)
// myArray.pop()
// myArray.unshift(9)
// myArray.shift()
// console.log(myArray.includes(9));
// console.log(myArray.indexOf(9));
// console.log(myArray.indexOf(3));

const newArray =myArray.join()
// console.log(myArray);
// console.log(typeof newArray);

// console.log("A ", myArray);

// const myn1= myArray.slice(1,3)

// console.log(myn1);
// console.log("B ", myArray);

const myn2= myArray.splice(1,3)
// console.log("C ", myArray);
// console.log(myn2);

const marvelHeros = ["THor", "IronMan","Spiderman"]
const dcHeros =["Suerman", "Flash", "Batman"]
// marvelHeros.push(dcHeros)
// console.log(marvelHeros);

// const allHeros =marvelHeros.concat(dcHeros)
// console.log(allHeros);

const allNewHeros = [...marvelHeros,...dcHeros]
// console.log(allNewHeros);

const anotherArray = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const realAnotherArray = anotherArray.flat(Infinity)
// console.log(realAnotherArray);

console.log(Array.isArray("Sharath"));
console.log(Array.from("Sharath"));
console.log(Array.from({name : "Sharath"}));

let score1= 100
let score2= 200
let score3= 300

console.log(Array.of(score1,score2,score3));
