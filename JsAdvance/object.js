function multiplyBy5 (num){
    return num*5
}

multiplyBy5.power = 2
// console.log(multiplyBy5(5));
// console.log(multiplyBy5.power);
// console.log(multiplyBy5.prototype);


function createUser(username, score){
    this.username = username
    this.score = score
}

createUser.prototype.increment = function (){
    this.score ++
}

createUser.prototype.printMe = function (){
    console.log(`Score : ${this.score}`);
    
}
const sharath = new createUser("Sharath",200)
const kumar = createUser("Kumar", 567)

// sharath.printMe()

// prototype

let myName = "Sharath   "
// console.log(myName.trim().length);    low iq

// console.log(myName.trueLength);

let myHero = ["Thor","IronMan"]

let heroPower= {
    Thor :"Hammer",
    IronMan : "Suit",

    getIronManPower : function (){
        console.log(`IronMan power is ${this.IronMan}`); 
    }
}

Object.prototype.Sharath = function (){
    console.log(`Sharath is present in all objects`);
    
}

Array.prototype.kumar = function (){
    console.log(`Sharath says Hello !!`);
    
}
// heroPower.Sharath()
// myHero.Sharath()
// myHero.kumar()
// heroPower.kumar()   u get an error


// inheritance

const user ={
    name : "Sharth",
    email : "sharth@google.com"
}
const Teacher = {
    makeVideo : true
}

const TeachingSupport = {
    isAvailable : false
}

const TASupport = {
    makeAssignment  : 'JS Assignment',
    fullTime : false,
    __proto__ : TeachingSupport
}

// Teacher.__proto__ = user 

// modern Synatax

// Object.setPrototypeOf(TeachingSupport,Teacher)


let anotherUsername = 'SharathKumar   '

String.prototype.trueLength = function (){
    console.log(`${this}`);
    // console.log(`${this.name}`);
    console.log(`True length is : ${this.trim().length}`);
}

anotherUsername.trueLength()

"sharth".trueLength()
"kunar".trueLength()