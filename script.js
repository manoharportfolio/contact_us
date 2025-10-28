document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let message = document.getElementById('message').value.trim();

  let nameError = document.getElementById('nameError');
  let emailError = document.getElementById('emailError');
  let messageError = document.getElementById('messageError');
  let successMessage = document.getElementById('successMessage');

  let valid = true;

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  if (name === "") {
    nameError.textContent = "Name is required.";
    valid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    emailError.textContent = "Email is required.";
    valid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = "Enter a valid email address.";
    valid = false;
  }

  if (message === "") {
    messageError.textContent = "Message cannot be empty.";
    valid = false;
  }

  if (valid) {
    successMessage.textContent = "Form submitted successfully!";
    document.getElementById('contactForm').reset();
  }
});
