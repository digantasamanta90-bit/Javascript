// Create a toggle button that changes the screen to dark mode when clicked and light mode when clicked again

let modeBtn = document.querySelector("#mode");
let currMode = "Light";
let body = document.querySelector("body")

modeBtn.addEventListener("click", () => {
    if (currMode ==="Light"){
        currMode = "dark"
        body.classList.add("dark");
        body.classList.remove("light");
    }else{
        currMode = "Light";
        body.classList.add("light");
        body.classList.add("dark");
    }
    console.log(currMode);
    
});