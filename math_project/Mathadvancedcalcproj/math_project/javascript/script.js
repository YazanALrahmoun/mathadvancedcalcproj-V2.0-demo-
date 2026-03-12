console.log("hello")

var color = document.getElementById("color")
var cal0 = 0
let body = document.getElementById("body")
let color1 = document.querySelectorAll(".kor") 
color.addEventListener("click" , function(){

 if (cal0 == 0) {
    body.style.backgroundColor = "white"
    body.style.color = "black"
    color1.forEach(el => {
        el.style.color = "black"
    })
     cal0++
     console.log(cal0)
 } else {
    body.style.backgroundColor = "black"
    body.style.color = "white"
    color1.forEach( el => {
     el.style.color = "white"
    })
    cal0--
    console.log(cal0)
     
 }
 
})







