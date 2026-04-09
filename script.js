function showSignup() {
  document.getElementById("signupForm").classList.remove("hidden");
  document.getElementById("loginForm").classList.add("hidden");

  document.getElementById("signupTab").classList.add("active");
  document.getElementById("loginTab").classList.remove("active");
}

function showLogin() {
  document.getElementById("loginForm").classList.remove("hidden");
  document.getElementById("signupForm").classList.add("hidden");

  document.getElementById("loginTab").classList.add("active");
  document.getElementById("signupTab").classList.remove("active");
}

/* signup validation  */
document.getElementById("signupForm").addEventListener("submit", function(e){
  e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let city = document.getElementById("city").value.trim();
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

  let valid = true;


  document.querySelectorAll(".error").forEach(e => e.textContent="");

  if (!/^[A-Za-z]{3,}$/.test(name)){
     document.getElementById("nameError").textContent = "Enter valid name (min 3 letters)";valid = false;}

  if(!/^[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/.test(email)){ 
    document.getElementById("emailError").textContent="Invalid email";valid = false;}

  if(!/^\d{10}$/.test(phone)){
    document.getElementById("phoneError").textContent="10 digits only"; valid = false;
  }

  if(!/^[A-Za-z]+$/.test(city)){
    document.getElementById("cityError").textContent="Only alphabets"; valid = false;
  }

  if(!/^[a-zA-Z0-9._$-*@!#]{8,}$/.test(password)){
    document.getElementById("passError").textContent="Min 5 chars, letters & numbers"; valid = false;
  }

  if(password !== confirm){
    document.getElementById("confirmError").textContent="Passwords not match";valid = false;
  }

  if(valid){
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);
     
    showSuccessModal();   

    setTimeout(() => { 
      showLogin(); 
     }, 2000);
}

});

/* Login validation  */
document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  let email = document.getElementById("loginEmail").value.trim().toLowerCase();
  let password = document.getElementById("loginPassword").value.trim();

  let savedEmail = localStorage.getItem("userEmail");
  let savedPassword = localStorage.getItem("userPassword");

  if(savedEmail && savedPassword &&
   email === savedEmail.toLowerCase() &&
   password === savedPassword){
     

  window.location.href = "tourist.html"; 
} else 
{
  alert("Invalid credentials");
}
});

/* suceessmodal */
function showSuccessModal() {
  const modal = new bootstrap.Modal(document.getElementById('successModal'));
  modal.show();

  setTimeout(() => {
    modal.hide();
  }, 3000);
}

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const togglePassword = document.getElementById("togglePassword");
const toggleConfirm = document.getElementById("toggleConfirm");

togglePassword.addEventListener("change", () => {
  password.type = togglePassword.checked ? "text" : "password";
});

toggleConfirm.addEventListener("change", () => {
  confirmPassword.type = toggleConfirm.checked ? "text" : "password";
});

/*  Login modal  */
  function logout() {
    const modal = new bootstrap.Modal(document.getElementById('logoutModal'));
    modal.show();

  localStorage.removeItem("userEmail");
  localStorage.removeItem("userPassword");

  setTimeout(() => {
 window.location.href = "index.html";
  }, 3000);

  }