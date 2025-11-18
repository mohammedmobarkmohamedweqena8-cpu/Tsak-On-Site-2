// Start Local Storage INPUT-1 ----------------------------------------------------------
var item1=document.getElementById("name")
document.getElementById("btn101").addEventListener("click", function(){
    localStorage.setItem("Full Name",item1.value)
})

// Start Local Storage INPUT-2 ----------------------------------------------------------
var item2=document.getElementById("email")
document.getElementById("btn101").addEventListener("click", function(){
    localStorage.setItem("Email Address",item2.value)
})

// Start Local Storage INPUT-3 ----------------------------------------------------------
var item3=document.getElementById("subject")
document.getElementById("btn101").addEventListener("click", function(){
    localStorage.setItem("Subject",item3.value)
})

// Start Local Storage INPUT-4 ----------------------------------------------------------
var item4=document.getElementById("message")
document.getElementById("btn101").addEventListener("click", function(){
    localStorage.setItem("Message",item4.value)
})














