function isEven(number) {

    if (number % 2 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log(isEven(4));

//Functie + array combineren

let arrayy = [1, 2, 3, 4, 5, 6];

for (let num of arrayy) {
    if (isEven(num)) {
        console.log(num);
    }

}
