// 1. Array tipado con cinco animales.
const animals: string[] = ["perro", "gato", "caballo", "ratón", "tigre"];

// 2. Añade al principio y al final.
animals.unshift("conejo");
animals.push("león");
console.log(animals);

// 3. Elimina el elemento en tercera posición (índice 2).
animals.splice(2, 1);
console.log(animals);

// 4. Set con cinco libros.
const books: Set<string> = new Set([
  "Hábitos atómicos",
  "Cien años de soledad",
  "El principito",
  "La Odisea",
  "La guerra de los mundos",
]);

// 5. Añade dos libros; el Set conserva solo una copia de cada valor.
books.add("1984");
books.add("Hábitos atómicos");
console.log(books);

// 6. Elimina un libro concreto.
books.delete("El principito");
console.log(books);

// 7. Map que relaciona los números de mes con sus nombres.
const monthNames: Map<number, string | string[]> = new Map([
  [1, "enero"], [2, "febrero"], [3, "marzo"], [4, "abril"],
  [5, "mayo"], [6, "junio"], [7, "julio"], [8, "agosto"],
  [9, "septiembre"], [10, "octubre"], [11, "noviembre"], [12, "diciembre"],
]);

// 8. Comprueba si existe mayo y muestra el valor.
if (monthNames.has(5)) console.log(monthNames.get(5));

// 9. Añade una entrada cuyo valor sea una lista de meses.
monthNames.set(13, ["junio", "julio", "agosto"]);
console.log(monthNames);

// 10. Convierte un array en Set y lo guarda en un Map tipado.
const names: string[] = ["Ana", "Luis", "Ana"];
const uniqueNames: Set<string> = new Set(names);
const namesByGroup: Map<number, Set<string>> = new Map([[1, uniqueNames]]);
console.log(namesByGroup);

export {};
