
// console.log(Math.PI);
// Math.PI  = 5
// console.log(Math.PI);

const descriptor = Object.getOwnPropertyDescriptor(Math,"PI")
// console.log(descriptor);


const sharath = {
    name  :"Sharath",
    age : 25,
    isLoggedIn : false,

    kumarShar: function (){
        console.log(`Error ayega`);
        
    }
}
console.log(Object.getOwnPropertyDescriptor(sharath, "name"));

Object.defineProperty(sharath,'name',{
    // writable : false,
    enumerable : false
})
console.log(Object.getOwnPropertyDescriptor(sharath, "name"));

for (let [key, value] of Object.entries(sharath)) {
    if (typeof value !== 'function') {
         console.log(`${key} : ${value}`);
    } 
   
    
}