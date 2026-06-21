window.addEventListener("scroll",()=>{
    const nav= document.querySelector("nav");
    if(window.scrollY >50){
        nav.classList.add("sticky")
    }
    else{
         nav.classList.remove("sticky")
    }



const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const errorMsg = document.getElementById("errorMsg");
        errorMsg.textContent = "";
        if (name === "") {
            errorMsg.textContent = "Please enter your name";
            return;
        }
        if (name.length < 3) {
            errorMsg.textContent = "Name must be at least 3 characters";
            return;
        }
        if (email === "") {
            errorMsg.textContent = "Please enter your email";
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            errorMsg.textContent = "Please enter a valid email";
            return;
        }
        if (message === "") {
            errorMsg.textContent = "Please enter your message";
            return;
        }
        if (message.length < 10) {
            errorMsg.textContent =
                "Message must contain at least 10 characters";
            return;
        }
        alert("Thank you for contacting TravelX! We will get back to you soon.");
        contactForm.reset();

    });

}
else{
    console.log("error");
}
document.getElementById("year").textContent=new Date().getFullYear();
});