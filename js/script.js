 const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav ul");

    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });


   let btnbook = document.querySelectorAll(".primary-booking");
let modal = document.querySelector(".bookmsg");
let close = document.querySelector(".close-modal");

btnbook.forEach(function(btn){
    btn.addEventListener("click", function(){
        modal.style.display="flex";
    });
});

close.addEventListener("click", function(){
    modal.style.display="none";
});

window.addEventListener("click", function(e){
    if(e.target === modal){
        modal.style.display="none";
    }
});



let form=document.getElementById("c-form");
form.addEventListener("submit", function(e){
    e.preventDefault();
    let name=document.getElementById("name").value.trim();
    let phone=document.getElementById("phone").value.trim();
    let service=document.getElementById("service").value;
    if(name==="" || phone==="" || service===""){
        alert("please fill all the fields");
        return;
    }
    let ppattern=/^[0-9]{10,13}$/;
    if(!phone.match(ppattern)){
        alert("Enter valid number")
        return;
    }
     alert("Booking request submitted successfully ");
     form.reset(); 
});


