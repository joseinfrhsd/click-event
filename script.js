let nameText = document.querySelector('#text');
let nameButton= document.querySelector('#nameButton');
let originalButton= document.querySelector("#originalButton");

nameButton.addEventListener("click", changeName);
originalButton.addEventListener("click", changeNameBack);
function changeName(){
    nameText.innerHTML = "Jos";
}
function changeNameBack (){
    nameText.innerHTML ="Joselin";
}




