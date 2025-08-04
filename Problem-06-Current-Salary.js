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
