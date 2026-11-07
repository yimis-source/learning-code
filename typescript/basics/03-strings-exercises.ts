const greeting: string = "Hola";
const audience: string = "familia";

// 1. Concatena dos cadenas.
const fullGreeting: string = greeting + " " + audience;
console.log(fullGreeting);

// 2. Muestra la longitud.
console.log(fullGreeting.length);

// 3. El acceso por índice puede devolver undefined si el string está vacío.
const firstCharacter: string | undefined = fullGreeting[0];
const lastCharacter: string | undefined = fullGreeting.at(-1);
console.log(firstCharacter, lastCharacter);

// 4. Convierte a mayúsculas y minúsculas.
console.log(fullGreeting.toUpperCase(), fullGreeting.toLowerCase());

// 5. Crea una cadena de varias líneas.
const multilineText: string = `Primera línea
Segunda línea`;
console.log(multilineText);

// 6. Interpola una variable.
const interpolatedText: string = `El saludo es: ${fullGreeting}`;
console.log(interpolatedText);

// 7. Reemplaza todos los espacios por guiones.
const hyphenatedText: string = multilineText.replaceAll(" ", "-");
console.log(hyphenatedText);

// 8. Comprueba si contiene una palabra.
console.log(fullGreeting.includes("familia"));

// 9. Compara dos cadenas.
const anotherGreeting: string = "Hola familia";
console.log(fullGreeting === anotherGreeting);

// 10. Compara las longitudes.
console.log(fullGreeting.length === anotherGreeting.length);

export {};
