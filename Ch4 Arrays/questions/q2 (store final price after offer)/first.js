/*For a given array with prices of 5 items -> [250,645,300,900,50] All items have an offer of 10% OFF on them. Change the array to store final price after applying offer*/

// let prices = [250,645,300,900,50];
// for(let i=0;i<prices.length;i++){
//     finalPrice = (prices*(90/100));
// }

// console.log(finalPrice);

let prices = [250,645,300,900,50];
let i = 0;
for (let price of prices){
    console.log(`value before = ${prices[i]}`);
    let offer = price/10;
    prices[i]=prices[i]-offer;
    console.log(`value after offer = ${prices[i]}`);
    i++;    
    
}
