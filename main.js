let names=document.getElementById("name");
let profile=document.getElementById("image");
let email =document.getElementById("email");
let place=document.getElementById("place");
let find=document.querySelector("#find");





find.addEventListener("click",()=>{

    

   
    find.innerText="loading message";

     find.disabled=true;

let API =fetch('https://randomuser.me/api/?utm_source=chatgpt.com')
    
    .then((msg)=>{
    return msg.json()
})
 .then((data)=>{


        
     names.innerText =data.results[0].name.first;
    email.innerText =data.results[0].email;
       profile.src=data.results[0].picture.medium;
place.innerText= data.results[0].location.postcode;
find.disabled=false;
find.innerText="click to find";

 


        

 })
 .catch((error)=>{
    find.disabled=false;
 find.innerText ="no found";
 })
    

    
})



    
 

 


