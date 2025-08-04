const myObject =  {
    js : "javaScript",
    cpp : "C++",
    rb : "Ruby",
    swift : "Swift by Apple"
}

for (const key in myObject) {
    // console.log(`${key} shortcut is for ${myObject[key]}`);
}

const programming = ['js','rb','py','java','cpp']
for (const key in programming) {
    // console.log(programming[key]);
}

const map = new Map()
map.set('Superman','Dc')
map.set('Ironman','Marvel')
map.set('Shakthiman','Indian')
map.set('Superman','Dc')

for (const key in map ) { 
// console.log(key);
}

const coding = ['js','rb','java','py','cpp']

coding.forEach( function  (val) {
    // console.log(val);
})

coding.forEach( (item)=> {
    // console.log(item); 
})

// function printMe (item){
    // console.log(item); 
// }
// coding.forEach(printMe)

coding.forEach( (item, index ,arr) => {
    // console.log(item, index, arr);
})

const myCoding = [
    {
        languageName : "JavaScript",
        languageFileName : "js"
    },
    {
        languageName : "Java",
        languageFileName : "java"
    },
    {
        languageName : "Python",
        languageFileName : "py"
    },
]

myCoding.forEach( (item) => {
    // console.log(item.languageName);
})
// foreach doesnot return values 

const values= coding.forEach( (item)=>{
    return item
})
// console.log(values);

const myNums=[1,2,3,4,5,6,7,8,9,10]

// const newNums = myNums.filter( (num)=> num>4)
// console.log(newNums);

// const newNums = myNums.filter( (num)=>{
//     return num > 4
// })

// const newNums = []

// myNums.forEach ((num) => {
//     if(num > 4){
//         newNums.push(num)
//     }
// } )

// console.log(newNums);

// let userBooks = books.filter( (bk) => bk.genre === 'History')
// userBooks = books.filter( (bk) => {
// return bk.publish >= 2000 && genre =='Histroy'})

const myNumbers = [1,2,3,4,5,6,7,8,9,10]
// map fnc will return value on its own
// const newNums = myNumbers.map( (num) => { return num + 10} )

const newNums = myNumbers
                        .map( (num) => num * 10)
                        .map( (num) => num + 1)
                        .filter( (num) => num >= 40)

// console.log(newNums);

// reudce fncs 
const myNums1 = [1,2,3]

// const myTotal = myNums1.reduce(function (acc , currval) { 
//     console.log(`acc : ${acc} and currval : ${currval}`);
    
//     return acc + currval
// },0)

const myTotal = myNums1.reduce( (acc,currval) => acc + currval,0)
// console.log(myTotal);

const shoppingCart =[
    {
    itemName : 'js Course',
    price : 2999
},
 {
    itemName : 'py Course',
    price : 999
},
 {
    itemName : 'Mobile dev Course',
    price : 5999
},
 {
    itemName : 'Data science Course',
    price : 12999
}
]

const priceToPay = shoppingCart.reduce ( (acc,item) => acc + item.price, 0)
console.log(priceToPay);
