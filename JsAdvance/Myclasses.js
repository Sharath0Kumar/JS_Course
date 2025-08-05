// ES6

// class User  {
//     constructor(username , email , password){
//         this.username = username
//         this.email = email
//         this.password = password
//     }

//     encryptPassword (){
//         return `${this.password}abc`
//     }
//     toUpper(){
//         return`${this.username.toUpperCase()}`
//     }
// }

// const Sharath  =new User("Sharath","Sharath@gmail.com","123")
// console.log(Sharath.encryptPassword());
// console.log(Sharath.toUpper());


// behind the scene 

function User(username,email,password){
    this.username = username
    this.email = email
    this.password = password
}

User.prototype.encryptPassword = function (){
    return `${this.password}abc`
}

User.prototype.toUpper = function (){
    return`${this.username.toUpperCase()}`
}

const Sharath1  =new User("Sharath","Sharath@gmail.com","123")
console.log(Sharath1.encryptPassword());
console.log(Sharath1.toUpper());
