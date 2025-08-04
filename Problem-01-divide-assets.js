/* Problem -01 ( Divide the Asset ) */

let areas = [100, 15, 2060];

console.log("Value of area ( 0 < number <= 10^9 ) | Output (number)");

for (let area of areas) {

        let output = area / 2;
        console.log(area.toString().padEnd(37) + "| " + output);

}

