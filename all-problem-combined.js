/* Problem -01 ( Divide the Asset ) */

let areas = [100, 15, 2060];

console.log("Value of area ( 0 < number <= 10^9 ) | Output (number)");

for (let area of areas) {

        let output = area / 2;
        console.log(area.toString().padEnd(37) + "| " + output);

}




/* Problem -02 ( Cycle or Laptop ) */

let moneyList = [45000, 10000, 9999];

console.log("Value of money ( 0 < number <= 10^9 ) | Output (string)");

for (let money of moneyList) {
    let gift = "";

    if (money >= 25000) {
        gift = "Laptop";
    } else if (money >= 10000) {
        gift = "Cycle";
    } else {
        gift = "Chocolate";
    }

    console.log(money.toString().padEnd(37) + "| " + gift);
}


/* Problem -03 ( Medicine Planner ) */
let lastDay  = [4, 6];

console.log("Value of lastDay ( 3 < number <= 30 ) | Output ( string )");

for (let last of lastDay) {
    let lines = [];

    for (let day = 1; day <= last; day++) {
        if (day % 3 === 0) {
            lines.push(`${day} - medicine`);
        } else {
            lines.push(`${day} - rest`);
        }
    }

    console.log(last.toString().padEnd(38) + "| " + lines[0]);

    for (let i = 1; i < lines.length; i++) {
        console.log(" ".repeat(38) + "| " + lines[i]);
    }
}



/* Problem 04 - (Delete / Store) */

let fileNames = [
    "result.pdf",
    "data.docx",
    "pdfData.jpg",
    "#exp.mp4",
    "docx.txt",
    "docx.xpdf",
    "slipdf.txt"
];

console.log("Value of fileName ( string )         | Output ( string )");

for (let name of fileNames) {
    let action = (
        name.startsWith("#") || 
        name.endsWith(".pdf") || 
        name.endsWith(".docx")
    ) ? "Store" : "Delete";

    console.log(name.padEnd(37) + "| " + action);
}



/* Problem 05 - ( PH Email Generator ) */

let students = [
    { name: "jhankar", roll: 1014, department: "cse" },
    { name: "monu", roll: 99, department: "eee" },
    { name: "mewo", roll: 96, department: "cse" }
];

console.log("Value of Student ( object )                      | Output (string)");

for (let student of students) {
    let email = `${student.name}${student.roll}.${student.department}@ph.ac.bd`;
    let objectString = `{ name: "${student.name}", roll: ${student.roll}, department: "${student.department}" }`;
    console.log(objectString.padEnd(40) + "| " + email);
}




/* Problem 06 : (Current Salary) */

let testCases = [
    { startingSalary: 45000, experience: 30 },
    { startingSalary: 15000, experience: 3 },
    { startingSalary: 30000, experience: 40 }
];

console.log("startingSalary (0 < number <=106 ) | experience (0 < number <=50 ) | Output (2 decimal)");

for (let test of testCases) {
    let finalSalary = test.startingSalary * Math.pow(1.05, test.experience);
    console.log(
        test.startingSalary.toString().padEnd(32) + " " +
        test.experience.toString().padEnd(25) + " " +
        finalSalary.toFixed(2)
    );
}
