// const student = {
//     fullName: "Diganta Samanta",
//     marks: 74,
//     printMarks: function () {
//         console.log("marks = ", this.marks);
        
//     },
// };

// const employee = {
//     calcTax(){
//         console.log("tax rate is 10%");
        
//     },
// };

// const karanArjun1 = {
//     salary: 50000,
// };
// const karanArjun2 = {
//     salary: 50000,
//     calcTax(){
//         console.log("tax rate is 20%");
        
//     },
// };
// const karanArjun3 = {
//     salary: 50000,
// };
// const karanArjun4 = {
//     salary: 50000,
// };

// karanArjun1.__proto__=employee;
// karanArjun2.__proto__=employee;
// karanArjun3.__proto__=employee;
// karanArjun4.__proto__=employee;



// class ToyotaCar {
//     start(){
//         console.log("start");
        
//     }
//     stop(){
//         console.log("stop");
        
//     }
// } 
// let fortuner = new ToyotaCar();

let DATA = "secret information";

class User {
    constructor(name, email){
        this.name = name;
        this.email = email;
    }

    viewData(){
        console.log("data = ", DATA);
        
    }
}

class Admin extends User {
    constructor(name, email ){
        super(name, email); 
    }
    editData() {
        DATA = "some new value";
    }
}


let student1 = new User("Diganta", "digu@email.com");
let student2 = new User("PP", "pp@email.com");
let teacher1 = new User("Bapuji", "bapu@email.com");

let admin1 = new Admin("admin", "admin@college.com");