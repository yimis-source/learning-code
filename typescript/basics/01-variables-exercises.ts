// 1. Comentario de una línea.
/* Comentario de varias líneas. */

// 2–3. Variables con los tipos primitivos de TypeScript.
let text: string = "Hola, TypeScript";
let quantity: number = 42;
let isActive: boolean = true;
let emptyValue: null = null;
let notAssigned: undefined = undefined;
let largeInteger: bigint = BigInt("9007199254740991");
let identifier: symbol = Symbol("identifier");

// 4. Muestra el valor y el tipo de cada variable.
console.log(text, typeof text);
console.log(quantity, typeof quantity);
console.log(isActive, typeof isActive);
console.log(emptyValue, typeof emptyValue); // typeof null devuelve "object" por una peculiaridad histórica de JavaScript.
console.log(notAssigned, typeof notAssigned);
console.log(largeInteger, typeof largeInteger);
console.log(identifier, typeof identifier);

// 5. Cambia cada variable por otro valor del mismo tipo.
text = "Adiós";
quantity = 100;
isActive = false;
emptyValue = null;
notAssigned = undefined;
largeInteger = BigInt("12345678901234567890");
identifier = Symbol("new-identifier");

// 6. Esta asignación produciría un error de TypeScript porque quantity es number.
// quantity = "cien";

// 7. Constantes con valores primitivos.
const fixedText: string = "constante";
const fixedQuantity: number = 10;
const fixedBoolean: boolean = true;
const fixedNull: null = null;
const fixedUndefined: undefined = undefined;
const fixedBigint: bigint = BigInt("1000");
const fixedSymbol: symbol = Symbol("fixed");

console.log(fixedText, fixedQuantity, fixedBoolean, fixedNull, fixedUndefined, fixedBigint, fixedSymbol);

// 8. Una constante no se puede reasignar; esta línea daría error de compilación.
// fixedQuantity = 20;

// 9. Un tipo unión permite que la variable contenga un número o un string.
let textOrNumber: string | number = "doce";
textOrNumber = 12;
console.log(textOrNumber);

// 10. TypeScript infiere que inferredMessage es string.
let inferredMessage = "Tipo inferido";
console.log(inferredMessage, typeof inferredMessage);

export {};
