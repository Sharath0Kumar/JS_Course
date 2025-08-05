class User {
    constructor (username){
        this.username = username
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`);
        
    }
}

class Teacher extends User{
    constructor(username,email,password){
        super(username)
        this.email=email    
        this.password= password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
        
    }
}

const Sharath  = new Teacher("Sharath","shar@gamil.com","123")
Sharath.addCourse()


const kumar = new User("SharathKumar")
// kumar.addCourse()
kumar.logMe()
Sharath.logMe()
console.log(Sharath instanceof Teacher);
console.log(Sharath instanceof User);
