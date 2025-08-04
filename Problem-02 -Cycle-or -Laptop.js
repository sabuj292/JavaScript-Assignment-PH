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
