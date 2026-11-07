const expectedName: string = "Yimis";
const name: string = "Yimis";

// 1. Imprime el nombre si coincide.
if (name === expectedName) console.log(name);

// 2. Comprueba usuario y contraseña.
const user: string = "yimis";
const password: string = "hola";
if (user === "yimis" && password === "hola") {
  console.log("Credenciales válidas");
} else {
  console.log("Credenciales inválidas");
}

// 3. Clasifica el número.
const number: number = -5;
if (number > 0) console.log("Positivo");
else if (number < 0) console.log("Negativo");
else console.log("Cero");

// 4. Comprueba la edad para votar.
const age: number = 16;
if (age >= 18) console.log("Puede votar");
else console.log(`No puede votar. Le faltan ${18 - age} años`);

// 5. El resultado solo puede ser uno de estos dos literales.
const ageStatus: "adulto" | "menor" = age >= 18 ? "adulto" : "menor";
console.log(ageStatus);

// 6. Determina la estación con validación del mes.
type Season = "invierno" | "primavera" | "verano" | "otoño" | "mes inválido";
const month: number = 7;
let season: Season;
if (month === 12 || month === 1 || month === 2) season = "invierno";
else if (month >= 3 && month <= 5) season = "primavera";
else if (month >= 6 && month <= 8) season = "verano";
else if (month >= 9 && month <= 11) season = "otoño";
else season = "mes inválido";
console.log(season);

// 7. Determina los días del mes (febrero tiene 28 días en este ejercicio).
let daysInMonth: number | "mes inválido";
if (month === 2) daysInMonth = 28;
else if ([4, 6, 9, 11].includes(month)) daysInMonth = 30;
else if (month >= 1 && month <= 12) daysInMonth = 31;
else daysInMonth = "mes inválido";
console.log(daysInMonth);

// 8. Saludo según el idioma.
const language: string = "es";
switch (language) {
  case "es": console.log("Hola"); break;
  case "en": console.log("Hello"); break;
  case "fr": console.log("Bonjour"); break;
  default: console.log("Idioma no disponible");
}

// 9. Estación usando switch.
switch (month) {
  case 12:
  case 1:
  case 2: console.log("Invierno"); break;
  case 3:
  case 4:
  case 5: console.log("Primavera"); break;
  case 6:
  case 7:
  case 8: console.log("Verano"); break;
  case 9:
  case 10:
  case 11: console.log("Otoño"); break;
  default: console.log("Mes inválido");
}

// 10. Días del mes usando switch.
switch (month) {
  case 2: console.log("28 días"); break;
  case 4:
  case 6:
  case 9:
  case 11: console.log("30 días"); break;
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12: console.log("31 días"); break;
  default: console.log("Mes inválido");
}

export {};
