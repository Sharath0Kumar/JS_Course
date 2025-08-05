class User {
    constructor (email,password){
        this.email=email
        this.password=password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
      this._email =value
    }
    get password(){
        return this._password.toUpperCase()
    }
    set password(value){
        this._password = value
    }
}

const sharath = new User("Shar@gmail.com","123abc")
// console.log(sharath.password);
// console.log(sharath.email);

// properties through getter nd setter

function User1(email,password){
    this._email = email
    this._password = password

    Object.defineProperty(this,"email",{
        get : function (){
            return this._email.toUpperCase()
        },
        set : function (value){
            this._email=value
        }
    })

    Object.defineProperty(this,"password",{
        get : function (){
            return this._password.toUpperCase()
        },
        set : function (value){
            this.password=value
        }
    })
}

const SharathKumar = new User1("Shar@gamil.com", "Sharath")
console.log(SharathKumar.email);
console.log(SharathKumar.password);

// Object based getter nd setter

const User2 ={
    _email :"kuamr@gamil.com",
    _password : "1234dfghj",

    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email =value
    }
}

const tea = Object.create(User2)
console.log(tea.email);
