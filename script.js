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
const general = document.querySelector(".general")
const support = document.querySelector(".support")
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

support.addEventListener("pointerdown", () => {
    wasChecked = supportRequest.checked;
})

support.addEventListener("click", () => {
    if (wasChecked) {
        supportRequest.checked = false;
    }
})


const handleClick = (e) => {
    e.preventDefault(e);
    const formData = new FormData(formName);
    const data = Object.fromEntries(formData);

    console.log(data.email)
    const data_name = data.first_name;
    const data_lastname = data.last_name;
    const data_email = data.email;
    const data_message = data.message;

    if (data.first_name === "") {
        errorName.style.display = "flex";
        firstname.classList.add("incorrect");
        errorName.style.color = "var(--red)";
    } else if (data_lastname === "") {
        errorLastname.style.display = "flex";
        lastnameValue.classList.add("incorrect");
        errorLastname.style.color = "var(--red)";
    } else if (data_email === "") {
        errorEmailMessage.style.display = "flex";
        emailInput.classList.add("incorrect");
        errorEmailMessage.style.color = "red";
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
        consentErrorMessage.style.color = "red"
        consent.classList.add("incorrect");
        consentErrorMessage.setAttribute("aria-describedby", "consent")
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
        emailInput.classList.remove("incorrect");
        message.classList.remove("incorrect");
        consent.classList.remove("incorrect");

        
    } else {
        messageSuccess.style.display = "none";
        emailInput.classList.add("incorrect");
        errorEmailMessage.style.display = "flex";
    }
}

buttonSubmit.addEventListener("click", handleClick);
