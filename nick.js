// Data Protection Alert
function dataProtectionAlert() {
  alert(
    "DATA PROTECTION NOTICE:\n\n" +
    "Nick Kicks collects personal data in compliance with the " +
    "Kenya Data Protection Act (2019). " +
    "Your information is used only for service delivery."
  );
}

// Search function
function searchProducts() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let products = document.getElementsByClassName("card");

  for (let i = 0; i < products.length; i++) {
    let name = products[i].getElementsByTagName("h3")[0];
    let text = name.textContent.toLowerCase();
    products[i].style.display = text.includes(input) ? "block" : "none";
  }
}

// Form validation
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (name === "" || email === "" || password === "") {
    alert("All fields are required.");
    return false;
  }

  alert("Registration successful!");
  return true;
}

// Cookie
function setCookie() {
  document.cookie = "nickKicksVisited=true; max-age=86400";
}

