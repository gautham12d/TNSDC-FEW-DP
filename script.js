document.getElementById("contactForm").addEventListener("submit", function (e) {

  e.preventDefault();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  const status = document.getElementById("formStatus");

  if (email && message) {

    // Simulate form submission

    status.style.color = "green";

    status.textContent = "Thank you! Your message has been sent.";

    

    // Clear form

    this.reset();

  } else {

    status.style.color = "red";

    status.textContent = "Please fill in all fields.";

  }

});