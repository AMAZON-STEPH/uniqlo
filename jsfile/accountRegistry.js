const show = document.getElementById("show");
const emailAddress = document.getElementById("emailAddress");
const emailRenter = document.getElementById("emailRenter");
const letternumber = document.getElementById("letternumber");
const caseletter = document.getElementById("caseletter");
const letterspecial = document.getElementById("letterspecial");
const password = document.getElementById("password");
const fanumber = document.getElementById("fanumber");
const faletter = document.getElementById("faletter");
const faspecial = document.getElementById("faspecial");
const p2 = document.getElementById("p2");
const p3 = document.getElementById("p3");
const checkBox1 = document.getElementById("checkBox1")
const checkBox2 = document.getElementById("checkBox2")
const checkBox3 = document.getElementById("checkBox3")
const checkBox4 = document.getElementById("checkBox4")


show.addEventListener("click", () => {
  Display = password.getAttribute("type") === "password" ? "text" : "password";
  password.setAttribute("type", Display);

  show.classList.toggle("fa-eye");
  show.classList.toggle("fa-eye-slash");
});

emailAddress.addEventListener("click", () => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailAddress.value.trim() === "") {
    p2.innerText = "Please enter a valid email address";
    p2.classList.add("text-[red]");
    emailAddress.classList.remove("border", "border gray-500");
    emailAddress.classList.add("border", "border-[red]");
  } else if (!emailAddress.value.match(emailRegex)) {
    p2.innerText = "Please enter a valid email address.";
    p2.classList.add("text-[red]");
  } else {
    p2.innerText = "";
    p2.classList.remove("text-[red]");
  }
});

emailRenter.addEventListener("input", () => {
  if (emailRenter.value.trim() === "") {
    p3.innerText = "Please enter a valid email address";
    p3.classList.add("text-[red]");
    emailRenter.classList.remove("border", "border-gray-800");
    emailRenter.classList.add("border", "border-[red]");
  } else if (!emailRenter.value.match(emailRegex)) {
    p3.innerText = "Please enter a valid email address.";
    p3.classList.add("text-[red]");
  } else {
    p3.innerText = "";
    p3.classList.remove("text-[red]");
  }
});

password.addEventListener("input", () => {
  const ridgex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_])^.{8,20}$/;
  const between = /^.{8,20}$/;
  const numbers = /^(?=.*\d)/;
  const lower = /(?=.*[a-z])/;
  const upper = /(?=.*[A-Z])/;
  const special = /(?=.*[\W_])/;

  !password.value.match(between)
    ? fanumber.classList.add("text-[red]")
    : fanumber.classList.add("text-[green]");

  !password.value.match(between)
    ? letternumber.classList.add("text-[red]")
    : letternumber.classList.add("text-[green]");

  !(
    (password.value.match(numbers) && password.value.match(lower)) ||
    password.value.match(upper)
  )
    ? caseletter.classList.add("text-[red]")
    : caseletter.classList.add("text-[green]");

  !(
    (password.value.match(numbers) && password.value.match(lower)) ||
    password.value.match(upper)
  )
    ? faletter.classList.add("text-[red]")
    : faletter.classList.add("text-[green]");

  !password.value.match(special)
    ? faspecial.classList.add("text-[red]")
    : faspecial.classList.add("text-[green]");

  !password.value.match(special)
    ? letterspecial.classList.add("text-[red]")
    : letterspecial.classList.add("text-[green]");
});

checkBox1.addEventListener("click", () => {
  checkBox1.classList.toggle("fa-check-square")
  checkBox1.classList.toggle("fa-square")
})
checkBox2.addEventListener("click", () => {
  checkBox2.classList.toggle("fa-check-square")
  checkBox2.classList.toggle("fa-square")
})

checkBox3.addEventListener("click", () => {
  checkBox3.classList.toggle("fa-square")
  checkBox3.classList.toggle("fa-check-square")
})
checkBox4.addEventListener("click", () => {
  checkBox4.classList.toggle("fa-square")
  checkBox4.classList.toggle("fa-check-square")
}) 

let userinfo = JSON.parse(localStorage.getItem())