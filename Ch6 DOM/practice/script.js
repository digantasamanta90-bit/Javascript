// let heading = document.getElementById("heading");
// console.dir(heading);

// let div = div.innerHTML = "<i>inner div</i>"

// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);
// h2.innerText = h2.innerText + " from Apna College Students"
// console.dir(h2.innerText);

// let divs = document.querySelectorAll(".box");
// divs[0].innerText = "new value 1";
// divs[1].innerText = "new value 2";
// divs[2].innerText = "new value 3";

// let divs = document.querySelectorAll(".box");
// let idx =1;
// for (div of divs){
//     div.innerText = `new value ${idx}`;
//     idx++;
// }


let newBtn = document.createElement("button");
newBtn.innerText = "click me!";
newBtn.style.color = "white";
newBtn.style.backgroundColor = "red";
document.querySelector("body").prepend(newBtn);