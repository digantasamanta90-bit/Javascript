const URL = "https://catfact.ninja/fact"

const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");


const getFacts = async () => {
    console.log("getting data...");
    let response = await fetch(URL);
    // console.log(response);
    
    // let promise = await fetch(URL);
    let data = await response.json();
    console.log(data);
    // console.log(promise);
    // factPara.innerText = data[0].text;
    factPara.innerText = data.fact;
};
getFacts();
btn.addEventListener("click", getFacts);
