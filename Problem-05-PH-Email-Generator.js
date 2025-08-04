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
