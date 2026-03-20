console.log("JS Connected");

document.addEventListener("DOMContentLoaded", function () {

    const backBtn = document.querySelector(".back-btn");
    const newPass = document.getElementById('newPassword');
    const confirmPass = document.getElementById('confirmPassword');
    const form = document.getElementById('passwordForm');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.querySelector('.submit-btn');

const ruleCase = document.getElementById('req-case');
const ruleNumber = document.getElementById('req-number');
const ruleSpecial = document.getElementById('req-special');
    backBtn.addEventListener("click", function () {
        window.history.back();
    });

function checkPassword() {

    const value = newPass.value;

    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[@#$]/.test(value);

    ruleCase.classList.toggle("valid", hasUpper && hasLower);
    ruleNumber.classList.toggle("valid", hasNumber);
    ruleSpecial.classList.toggle("valid", hasSpecial);

    const allValid = hasUpper && hasLower && hasNumber && hasSpecial;

    if (allValid) {
        newPass.classList.remove("invalid-input");
        newPass.classList.add("valid-input");
    } else {
        newPass.classList.remove("valid-input");
        newPass.classList.add("invalid-input");
    }

}

    newPass.addEventListener("input", checkPassword);

form.addEventListener("submit", function (e) {

    e.preventDefault();
    console.log("    ✅ Password updated successfully!");

    if (newPass.value !== confirmPass.value) {
        confirmPass.classList.add("invalid-input");
        // alert("Passwords do not match. Please try again.");
        return;
    }

    confirmPass.classList.remove("invalid-input");
    confirmPass.classList.add("valid-input");

    // Show success message
    successMessage.style.display = "block";

    // form.reset();
});


});


