# Frontend Mentor - Intro component with sign up form solution

This is a solution to the [Intro component with sign up form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the `form` is submitted if:
  - Any `input` field is empty. The message for this error should say _"[Field Name] cannot be empty"_
  - The email address is not formatted correctly (i.e. a correct email address should have this structure: `name@host.tld`). The message for this error should say _"Looks like this is not an email"_

### Screenshot

![Mobile Screenshot](./screenshots/mobile_screenshot.png)
![Tablet Screenshot](./screenshots/tablet_screenshot.png)
![Desktop Screenshot](./screenshots/desktop_screenshot.png)

### Links

- Solution URL: [Frontend Mentor Solution](https://www.frontendmentor.io/challenges/intro-component-with-signup-form-5cf91bd49edda32581d28fd1)
- Live Site URL: [Live Site](https://https://fm13-intro-component-with-signup-form/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanila JavaScript

### What I learned

This project allowed me to practice forms and simple validation with JS.
I struggled getting the function right. There were a lot of things to think about:

- add the error messages dynamically depending on which input was wrong
- remove the error messages once the user gets them right
- setting the focus on the first invalid input after the user submits the form
- clearing all fields after the user correctly insers all inputs
- making sure the site is accessible with:
  - adding `aria-live: polite` in my HTML on all dynamically added error messages
  - adding `aria-describedby` in my HTML on all inputs and linking them to the `id` of the error messages
  - adding and removing the `aria-invalid` attribute in my JS on incorrectly inputed fiels
- creating helper functions to make sure the addEventListener function doesn't get too long

### Continued development

I need to do some more practice with forms, especially with different kinds of inputs (radios, checkboxes, etc.).
I also need to read more on accessibility.

## Author

- Frontend Mentor - [@Kristina2025](https://www.frontendmentor.io/profile/Kristina2025)
