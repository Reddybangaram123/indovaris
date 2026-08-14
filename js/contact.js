/*====================================================
        INDOVARIS TECHNOLOGIES
        CONTACT.JS
====================================================*/

// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.querySelector("#contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

const name=document.querySelector("#name").value.trim();

const email=document.querySelector("#email").value.trim();

const phone=document.querySelector("#phone").value.trim();

const company=document.querySelector("#company").value.trim();

const subject=document.querySelector("#subject").value.trim();

const message=document.querySelector("#message").value.trim();

const submitBtn=document.querySelector("#submitBtn");

// Name Validation

if(name.length<3){

showAlert("Please enter a valid name.","error");

return;

}

// Email Validation

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

showAlert("Please enter a valid email address.","error");

return;

}

// Phone Validation

const phonePattern=/^[0-9]{10,15}$/;

if(phone!=="" && !phonePattern.test(phone)){

showAlert("Please enter a valid phone number.","error");

return;

}

// Subject

if(subject.length<5){

showAlert("Please enter a subject.","error");

return;

}

// Message

if(message.length<20){

showAlert("Message should contain at least 20 characters.","error");

return;

}

// Loading

submitBtn.innerHTML="Sending...";

submitBtn.disabled=true;

// Demo Success

setTimeout(()=>{

submitBtn.innerHTML="Send Message";

submitBtn.disabled=false;

showAlert("Your message has been sent successfully.","success");

contactForm.reset();

},2000);

});

}

// ==========================================
// ALERT
// ==========================================

function showAlert(message,type){

const alert=document.createElement("div");

alert.className="contact-alert "+type;

alert.innerHTML=message;

document.body.appendChild(alert);

setTimeout(()=>{

alert.classList.add("show");

},100);

setTimeout(()=>{

alert.classList.remove("show");

setTimeout(()=>{

alert.remove();

},500);

},3500);

}

// ==========================================
// NEWSLETTER
// ==========================================

const newsletter=document.querySelector("#newsletterForm");

if(newsletter){

newsletter.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.querySelector("#newsletterEmail").value;

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

showAlert("Invalid Email","error");

return;

}

showAlert("Newsletter Subscription Successful","success");

newsletter.reset();

});

}

// ==========================================
// WHATSAPP
// ==========================================

const whatsapp = document.querySelector(".whatsapp-btn");

if (whatsapp) {

    whatsapp.addEventListener("click", () => {

        const phone = "918500721063";

        const message = encodeURIComponent(
            "Hello INDOVARIS TECHNOLOGIES. I would like to discuss my software project."
        );

        window.open(
            "https://wa.me/" + phone + "?text=" + message,
            "_blank"
        );

    });

}

// ==========================================
// PHONE FORMAT
// ==========================================

const phoneField=document.querySelector("#phone");

if(phoneField){

phoneField.addEventListener("input",(e)=>{

e.target.value=e.target.value.replace(/[^0-9]/g,"");

});

}

// ==========================================
// CHARACTER COUNTER
// ==========================================

const textarea=document.querySelector("#message");

const counter=document.querySelector("#characterCount");

if(textarea && counter){

textarea.addEventListener("keyup",()=>{

counter.innerHTML=

textarea.value.length+" Characters";

});

}

// ==========================================
// AUTO DATE
// ==========================================

const today=document.querySelector("#today");

if(today){

today.innerHTML=new Date().toLocaleDateString();

}

// ==========================================
// CONSOLE
// ==========================================

console.log("Contact.js Loaded Successfully");