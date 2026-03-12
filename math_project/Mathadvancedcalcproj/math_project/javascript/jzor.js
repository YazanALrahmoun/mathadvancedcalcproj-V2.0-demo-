 

       const data1 = {num : document.getElementById("number1") , res : document.getElementById("res1") ,
        buttonR : document.getElementById("H")
        }

     function main() {
        

        let z = data1.num.value
        console.log(z)
        let x = Math.sqrt(Number(z))
        data1.res.innerHTML = `√${x}`
    }

    data1.buttonR.addEventListener("click" , main)
      const data = {result : NaN , Num : "hello"}
 function JO2() {
   //here the varebals
    data.Num = document.getElementById("io")
    data.result = document.getElementById("TYPE")
   let x = Math.sqrt(data.Num.value)
   let NumX = Number(x)
    if (NumX % 1 !== 0) {
      console.log(true)
      data.result.innerHTML = "هذا  الجذر رقم عشري"
    } else {
      data.result.innerHTML =  `${NumX}`
      console.log(false)
    }
 } 
let button = document.getElementById("zzz")
button.addEventListener("click" , JO2)

let BButton = document.getElementById("NSo")
let JJ_ = document.getElementById("جذر")
function JO3(delta , Gama) { 

      while(Gama % 1 !== 0) {
         delta = Math.floor(Math.random() * 1000)
         Gama = Math.sqrt(delta)
      }
     
      JJ_.innerHTML = `√${delta} = ${Gama}`
          

    
  
}
BButton.addEventListener("click" , JO3)