const show = document.getElementById("show");
const password = document.getElementById("password");
const emailAddress = document.getElementById("emailAddress");
const button = document.getElementById("button");
const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");

show.addEventListener("click", () =>{
 Display = password.getAttribute("type") === "password"? "text" : "password";
password.setAttribute("type",Display);

show.classList.toggle("fa-eye")
show.classList.toggle("fa-eye-slash")
});

button.addEventListener("click", () =>{
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 if (emailAddress.value.trim() === "") {
  p2.innerText = "Please enter a valid email address"
  p2.classList.add("text-[red]");
 } else if (!emailAddress.value.match(emailRegex)){
  p2.innerText = "Please enter a valid email address."
  p2.classList.add("text-[red]")
 } else{
   p2.innerText = ""
   p2.classList.remove("text-[red]")
 }
})

button.addEventListener("click", () =>{
  const ridgex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/;

  if (password.value === ""){
     password.classList.remove("border", "border-gray-800")
    password.classList.add("border", "border-[red]", "border-2" )
    p1.innerText ="Please enter a password.";
    p1.classList.add("text-[red]")
  } else if (!password.value.match(ridgex)) {
    password.classList.remove("border", "border-gray-800")
    password.classList.add("border", "border-[red]", "border-2" )
    p1.innerText = "Password must be between 8-20 letters and contain both letters ,numbers and special character"
    p1.classList.add("text-[red]");
    
  } else {
    password.classList.remove("border-[red]");
    password.classList.add("border" , "border-[black]");
    p1.innerText = "";
  }

 
})

console.log(p1)
