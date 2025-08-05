class User{
    constructor(username){
        this.username= username
    }

    logMe(){
        console.log(`Username : ${this.username}`);
        
    }

    static createId(){
        return `123`
    }
}

const Sharath = new User("Sharath")

// console.log(Sharath.createId());

class Teacher extends User{
    constructor (username,email){
        super(username)
        this.email = email
    }
}

const kumar = new Teacher ("SharathKumar","S@gamil.com")
kumar.logMe()
console.log(kumar.createId());
