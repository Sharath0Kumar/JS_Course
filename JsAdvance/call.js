function SetUserName (username){
    this.username= username
    console.log("Called");
    
}

function createUser (username, email, password){
    SetUserName.call(this , username)

    this.email = email 
    this.password = password
}

const sharath = new createUser("Sharath","Sharath@gamil.com","123")
console.log(sharath);
