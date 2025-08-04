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
