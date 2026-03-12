 console.log(Math.sqrt(8))
      let help = document.getElementById("help")
      let arrhelp = document.getElementById("arr_help")
      let arr_about = document.getElementById("arr_about")
      let about = document.getElementById("about tool")
      let C1= document.getElementById("C1") 
      let C2= document.getElementById("C2")
      let Sar = document.getElementById("caltype")
      let calnow = document.getElementById('calnut')
      let sor = document.getElementById("sor")
      let idos = document.getElementById("idos")
     
      
      let count = [null,0,0]
      //here x
      var x = [null,document.getElementById("in1f1"),
      document.getElementById("in1f2"),
      document.getElementById("in2f1"),
      document.getElementById("in2f2"),
      document.getElementById("in3f1")]
      //end x
     help.addEventListener("click" , function(){
         if(count[1] == 0)  {         
             arrhelp.innerHTML = "↑"
             C1.style.display = "none"
            count[1]++ } 
            else {
             arrhelp.innerHTML = "↓"
             count[1]--
             C1.style.display = "block"
            }

      } ) 
      about.addEventListener("click" , function(){
         if(count[2] == 0)  {         
             arr_about.innerHTML = "↑"
            count[2]++
            C2.style.display = "none"
              
        } 
            else {
             arr_about.innerHTML = "↓"
             count[2]--
             C2.style.display = "block"
            }




      } ) 

      function main() {
        
 

      }

      calnow.addEventListener("click" , function(){
        console.log("helloworld")
        let tar = Sar.value
        console.log(tar)
        if (tar == "*" || tar == "×" || tar == " * " || tar == " *" || tar == "* " || tar == "×"|| tar == " ×" || tar == "× ") {
         let z = x[1].value / x[2].value 
         let y = x[3].value / x[4].value 
         console.log(z,y)
        
         x[5].innerHTML = z * y
         
        } else if (tar == "+" || tar == " +" || tar == "+ " || tar == " + ") {
          let z = x[1].value / x[2].value 
         let y = x[3].value / x[4].value 
         console.log(z,y)
        
         x[5].innerHTML = z + y

        } else if(tar == "-" || tar == "- " || tar == " -" || tar == " - ") {
          let z = x[1].value / x[2].value 
          let y = x[3].value / x[4].value 
          
          console.log(z,y)
        
         x[5].innerHTML = z + y
        } else if(tar=="÷" || tar ==" ÷" || tar == "÷ " || tar==" ÷ " || tar == "%" || tar == "% " || tar == " %" || tar == " % %") {
          let z = x[1].value / x[2].value 
         let y = x[3].value / x[4].value 
         console.log(z,y)
        
         x[5].innerHTML = z / y

        }


       
          
      })

       
       sor.addEventListener("click" , function(){
        var ABC = {A : document.getElementById("A") , B : document.getElementById("b") , C : document.getElementById("c")}
       var DC = {f1 : document.getElementById("f1") , f2 : document.getElementById("f2") }    
          console.log("helloworld") 
          console.log(ABC.A.value , ABC.B.value , ABC.C.value , DC.f1 , DC.f2)
          let h = ABC.A.value * ABC.C.value + parseInt(ABC.B.value)
          DC.f1.innerHTML = h
          DC.f2.innerHTML = ABC.C.value
  

        })

      //document.addEventListener("DOMContentLoaded" , function)

        idos.addEventListener("click" , function(){
         console.log("hello")
         var x = {f3 : document.getElementById("f3") , f4 : document.getElementById("f4") , result : document.getElementById("OSint")}
         console.log(x.f3.value , x.f4.value)
         var y = parseInt(x.f4.value) ** parseInt(x.f3.value)
         console.log(y)
         x.result.innerHTML = y
        })
      
     