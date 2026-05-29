// --- TASK 1: Creación del objeto ---
const car = {
    id: 123,
    name: "Ferrari",
    price: 1000
};

// --- TASK 5: Validación y pruebas finales ---
// Función para validar que el objeto tenga la información completa
function validarProducto(producto) {
    if (!producto.id || !producto.name || !producto.price) {
        console.error("Error: ¡Faltan datos en el objeto!");
        return false;
    }
    console.log("Validación: El objeto es correcto.");
    return true;
}

// Ejecuto la prueba de validación
validarProducto(car);

// Recorro el objeto usando for...in para listar sus propiedades y valores
for (const propiedad in car) {
    console.log(`${propiedad}: ${car[propiedad]}`)
}

// --- TASK 2: Uso de Set para datos únicos ---
// Creo un set con números (elimina duplicados automáticamente)
const numbers = new Set([1, 1, 3, 4, 4, 5]);
console.log(numbers);

// Agrego un nuevo elemento al set
numbers.add(9);
console.log(numbers);

// Verifico si existe el número 9
const exist = numbers.has(9);
console.log(exist)

// Elimino el número 3 del set
numbers.delete(3)

// Recorro el set usando for...of para mostrar cada valor
for (const numero of numbers) {
    console.log(numero)
}

// --- TASK 3 y 4: Creación y recorrido de Map ---
// Creo el mapa con las categorías y sus productos asociados
const product = new Map([
    ["Electronica", "Laptop Gamer"],
    ["Muebles", "Silla Ergonomica"],
    ["Audio", "Audifonos Gamers"]
])

// Recorro el mapa usando forEach para mostrar la descripción completa
product.forEach (function(value, key) {
    console.log(`la categoria del producto es ${key} y el producto es ${value}`)
})

// --- Resumen Final ---
console.log("--- Resumen Final ---");
console.log("Objeto:", car);
console.log("Set:", numbers);
console.log("Map:", product);
