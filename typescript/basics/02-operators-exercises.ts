// 1. Operaciones aritméticas.
const firstNumber: number = 20;
const secondNumber: number = 6;
const sum: number = firstNumber + secondNumber;
const subtraction: number = firstNumber - secondNumber;
const multiplication: number = firstNumber * secondNumber;
const division: number = firstNumber / secondNumber;
const remainder: number = firstNumber % secondNumber;
console.log({ sum, subtraction, multiplication, division, remainder });

// 2. Operadores de asignación compuestos.
let assignedNumber: number = 10;
assignedNumber += 5;
assignedNumber -= 2;
assignedNumber *= 3;
assignedNumber /= 2;
assignedNumber %= 4;
console.log(assignedNumber);

// 3. Cinco comparaciones verdaderas.
const trueComparisons: boolean[] = [5 > 3, 2 < 4, 3 >= 3, 5 <= 5, 10 === 10];
console.log(trueComparisons);

// 4. Cinco comparaciones falsas.
const falseComparisons: boolean[] = [5 < 3, 2 > 4, 3 > 3, 5 > 5, 10 !== 10];
console.log(falseComparisons);

// 5–8. Operadores lógicos y negación.
const bothConditions: boolean = firstNumber > 10 && secondNumber < 10;
const eitherCondition: boolean = firstNumber < 10 || secondNumber < 10;
const combinedConditions: boolean = (firstNumber > 10 && secondNumber > 10) || secondNumber === 6;
const invertedCondition: boolean = !bothConditions;
console.log({ bothConditions, eitherCondition, combinedConditions, invertedCondition });

// 9. El ternario produce una de estas dos cadenas.
const access: "permitido" | "denegado" = firstNumber >= 18 ? "permitido" : "denegado";
console.log(access);

// 10. Combina operadores aritméticos, de comparación y lógicos.
const isInRange: boolean = (firstNumber + secondNumber > 20) && firstNumber % 2 === 0;
console.log(isInRange);

export {};
