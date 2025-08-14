
const searchMenu = document.getElementById("searchMenu")
const searchDisplay = document.getElementById("searchDisplay")
const leftarrow = document.getElementById("leftarrow")
const ViewAll1 = document.querySelector("#ViewALL", [0])
const women = document.getElementById("Women")
const womenBtn = document.getElementById("women")
const men = document.getElementById("Men")
const menBtn = document.getElementById("men")
const kids = document.getElementById("Kids")
const kidsBtn = document.getElementById("kids")
const baby = document.getElementById("Baby")
const babyBtn = document.getElementById("baby")
const removeMenu = document.getElementById("removeMenu")


// function activenow(el) {
//     const active = document.querySelector("#Women")
//     // const visible = document.querySelector("#Women")

//     if (active) {

//     active.classList.remove("active", "Women");

//     }
//     // if (visible) visible.classList.remove("Women");

//     el.classList.add("active");

//     const content = document.getElementById(el.href.split("#")[1]);
//     const contain = document.getElementById(content);

//     if (content) {
//         content.classList.add("Women");
//     }
// }
// const all = document.querySelector(".all")
// document.addEventListener("click", (e) => {
//     const link = all.target.closest(".tap a");
//     if (link) {
//         e.preventDefault();
//         activenow(link);
//     }
//     // if (e.target.matches(".tap a")) {
//     //     e.preventDefault();
//     //     activenow(e.target);
//     // }
// })

function currentfile(){
    window.location.href = "../main/index.html";
}
removeMenu.addEventListener("click", () => {
   currentfile()
})

searchMenu.addEventListener("click", () => {
    searchDisplay.classList.remove("hidden")
}) 

leftarrow.addEventListener("click", ()=> {
    searchDisplay.classList.add("hidden")
})


ViewAll1.onclick = () => {
    window.location.href = "../main/Viewall.html"
}


function hideAll() {
    men.classList.add("hidden")
    women.classList.add("hidden")
    kids.classList.add("hidden")
    baby.classList.add("hidden")
}

babyBtn.addEventListener("click", () => {
    hideAll();
    baby.classList.remove("hidden") 
})
womenBtn.addEventListener("click", () => {
    hideAll();
    women.classList.remove("hidden") 
})
kidsBtn.addEventListener("click", () => {
    hideAll();
    kids.classList.remove("hidden") 
})
menBtn.addEventListener("click", () => {
    hideAll();
    men.classList.remove("hidden") 
})

function underline() {
    womenBtn.classList.add("no-underline")
    menBtn.classList.add("no-underline")
    kidsBtn.classList.add("no-underline")
    babyBtn.classList.add("no-underline")
}

babyBtn.addEventListener("click", () => {
    underline();
    babyBtn.classList.remove("no-underline")
    babyBtn.classList.add("underline","decoration-[red]") 
})
womenBtn.addEventListener("click", () => {
    underline();
    womenBtn.classList.remove("no-underline")
    womenBtn.classList.add("underline","decoration-[red]")  
})
kidsBtn.addEventListener("click", () => {
    underline();
    kidsBtn.classList.remove("no-underline")
    kidsBtn.classList.add("underline","decoration-[red]")  
})
menBtn.addEventListener("click", () => {
   underline();
    menBtn.classList.remove("no-underline")
    menBtn.classList.add("underline","decoration-[red]")  
})




