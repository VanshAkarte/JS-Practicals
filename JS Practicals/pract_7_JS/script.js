// Populate dropdowns for day, month, and year
window.onload = function () {
  const day = document.getElementById("day");
  const month = document.getElementById("month");
  const year = document.getElementById("year");

  for (let i = 1; i <= 31; i++) {
    day.innerHTML += `<option value="${i}">${i}</option>`;
  }

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  months.forEach(m => month.innerHTML += `<option value="${m}">${m}</option>`);

  for (let i = 2025; i >= 1950; i--) {
    year.innerHTML += `<option value="${i}">${i}</option>`;
  }
};

// Highlight input fields on focus and blur
document.querySelectorAll("input").forEach(input => {
  input.addEventListener("focus", function() {
    this.style.backgroundColor = "#e6f7ff";
  });
  input.addEventListener("blur", function() {
    this.style.backgroundColor = "white";
  });
});

// Form validation on submit
document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();
  validateForm();
});

function validateForm() {
  const firstname = document.getElementById("firstname").value.trim();
  const lastname = document.getElementById("lastname").value.trim();
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const repassword = document.getElementById("repassword").value;
  const terms = document.getElementById("terms").checked;

  if (!firstname || !lastname || !username || !email || !password || !repassword) {
    alert("⚠️ Please fill all mandatory fields!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("📧 Please enter a valid email address!");
    return;
  }

  if (password !== repassword) {
    alert("❌ Passwords do not match!");
    return;
  }

  if (!terms) {
    alert("☑️ You must agree to the terms & conditions!");
    return;
  }

  alert("✅ Form submitted successfully!");
  document.getElementById("signupForm").reset();
}
