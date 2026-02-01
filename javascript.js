// Navigation and Section Management
function showSection(id) {
  // Hide all sections
  document.querySelectorAll("section").forEach((sec) => {
    sec.classList.remove("active");
  });

  // Update nav buttons
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  // Show selected section
  document.getElementById(id).classList.add("active");

  // Update active nav button
  event.target.classList.add("active");

  // Scroll to top
  window.scrollTo(0, 0);
}

// Job Filtering
function filterJobs() {
  const searchInput = document
    .getElementById("searchInput")
    .value.toLowerCase();
  const locationFilter = document
    .getElementById("locationFilter")
    .value.toLowerCase();
  const jobCards = document.querySelectorAll(".job");

  jobCards.forEach((job) => {
    const jobTitle = job.querySelector("h3").textContent.toLowerCase();
    const jobCompany = job.querySelector("p").textContent.toLowerCase();
    const jobLocation = job.querySelectorAll("p")[1].textContent.toLowerCase();

    const matchesSearch =
      jobTitle.includes(searchInput) || jobCompany.includes(searchInput);
    const matchesLocation =
      locationFilter === "" || jobLocation.includes(locationFilter);

    if (matchesSearch && matchesLocation) {
      job.style.display = "block";
      job.style.animation = "fadeIn 0.3s ease-in";
    } else {
      job.style.display = "none";
    }
  });
}

// Form Validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  return password.length >= 6;
}

// Login Function
function login(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!validateEmail(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  if (!validatePassword(password)) {
    alert("Password must be at least 6 characters long!");
    return;
  }

  showNotification("Login Successful! Welcome back 👋");
  document.querySelector("#login form").reset();
  setTimeout(() => showSection("home"), 1500);
}

// Register Function
function register(e) {
  e.preventDefault();

  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;

  if (name.length < 3) {
    alert("Name must be at least 3 characters long!");
    return;
  }

  if (!validateEmail(email)) {
    alert("Please enter a valid email address!");
    return;
  }

  if (!validatePassword(password)) {
    alert("Password must be at least 6 characters long!");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  showNotification(
    "Account Created Successfully! 🎉 Please login to continue.",
  );
  document.querySelector("#register form").reset();
  setTimeout(() => showSection("login"), 2000);
}

// Apply for Job
function apply(e, jobTitle) {
  e.preventDefault();
  showNotification(`Applied for ${jobTitle}! ✅ We'll contact you soon.`);
}

// Post Job
function postJob(e) {
  e.preventDefault();

  const title = document.getElementById("jobTitle").value;
  const company = document.getElementById("companyName").value;
  const location = document.getElementById("jobLocation").value;
  const salary = document.getElementById("salary").value;
  const experience = document.getElementById("experience").value;
  const description = document.getElementById("description").value;

  if (title.length < 3) {
    alert("Please enter a valid job title!");
    return;
  }

  if (description.length < 10) {
    alert("Job description must be at least 10 characters!");
    return;
  }

  showNotification(`Job posted successfully! 🚀 \n${title} at ${company}`);
  document.querySelector("#post form").reset();
  setTimeout(() => showSection("home"), 2000);
}

// Notification System
function showNotification(message) {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px 25px;
    border-radius: 10px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease-in;
    font-weight: bold;
    max-width: 350px;
    word-wrap: break-word;
  `;

  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// CSS Animations for Notifications
if (!document.querySelector("style[data-notifications]")) {
  const style = document.createElement("style");
  style.setAttribute("data-notifications", "true");
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}
