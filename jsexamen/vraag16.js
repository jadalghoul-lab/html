let numbers = [];
for (let i = 0; i < 5; i++) {
    let input = prompt("Geef een getal:");
    numbers.push(parseInt(input, 10));
}
let groterthan = numbers.filter(number => number > 10);
console.log("Getallen groter > 10: " + groterthan.join(", "));
alert("Getallen > 10: " + groterthan.join(", "));


