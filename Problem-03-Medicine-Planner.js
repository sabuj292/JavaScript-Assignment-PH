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
