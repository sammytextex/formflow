
const submissionForm = document.getElementById("submissionForm");
const formMessage = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");

submissionForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    formMessage.textContent = "";
    formMessage.classList.remove("success-message");

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Frontend validation
    if (name.length < 2) {
        formMessage.textContent = "Name must contain at least 2 characters";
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

    // Prevent multiple submissions
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    try {
        // Send data to the backend API
        const response = await fetch(
            "/api/submissions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    message
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            const validationErrors = result.errors
                ?.map(error => error.message)
                .join(", ");

            throw new Error(
                validationErrors ||
                result.message ||
                "Submission failed"
            );
        }

        // Display actual backend success response
        formMessage.textContent = result.message;
        formMessage.classList.add("success-message");

        // Reset form only after successful submission
        submissionForm.reset();

    } catch (error) {
        console.error("Submission error:", error);

        formMessage.textContent =
            error.message === "Failed to fetch"
                ? "Unable to connect to the server. Please try again."
                : error.message;

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Form";
    }
});
