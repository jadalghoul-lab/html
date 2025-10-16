let namen = parseInt(prompt("Hoe veel namen wil je invoeren?"));
let names = [];
for (let i = 0; i < namen; i++) {
    let name = prompt(`Geef de naam${i + 1}:`);
    names.push(name);
}
let countLongNaam = names.filter(name => name.length > 5).length;
alert(`Er is  ${countLongNaam} meer dan 5 karakters in de naam `);
