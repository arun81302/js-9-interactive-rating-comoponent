let buttons=document.querySelectorAll('li');
let submit=document.querySelector('.submit');
let container=document.querySelector('.container')
let othercontainer=document.querySelector('.othercontainer')
let span=document.querySelector('span');
let value=""
buttons.forEach(function(e){
            
      e.addEventListener('click',()=>{
            value=e.innerText
            console.log(value)
      })
})
submit.addEventListener('click',()=>{
      if(value!==""){
            container.style.display="none"
      othercontainer.style.display="flex"
      span.innerText=value;
      }
      

})
document.addEventListener('click', (event) => {
      if (othercontainer.style.display === "flex") {
        if (!othercontainer.contains(event.target) && event.target !== submit) {
          othercontainer.style.display = "none";
          container.style.display = "flex";
        }
      }
    });