// Mobile menu
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

// Highlight the current page in the menu
var current = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(function (link) {
  if (link.getAttribute("href") === current) {
    link.classList.add("active");
  }
});

// Destination filter buttons
var buttons = document.querySelectorAll(".filters button");
var places = document.querySelectorAll("[data-region]");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    buttons.forEach(function (b) { b.classList.remove("on"); });
    btn.classList.add("on");
    var region = btn.dataset.filter;
    places.forEach(function (p) {
      p.style.display = (region === "all" || p.dataset.region === region) ? "block" : "none";
    });
  });
});

// Contact form check
var form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var out = document.getElementById("formMsg");
    if (name === "" || email.indexOf("@") === -1 || message === "") {
      out.style.color = "#b00020";
      out.textContent = "Please fill in all fields with a valid email.";
    } else {
      out.style.color = "#0b6b3a";
      out.textContent = "Thanks " + name + "! Your message was received (demo only).";
      form.reset();
    }
  });
}
