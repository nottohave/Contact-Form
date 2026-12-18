const firstname = document.querySelector(".name-value");
const buttonSubmit = document.querySelector(".submit");
const formName = document.getElementById("form");
const errorName = document.querySelector(".errormessage-firstname");
const messageSuccess = document.getElementById("message-success");
const lastnameForm = document.getElementById("lastnameForm");
const errorLastname = document.querySelector(".errormessage-lastname");
const lastnameValue = document.querySelector(".lastname-value");
const formLastName = document.getElementById("lastnameForm");
const emailInput = document.querySelector(".emailInput");
const emailForm = document.getElementById("emailForm");
const errorEmailMessage = document.querySelector(".error-email-message");
const generalEnquiry = document.getElementById("general-enquiry");
const supportRequest = document.getElementById("support-request");
const errorMessageQuery = document.querySelector(".errormessage-query");
const fieldset = document.querySelector("fieldset")
const messageForm = document.getElementById("messageForm")
const message = document.querySelector("#message");
const errorMessage = document.querySelector(".errormessage-message");
const consent = document.querySelector("#consent");
const consentErrorMessage = document.querySelector(".errormessage-consent");

messageSuccess.style.display ="none"

function validateMessage(message) {
    const messageRegex = /[A-Za-z]/;
    const stringMessage = messageRegex.test(message.trim());
    return stringMessage;
}

function validateName(name) {
    const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
    const stringName = nameRegex.test(name.trim());
    return stringName;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const string = emailRegex.test(email.trim());
    return string
}
 
generalEnquiry.checked = false;
supportRequest.checked = false;
let wasChecked = false;

consent.checked = false

generalEnquiry.addEventListener("pointerdown", () => {
    wasChecked = generalEnquiry.checked;
})
generalEnquiry.addEventListener("click", () => {
    if (wasChecked) {
        generalEnquiry.checked = false;
}})

supportRequest.addEventListener("pointerdown", () => {
    wasChecked = supportRequest.checked;
})

supportRequest.addEventListener("click", () => {
    if (wasChecked) {
        supportRequest.checked = false;
    }
})

const handleSubmit = (e) => {
 e.preventDefault(e);
 const form = new FormData(e.target);
 const data1 = Object.fromEntries(form);
 const data1_value = data1.first_name;
 if (validateName(data1_value)) {
    messageSuccess.style.display = "flex";
    errorName.style.display = "none";
    firstname.classList.remove("incorrect");
 } else {
     messageSuccess.style.display = "none";
    errorName.style.display = "flex";
    firstname.classList.add("incorrect");
 }
}

const lastnameSubmit = (e) => {
    e.preventDefault(e);
    const form2 = new FormData(e.target);
    const data2 = Object.fromEntries(form2);
    const data2_value = data2.last_name;
    if (validateName(data2_value)) {
        messageSuccess.style.display = "flex";
        errorLastname.style.display = "none";
        lastnameValue.classList.remove("incorrect")
    } else {
        messageSuccess.style.display = "none";
        errorLastname.style.display = "flex";
        lastnameValue.classList.add("incorrect");
    }
}

const emailSubmit = (e) => {
    e.preventDefault(e);
    const form3 = new FormData(e.target);
    const data3 = Object.fromEntries(form3);
    const data3_value = data3.email;
    if (validateEmail(data3_value)) {
        messageSuccess.style.display = "flex";
        errorEmailMessage.style.display = "none";
        emailInput.classList.remove("incorrect");
    } else {
        messageSuccess.style.display = "none";
        errorEmailMessage.style.display = "flex";
        emailInput.classList.add("incorrect");
    }
}

const handleClick = (e) => {
    e.preventDefault(e);
    const formData = new FormData(formName);
    const data = Object.fromEntries(formData);
    const data_name = data.first_name;

    const lastnameData = new FormData(lastnameForm);
    const lastname_data = Object.fromEntries(lastnameData);
    const data_lastname = lastname_data.last_name;

    // Write for email, button check list and consent true false
    const emailData = new FormData(emailForm);
    const email_data = Object.fromEntries(emailData);
    const data_email = email_data.email;

    const messageData = new FormData(messageForm);
    const message_data = Object.fromEntries(messageData);
    const data_message = message_data.message;

    if (data.first_name === "") {
        errorName.style.display = "flex";
        firstname.classList.add("incorrect");
        errorName.style.color = "var(--red)";
        errorName.setAttribute("aria-describedby", "first-name")
    } else if (data_lastname === "") {
        errorLastname.style.display = "flex";
        lastnameValue.classList.add("incorrect");
        errorLastname.style.color = "var(--red)";
        errorLastname.setAttribute("aria-describedby", "last-name")
    } else if (data_email === "") {
        errorEmailMessage.style.display = "flex";
        emailInput.classList.add("incorrect");
        errorEmailMessage.style.color = "red";
        errorEmailMessage.setAttribute("aria-describedby", "email")
    } else if (!generalEnquiry.checked && !supportRequest.checked) {
        errorMessageQuery.style.display = "flex";
        errorMessageQuery.style.color = "red";
    } else if (data_message === "") {
        errorMessage.style.display = "flex";
        errorMessage.style.color = "red";
        message.classList.add("incorrect");
        errorMessage.setAttribute("aria-describedby", "message")
    } else if (!consent.checked) {
        consentErrorMessage.style.display = "flex";
        consentErrorMessage.style.color = "red";
        consent.classList.add("incorrect");
        consentErrorMessage.setAttribute("aria-describedby", "consent");
    }     else if (validateName(data_name) && validateName(data_lastname) 
    && validateEmail(data_email) && generalEnquiry.checked || 
    supportRequest.checked && validateMessage(data_message) && consent.checked) {
        messageSuccess.style.display = "flex";

        errorName.style.display = "none";
        errorLastname.style.display = "none";
        errorMessage.style.display = "none";
        errorMessageQuery.style.display = "none";
        consentErrorMessage.style.display = "none"

        firstname.classList.remove("incorrect");
        lastnameValue.classList.remove("incorrect");
        message.classList.remove("incorrect");
        consent.classList.remove("incorrect");
        
    } else {
        messageSuccess.style.display = "none";
        emailInput.classList.add("incorrect");
        errorEmailMessage.style.display = "flex";
    }
}

buttonSubmit.addEventListener("click", handleClick);
formName.addEventListener("submit", handleSubmit);
lastnameForm.addEventListener("submit", lastnameSubmit);
emailForm.addEventListener("submit", emailSubmit);
