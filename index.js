function add()
{
   var item=taskInput.value
   
   
   if(item=='')
   {
    alert("not item found")
   }
    else
    {
      // var d=document.getElementById("taskList")
      
       // d.innerHTML="luminar"
       
   
        
         let lid=document.createElement('li')
     
         
        
       lid.innerHTML=`<div class="flex justify-evenly mt-5"> <img src="https://static.vecteezy.com/system/resources/thumbnails/016/774/518/small_2x/pink-check-mark-icon-on-transparent-background-free-png.png " width=40px> ${item} <button onClick="edit(this)"><i class="fa-solid fa-pen-to-square fa-bounce"></i></button> <button onClick="delette(this)"><i class="fa-solid fa-trash fa-bounce"></i></button></div> `
         taskList.appendChild(lid)
        
    
    }
}
function edit(button)
{
 console.log(button);
 

 var li=button.parentNode;

 let currentText=li.childNodes[2].textContent

let newText=prompt("hhll",currentText)


if(newText)
{
 
li.childNodes[2].textContent=newText
  
}


 
}
function delette(button)
{
let li=button.closest('li')
  li.remove()
}


