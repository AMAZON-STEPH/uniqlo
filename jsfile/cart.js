const removeLogin = document.getElementById("removeLogin");
const favourite = document.getElementById("favourite");
const login = document.getElementById("login")
const shopping = document.getElementById("shopping")

favourite.addEventListener("click", () => {
 login.classList.remove("hidden")
  // favourite.classList.add("")
})

removeLogin.addEventListener("click", () => {
  login.classList.add("hidden") 
})

shopping.onclick = () => {
  window.location.href = "/main/index.html";
};