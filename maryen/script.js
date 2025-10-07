document.addEventListener('DOMContentLoaded', function () {
  // Handle form submission (for demonstration purposes, doesn't actually send an email)
  const form = document.getElementById('contact-form');
  
  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
      alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
      form.reset();
    } else {
      alert("Please fill in all fields before submitting.");
    }
  });
});
