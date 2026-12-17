//1.Select HTML elements from the page

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");

//2. Listen for when the user click "Send Message"

contactForm.addEventListener("submit", function (event) {
    //prevent the browser from reloading the page
    event.preventDefault();

    //Read and trim extra spaces from input values
    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const purposeSelect = document.getElementById("purpose")
    const purposeText = purposeSelect.options[purposeSelect.selectedIndex].text;
    const message = document.getElementById("message").value.trim();

    //Clear previous message styling
    messageBox.className = "";

    //check 1: Required fields are not empty
    if (fullname === "" || email === "" || message === ""){
        messageBox.textContent = "Please fill in your full name, email, and message.";
        messageBox.className = "msg-error";
        return;
    }

    //Check 2: Basic email format validation
    if (!email.includes("@") || !email.includes(".")){
        messageBox.textContent = "Please enter a valid email address(e.g., name@email.com).";
        messageBox.className = "msg-error";
        return;
    }

    //check 3: Minimum message length
    if(message.length < 10){
        messageBox.textContent = "Your message must be at least 10 characters long.";
        messageBox.className = "msg-error";
        return;
    }

    //Success: Show confirmation message and clear the form
    messageBox.className = "msg-success";
    contactForm.reset();
});

//3. Clear the feedback message when clicking "Clear Form"
resetBtn.addEventListener("click", function () {
    messageBox.textContent = "";
    messageBox.className = "";
}
