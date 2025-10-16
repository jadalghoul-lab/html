let score = prompt("geef mij je score van 20");
if (score < 10) {
    console.log("Onvoldoende");
} else if (score <= 13) {
    console.log("Voldoende");
} else if (score >= 14 && score <= 17) {
    console.log("Goed");
} else if (score >= 18) {
    console.log("Uitstekend");
}
