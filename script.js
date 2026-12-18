console.log("JS: Loaded")
// STARTER CODE - Students write their JavaScript here

// STEP 1: Select Your Form and Message Elements
	// TODO: Select the form element using document.getElementById() or querySelector()
	// TODO: Select the username input field
	// TODO: Select the password input field
	// TODO: Select the message display element
	// Store each element in clearly named variables
const loginForm = document.getElementById("login-form")
const usernameInput = document.getElementById("username")
const passwordInput = document.getElementById("password")
const messageElement = document.getElementById("message")


// STEP 2: Listen for Form Submissions
	// TODO: Add an event listener to the form for the 'submit' event
	// TODO: Create a callback function that handles the form submission
	// TODO: Don't forget to use event.preventDefault() to stop the page from refreshing!
loginForm.addEventListener("submit", function(evemnt) {
	event.preventDefault();
	// console.log("Button Clicked")
	// Step 3 will go here
	const username = usernameInput.value.trim();
	const password = passwordInput.value.trim();
	
	// Check if either field is empty with a conditional statemment
	if (username === "" || password === "") {
		messageElement.textContent = "Please fill in both fields.";
		messageElement.classList.add("error");
		messageElement.classList.remove("success");
	} else {
	// Successful submission acknowledged with a success class
		messageElement.classList.add("success")
	}
});
	
// STEP 3: Validate the Input Fields
	// TODO: Inside your event listener callback:
	// - Get the .value from both username and password inputs
	// - Use .trim() on both values to remove extra spaces
	// - Check if either value is empty using a conditional
	// - If empty, display an error message and add the 'error' class
	// - If both fields are filled, proceed to the success step

// STEP 4: Display Success Feedback
	// TODO: When validation passes:
	// - Set the message element's text to a success message
	// - Add the 'success' class to style it green
	// - Remove the 'error' class if it exists

// STEP 5: Add Timed Message Clearing
	// TODO: After showing the success message:
	// - Use setTimeout() with a 3-second delay
	// - Clear the message text and remove the success class

// Test your work by:
// 1. Submitting empty fields (should show error)
// 2. Filling both fields and submitting (should show success, then clear after 3 seconds)
