//register page
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  alert("Registration Successful!");
  this.reset();
});


    // Simple JS validation login 
    document.getElementById("loginForm").addEventListener("submit", function(event) {
      event.preventDefault(); // Prevent actual form submission

      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      if (email === "" || password === "") {
        alert("Please fill in both fields.");
      } else {
        alert("Login successful for " + email);
      }
    });

    //cart page
    let cartCount = 0;

    function addToCart(product) {
      cartCount++;
      document.getElementById("cart").innerText = "Cart: " + cartCount;
      alert(product + " has been added to your cart!");
    }

    //contact
        document.getElementById("contactForm").addEventListener("submit", function(e){
      e.preventDefault();
      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let message = document.getElementById("message").value;

      if(name && email && message){
        alert("Thank you, " + name + "! Your message has been sent.");
        document.getElementById("contactForm").reset();
      } else {
        alert("Please fill in all fields.");
      }
    });

    //cart page
    const quantityInput = document.getElementById("quantity");
    const priceDisplay = document.getElementById("price");

    function updatePrice() {
      let qty = parseInt(quantityInput.value) || 0;
      let pricePerPiece = 25; // Rs.25 per sheet
      let total = qty * pricePerPiece;
      priceDisplay.textContent = "Rs. " + total + " (Inclusive of all Taxes)";
    }

    quantityInput.addEventListener("input", updatePrice);