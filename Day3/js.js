let user = [];
function addUser(){
    let name = prompt("Enter your name :")
    if(name != ""){
        user.push({Name: name, Email: name + "@gmail.com"})
        alert("user added")
    }
}

function showUser(){
    console.log(user)
}

function delUser(){
    user = []
    alert("users deleted")
    showUser()
}