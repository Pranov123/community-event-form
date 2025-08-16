const form = document.getElementById("registrationForm");
const inputs = document.querySelectorAll("input, select");
const submitBtn = document.getElementById("submitBtn");
const responseMessage = document.getElementById("responseMessage");

// Validation functions
function validateName() {
  const name = document.getElementById("name").value.trim();
  const error = document.getElementById("nameError");
  if (name.length < 3 || !/^[a-zA-Z ]+$/.test(name)) {
    error.textContent = "Enter a valid name (min 3 letters).";
    return false;
  }
  error.textContent = "";
  return true;
}

function validateEmail() {
  const email = document.getElementById("email").value.trim();
  const error = document.getElementById("emailError");
  const regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!regex.test(email)) {
    error.textContent = "Enter a valid email.";
    return false;
  }
  error.textContent = "";
  return true;
}

function validatePhone() {
  const phone = document.getElementById("phone").value.trim();
  const error = document.getElementById("phoneError");
  if (!/^[0-9]{10}$/.test(phone)) {
    error.textContent = "Phone must be 10 digits.";
    return false;
  }
  error.textContent = "";
  return true;
}

function validateAge() {
  const age = parseInt(document.getElementById("age").value.trim(), 10);
  const error = document.getElementById("ageError");
  if (isNaN(age) || age < 18) {
    error.textContent = "You must be 18 or older.";
    return false;
  }
  error.textContent = "";
  return true;
}

function validateEvent() {
  const event = document.getElementById("event").value;
  const error = document.getElementById("eventError");
  if (event === "") {
    error.textContent = "Please select an event.";
    return false;
  }
  error.textContent = "";
  return true;
}

function validateForm() {
  let valid = validateName() & validateEmail() & validatePhone() & validateAge() & validateEvent();
  submitBtn.disabled = !valid;
  return valid;
}

// Attach validation listeners
inputs.forEach(input => {
  input.addEventListener("input", validateForm);
});

// AJAX submission
form.addEventListener("submit", function(e) {
  e.preventDefault();
  if (validateForm()) {
    const formData = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      age: document.getElementById("age").value.trim(),
      event: document.getElementById("event").value
    };

    // AJAX request using Fetch API
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
      responseMessage.style.color = "green";
      responseMessage.textContent = "✅ Registration successful! Thank you.";
      form.reset();
      submitBtn.disabled = true;
    })
    .catch(error => {
      responseMessage.style.color = "red";
      responseMessage.textContent = "❌ Error submitting form. Please try again.";
    });
  }
});
