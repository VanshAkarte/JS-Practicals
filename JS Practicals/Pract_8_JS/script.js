let currentPage = 1;

function nextPage() {
  if (validatePage1()) {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "block";
    currentPage = 2;
  }
}

function prevPage() {
  document.getElementById("page2").style.display = "none";
  document.getElementById("page1").style.display = "block";
  currentPage = 1;
}

function validatePage1() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;
  const sex = document.querySelector('input[name="sex"]:checked');
  const eyeColor = document.getElementById("eyeColor").value;
  const photo = document.getElementById("photo").value;

  if (name === "") {
    alert("Please enter your full name.");
    return false;
  }
  if (age === "" || age <= 0) {
    alert("Please enter a valid age.");
    return false;
  }
  if (!sex) {
    alert("Please select your gender.");
    return false;
  }
  if (eyeColor === "") {
    alert("Please select your eye color.");
    return false;
  }
  if (photo === "") {
    alert("Please upload your photo.");
    return false;
  }

  return true;
}

function validateForm() {
  const gymBefore = document.querySelector('input[name="gymBefore"]:checked');
  const workoutTime = document.getElementById("workoutTime").value;
  const ability = document.getElementById("ability").value.trim();
  const message = document.getElementById("message");

  message.style.color = "yellow";
  message.innerText = "";

  if (!gymBefore) {
    message.innerText = "⚠️ Please specify if you have been to a gym before.";
    return false;
  }
  if (workoutTime === "") {
    message.innerText = "⚠️ Please select your preferred workout time.";
    return false;
  }
  if (ability === "") {
    message.innerText = "⚠️ Please describe your athletic ability.";
    return false;
  }

  message.style.color = "lightgreen";
  message.innerText = "✅ Form submitted successfully! Welcome to the gym.";
  document.getElementById("gymForm").reset();

  // Reset to page 1
  setTimeout(() => {
    prevPage();
    message.innerText = "";
  }, 2000);

  return false; // prevent actual form submission
}
