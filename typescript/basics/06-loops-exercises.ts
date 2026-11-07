// 1. Imprime los números del 1 al 20.
for (let number = 1; number <= 20; number++) console.log(number);

// 2. Suma los números del 1 al 100.
let sum: number = 0;
for (let number = 1; number <= 100; number++) sum += number;
console.log(sum);

// 3. Imprime los números pares del 1 al 50.
for (let number = 2; number <= 50; number += 2) console.log(number);

// 4. Recorre e imprime un array de nombres.
const names: string[] = ["Juan", "María", "Pedro", "Ana"];
for (const person of names) console.log(person);

// 5. Cuenta vocales sin distinguir mayúsculas y minúsculas.
const sentence: string = "Hola familia, ¿cómo están?";
let vowelCount: number = 0;
for (const character of sentence.toLowerCase()) {
  if ("aeiouáéíóú".includes(character)) vowelCount++;
}
console.log(vowelCount);

// 6. Multiplica todos los números de un array.
const numbers: number[] = [1, 2, 3, 4, 5];
let product: number = 1;
for (const value of numbers) product *= value;
console.log(product);

// 7. Muestra la tabla de multiplicar del 5.
for (let factor = 1; factor <= 10; factor++) {
  console.log(`5 x ${factor} = ${5 * factor}`);
}

// 8. Invierte una cadena usando un bucle.
const originalText: string = "TypeScript";
let reversedText: string = "";
for (let index = originalText.length - 1; index >= 0; index--) {
  reversedText += originalText[index];
}
console.log(reversedText);

// 9. Genera los primeros diez números de Fibonacci, empezando por 0 y 1.
const fibonacci: number[] = [];
let previous: number = 0;
let current: number = 1;
for (let index = 0; index < 10; index++) {
  fibonacci.push(previous);
  [previous, current] = [current, previous + current];
}
console.log(fibonacci);

// 10. Crea un array con los números mayores que 10.
const values: number[] = [4, 11, 8, 20, 3, 15];
const greaterThanTen: number[] = [];
for (const value of values) {
  if (value > 10) greaterThanTen.push(value);
}
console.log(greaterThanTen);

export {};
