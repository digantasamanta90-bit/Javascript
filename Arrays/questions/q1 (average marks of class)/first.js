/*For a given array with marks of students -> [85,97,44,37,76,60]
Find the average marks of the class.*/

let marks = [85,97,44,37,76,60];
let sum = 0;
for (let val of marks){
    sum += val;
}

console.log("Average marks of the class is",sum/marks.length);
