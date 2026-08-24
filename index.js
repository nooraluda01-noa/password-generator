let characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", 
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
    "/"
];
let passwordOne = document.getElementById("password-one")
let passwordTwo = document.getElementById("password-two")
let generatbtn = document.getElementById("generat-ebtn")

function randomValue(){
    let randompassword = Math.floor(Math.random()* characters.length)
    return characters[randompassword]
}
function getRandompassword(){
    let password =""
    for(let i=0;i<15;i++){
    password += randomValue()
    }
    return password
}
console.log( getRandompassword())

generatbtn.addEventListener('click',function(){
    passwordOne.textContent =getRandompassword()
    passwordTwo.textContent =getRandompassword()

})