# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)


## Overview

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./contactformdesktop1.png)
![](./contactformdesktop2.png)
![](./contactformmobile1.png)
![](./contactformmobile2.png)


### Links

- Solution URL: [Add solution URL here](https://github.com/nottohave/Contact-Form)
- Live Site URL: [Add live site URL here](https://nottohave.github.io/contact-form)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow


### What I learned

Use this section to recap over some of your major learnings while working through this project. Writing these out and providing code samples of areas you want to highlight is a great way to reinforce your own knowledge.

To see how you can add code snippets, see below:

```html
  <label for="first-name">First Name</label>
  <input type="text" class="name-value" name="first_name" placeholder="First Name" required>
  <div class="errormessage-firstname">This field is required</div>

  <!-- style general enquiry -->
  <section class="general">
  <input type="radio" name="general_enquiry" id="general-enquiry" required>
  <label for="general enquiry">General Enquiry</label>
</section>

```
```css
.proud-of-this-css {
  color: papayawhip;
}
```
```js
// This is for first name
// submit event
const handleSubmit = (e) => {
 e.preventDefault(e);
 const form = new FormData(e.target);
 const data1 = Object.fromEntries(form);
 const data1_value = data1.first_name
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

// click event

    const formData = new FormData(formName);
    const data = Object.fromEntries(formData);
    const data_name = data.first_name;
    if (data.first_name === "") {
        errorName.style.display = "flex";
        firstname.classList.add("incorrect");
    } else if (data_lastname === "") {
        errorLastname.style.display = "flex";
        lastnameValue.classList.add("incorrect");
    } else if (data.first_name === "" || data_lastname === "" || data_email === "") {
        errorName.style.display = "flex";
        errorLastname.style.display = "flex";
    } else if (validateName(data_name) && validateName(data_lastname) && validateEmail(data_email)) {
        messageSuccess.style.display = "flex";


// user check and uncheck radio button
const radio = document.getElementById("optA");
  let wasChecked = false;

  radio.addEventListener("pointerdown", () => {
    wasChecked = radio.checked;
  });

  radio.addEventListener("click", () => {
    if (wasChecked) {
      radio.checked = false;
    }
  });

  // Regular expression

// Basic English Only	^[A-Za-z]+(?:[ '-][A-Za-z]+)*$	John Doe, Mary-Kate, O'Neil


```

### Useful resources

- [MDN](https://developer.mozilla.org/en-US/) - I was looking for background color and form submit
- [Git Bash](https://git-scm.com/install/windows) - This helped me push my repository onto Github

## Author

- Frontend Mentor - [@nottohave](https://www.frontendmentor.io/profile/nottohave)


## Acknowledgments

Frontend mentor, Google and Github