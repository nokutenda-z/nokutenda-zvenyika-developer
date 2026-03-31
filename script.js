// PROJECT DATA (dynamic rendering)
const projects = [
  {
    title: "Portfolio Website",
    desc: "Personal responsive portfolio site",
    tech: "HTML, CSS, JS",
    year: 2026
  },
  
  {
    title: "Finance Tracker",
    desc: "Tracks income and expenses for Bilcro company Murambinda",
    tech: "JavaScript, LocalStorage",
    year: 2025
  },
  {
    title: "Weather App",
    desc: "Real-time weather data app",
    tech: "API, JS",
    year: 2025
  }
];

const container = document.getElementById("projectContainer");

projects.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("project");

  div.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <small>${p.tech} | ${p.year}</small>
  `;

  container.appendChild(div);
});

// CONTACT FORM VALIDATION
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name && email && message) {
    msg.textContent = "Message sent successfully!";
    msg.style.color = "lightgreen";
    form.reset();
  } else {
    msg.textContent = "Please fill all fields!";
    msg.style.color = "red";
  }
});

// THEME TOGGLE (localStorage)
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

// LOAD SAVED THEME
window.addEventListener("load", () => {
  const saved = localStorage.getItem("theme");
  if (saved === "light") {
    document.body.classList.add("light");
  }
});