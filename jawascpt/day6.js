// singleton 

// object literals

const mySymb = Symbol("key1")
const JsUsers = {
    name : "Sharath",
    "full name" : "Sharath kumar",
    [mySymb] : "mykey1",
    age: 20,
    location : "udupi",
    email : "sharath@google.com",
    isLoggedIn : false,
    lastLoginDays : ["Monday", "Tuesday"]
}

// console.log(JsUsers.email);
// console.log(JsUsers["email"]);
// console.log(JsUsers["full name"]);
// console.log(JsUsers [mySymb]);

JsUsers.email= "Sharathkumar@gmail.com"

// Object.freeze(JsUsers)
JsUsers.email= "Sharathkumar1@gmail.com"
// console.log(JsUsers);

JsUsers.greeting = function() {
    // console.log("Hello ji");
    
}

JsUsers.greetingTwo = function() {
    // console.log(`Hello ji, ${this.name}`);
    
}
// console.log(JsUsers.greeting());
// console.log(JsUsers.greetingTwo());

const tenderUser =new Object ()

tenderUser.id = "123wee"
tenderUser.name ="Sharath"
tenderUser.isLoggedIn =false
// console.log(tenderUser);

const regularUser = {
    email:"sharath@gamil.com",
    fullname : {
        userName : {
            firstname : "Sharath",
            lastName : "Kumar"
        }
    }
}

// console.log(regularUser.fullname.userName.firstname);

const obj1 = {1 : "a", 2 : "b"}
const obj2 = {3 : "a", 4 : "b"}

// const obj3 = {obj1,obj2}

// const obj3 = Object.assign({},obj1,obj2)
const obj3 = {... obj1, ...obj2}

// console.log(obj3);

const Users = [
    {
    id : 1,
    email : "SharathKumar@google.com"
    },
    {
        id : 1,
        email : "SharathKumar@google.com"
        },
    {
        id : 1,
       email : "SharathKumar@google.com"
        },
]

Users[1].email
// console.log(tenderUser);

// console.log(Object.keys(tenderUser));
// console.log(Object.values(tenderUser));
// console.log(Object.entries(tenderUser));

// console.log(tenderUser.hasOwnProperty('isLoggedIn'));

// destructing

const course = {
    courseName : "Maths",
    price : "999",
    courseInstructor : "Sharath"
}

const {courseInstructor : abc} = course

console.log(abc);

// {
//     "name" : "Sharath",
//     "courseName" : "msthd",
//     "price" : "free"
// }
