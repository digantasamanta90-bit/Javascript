//  We are given array marks of students. Filter out of the marks of students that scored 90+

let marks = [97,65,90,43,99,89,94];

let toppers = marks.filter((val) => {
    return val > 90;
})

console.log(toppers);
