const agree = document.getElementById("agree");
const checkboxError = document.querySelector(".checkbox-error");
const form = document.getElementById("contactForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const subject = document.getElementById("subject");
const message = document.getElementById("message");

const toast = document.querySelector(".toast");

const submitBtn = form.querySelector("button");

function showError(input, message){

    const group = input.parentElement;

    const error = group.querySelector(".error");

    error.textContent = message;

input.classList.remove("input-success");

input.classList.add("input-error");
}

function clearError(input){

    const group = input.parentElement;

    const error = group.querySelector(".error");

    error.textContent = "";

input.classList.remove("input-error");

input.classList.add("input-success");
}
function isEmailValid(emailValue){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}

form.addEventListener("submit",function(e){

    e.preventDefault();


let isValid = true;

 
if(firstName.value.trim() === ""){

    showError(firstName,"First name is required");

    isValid = false;

}else{

    clearError(firstName);

}

// Subject

if(lastName.value.trim() === ""){

    showError(lastName,"Last name is required");

    isValid = false;

}else{

    clearError(lastName);

}

if(subject.value.trim() === ""){

    showError(subject,"Subject is required");

    isValid = false;

}else{

    clearError(subject);

}

if(email.value.trim() === ""){

    showError(email,"Email is required");

    isValid = false;

}else if(!isEmailValid(email.value)){

    showError(email,"Please enter a valid email");

    isValid = false;

}else{

    clearError(email);

}



// Message

if(message.value.trim() === ""){

    showError(message,"Message is required");

    isValid = false;

}else{

    clearError(message);

}

if(!agree.checked){

    checkboxError.textContent = "Please accept the Terms & Conditions.";

    isValid = false;

}else{

    checkboxError.textContent = "";

}
if(isValid){

submitBtn.classList.add("loading");

submitBtn.innerHTML = `
<span class="spinner"></span>
Sending...
`;    submitBtn.disabled = true;

setTimeout(()=>{

    toast.classList.add("show");

    form.reset();

    resetStyles();

    submitBtn.classList.remove("loading");

    submitBtn.innerHTML = "✔ Message Sent";

    submitBtn.disabled = false;

    setTimeout(()=>{

        submitBtn.innerHTML = "Send Message →";

        toast.classList.remove("show");

    },3000);

},1800);
}

function resetStyles(){

    const inputs = form.querySelectorAll("input, textarea");

    inputs.forEach(input=>{

        input.classList.remove("input-error");
        input.classList.remove("input-success");

        const error = input.parentElement.querySelector(".error");

        if(error){

            error.textContent = "";
            checkboxError.textContent = "";

        }

    });

}

});
