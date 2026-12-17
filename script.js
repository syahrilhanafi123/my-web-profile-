//1.Select HTML elements from the page

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");

//2. Listen for when the user clicks "Send Message"

contactForm.addEventListener("submit", function (event) {
    //prevent the browser from reloading the page
    event.preventDefault();

    //Read and trim extra spaces from input values
    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const purposeSelect = document.getElementById("purpose")
    const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;
    const message = document.getElementById("message").value.trim();
    const phone = document.getElementById("phone").value.trim();

    //Clear previous message styling
    message.className = "";

    //check 1: Required fields are not empty
    if (fullName === "" || email === "" || message === ""){
        message.textContent = "Please fill in your full name, email, and message.";
        message.className = "msg-error";
        return;
    }

    //Check 2: Basic email format validation
    if (!email.includes("@") || !email.includes(".")){
        message.textContent = "Please enter a valid email address(e.g., name@email.com).";
        message.className = "msg-error";
        return;
    }

    //check 3: Minimum message length
    if(message.length < 10){
        message.textContent = "Your message must be at least 10 characters long.";
        message.className = "msg-error";
        return;
    }

    if (phone!== ""){
        const digitsOnly = phone.replace(/-/g, "");
        if (!/^(0-9)+$/.test(phone)|| digitsOnly.length < 9){
            messageBox.textContent = "Please enter a valid phone number.";
            messageBox.className = "msg-error";
            return;
        }
    }

    //Success: Show confirmation message and clear the form
    message.className = "msg-success";
    contactForm.reset();
});

//3. Clear the feedback message when clicking "Clear Form"
resetBtn.addEventListener("click", function (){
    formMessage.textContent = "";
    formMessage.className = "";
});