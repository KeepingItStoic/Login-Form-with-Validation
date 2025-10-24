# Solution Code - Login Form with Validation

<details>
<summary> Step 1 Solution - Select Your Form and Message Elements</summary>
JavaScript - script.js

```jsx
// Top of script.js
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageElement = document.getElementById("message");

```

</details>

<details>
<summary>Step 2 Solution – Listen for Form Submissions</summary>
JavaScript - script.js

```jsx
// Add below your element selections
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  // (Step 3 will go here)
});
```
</details>  


<details>
<summary>Step 3 Solution – Validate the Input Fields</summary>
JavaScript - script.js

```jsx
// Inside the existing submit handler, after event.preventDefault():
const username = usernameInput.value.trim();
const password = passwordInput.value.trim();

if (username === "" || password === "") {
  messageElement.textContent = "Please fill in both username and password.";
  messageElement.classList.add("error");
  messageElement.classList.remove("success");
} else {
  // Success feedback will be added in Step 4
}
```
</details>   


<details>
<summary> Step 4 Solution – Display Success Feedback</summary>
JavaScript - script.js

```jsx
// Inside the existing 'else { ... }' branch from Step 3:
messageElement.textContent = "Login successful! Welcome back.";
messageElement.classList.add("success");
messageElement.classList.remove("error");
```
</details>   


<details>
<summary> Step 5 Solution – Add Timed Message Clearing</summary>
JavaScript - script.js

```jsx
// Still inside the same 'else { ... }' branch, after Step 4 lines:
setTimeout(function () {
  messageElement.textContent = "";
  messageElement.classList.remove("success");
}, 3000);
```

</details>   


<details>
<summary>Final Solution</summary>
JavaScript - script.js

```jsx
// SOLUTION CODE - Complete JavaScript implementation

// STEP 1: Select Your Form and Message Elements
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const messageElement = document.getElementById("message");

// STEP 2: Listen for Form Submissions
loginForm.addEventListener("submit", function (event) {
  // Prevent the page from refreshing
  event.preventDefault();

  // STEP 3: Validate the Input Fields
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  // Check if either field is empty
  if (username === "" || password === "") {
    // Display error message
    messageElement.textContent = "Please fill in both username and password.";
    messageElement.classList.add("error");
    messageElement.classList.remove("success");
  } else {
    // STEP 4: Display Success Feedback
    messageElement.textContent = "Login successful! Welcome back.";
    messageElement.classList.add("success");
    messageElement.classList.remove("error");

    // STEP 5: Add Timed Message Clearing
    setTimeout(function () {
      messageElement.textContent = "";
      messageElement.classList.remove("success");
    }, 3000); // 3 seconds
  }
});

// Optional: Clear error messages when user starts typing
usernameInput.addEventListener("input", function () {
  if (messageElement.classList.contains("error")) {
    messageElement.textContent = "";
    messageElement.classList.remove("error");
  }
});

passwordInput.addEventListener("input", function () {
  if (messageElement.classList.contains("error")) {
    messageElement.textContent = "";
    messageElement.classList.remove("error");
  }
});
```
</details>