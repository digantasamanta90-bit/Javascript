// let gameNum = 24;

// let userNum = prompt("Guess the game number: ");

// if(gameNum==userNum){
//     console.log("Congrats you guessed the correct number")
// }else{
//     console.log("Sorry guess again")
//     userNum = prompt("Guess again: ");
// }

let gameNum = 24;

let userNum = prompt("Guess the game number: ");

while (gameNum!=userNum){
    userNum = prompt("Wrong number, Guess again: ");
}

console.log("Congrats you guessed the correct number")