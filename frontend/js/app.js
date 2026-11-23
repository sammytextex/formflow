
const submissionForm = document.getElementById("submissionForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");
console.log(formMessage);

submissionForm.addEventListener("submit", function(event) {

    event.preventDefault();
    formMessage.textContent = "";
    formMessage.classList.remove("success-message");

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (name === "") {
    console.log("Form message element:", formMessage);
    formMessage.textContent = "Name is required";
    console.log("Message assigned:", formMessage.textContent);
    return;
}
    if (name.length > 100) {
    formMessage.textContent = "Name cannot exceed 100 characters";
    return;
}

    if (email === "") {
    formMessage.textContent = "Email is required";
    return;
    }
    if (email.length > 255) {
    formMessage.textContent = "Email cannot exceed 255 characters";
    return;
}

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Please enter a valid email address";
        return;
    }

    if (message === "") {
    formMessage.textContent = "Message is required";
    return;
}
    if (message.length > 2000) {
    formMessage.textContent = "Message cannot exceed 2000 characters";
    return;
}

    formMessage.classList.add("success-message");
formMessage.textContent = "Form submitted successfully!";
submitButton.disabled = true;
submitButton.textContent = "Submitting...";
setTimeout(function() {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Form";
}, 2000);
submissionForm.reset();

});
