const search = document.getElementById("search");
const searchDisplay = document.getElementById("searchDisplay");
const leftarrow = document.getElementById("leftarrow");
const account = document.getElementById("account");
const accountDisplay = document.getElementById("accountDisplay");
const trash = document.getElementById("trash")
const menu = document.getElementById("menu")
const menudisplay = document.getElementById("menudisplay")
const removeOption = document.getElementById("removeOption")

removeOption.addEventListener("click", () => {
  menudisplay.classList.add("hidden")
})

menu.addEventListener("click", () => {
  menudisplay.classList.remove("hidden")
})

search.addEventListener("click", () => {
searchDisplay.classList.remove("hidden");
} )

leftarrow.addEventListener("click", () => {
  searchDisplay.classList.add("hidden");
})
trash.addEventListener("click", () => {
    trash.classList.toggle("fa-remove")
    trash.classList.toggle("fa-trash")
})











