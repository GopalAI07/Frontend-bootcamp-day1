let title=document.getElementById("title");
let btn=document.querySelector(".btn");
let p=document.querySelectorAll("p");

console.log("title",title)
console.log("btn",btn)
console.log("p",p)



btn.addEventListener("click", () => {
  title.textContent = "Title Changed!";
});

title.style.color = "blue";
title.style.fontSize = "30px";

title.innerHTML = "<span style='color:red'>Updated!</span>";

btn.addEventListener("click", () => {
  console.log("Button clicked!");
});

const input = document.getElementById("username");

input.addEventListener("input", () => {
  console.log("You typed:", input.value);
});

document.getElementById("parent").addEventListener("click", () => {
  console.log("Parent clicked");
});

document.getElementById("child").addEventListener("click", () => {
  console.log("Child clicked");
  event.stopPropagation();
});

const form = document.getElementById("loginForm");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page refresh

  const user = document.getElementById("form-username").value.trim();
  const pass = document.getElementById("form-password").value.trim();

  if (!user || !pass) {
    alert("All fields are required.");
    return;
  }

  if (pass.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  alert("Login successful!");
});