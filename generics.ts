// --- Generic Function ---
// This function can take an argument of any type and return a value of that same type.
// The `<T>` is a type variable, a placeholder for the actual type provided by the caller.
function getIdentity<T>(item: T): T {
    return item;
}

// Using the generic function with different types
let aNumber = getIdentity<number>(123);
let aString = getIdentity<string>("Hello, Generics!");
let aBoolean = getIdentity(true); // Type can often be inferred

console.log("--- Generic Function Demo ---");
console.log(`Number: ${aNumber}`);
console.log(`String: ${aString}`);
console.log(`Boolean: ${aBoolean}`);
console.log("\n");


// --- Generic Class ---
// A DataStore class that can store and retrieve a value of any type.
// This prevents us from having to create separate classes like NumberDataStore, StringDataStore, etc.
class DataStore<T> {
    private data: T;

    constructor(initialData: T) {
        this.data = initialData;
    }

    getData(): T {
        return this.data;
    }

    setData(newData: T): void {
        this.data = newData;
        console.log(`Data has been updated to: ${this.data}`);
    }
}

// Using the generic class with a string
let stringStore = new DataStore<string>("Initial String");
console.log("--- Generic Class with String ---");
console.log(`Initial data: ${stringStore.getData()}`);
stringStore.setData("Updated String");
console.log("\n");

// Using the same generic class with an object
type User = { name: string; id: number };
let userStore = new DataStore<User>({ name: "Alice", id: 1 });
console.log("--- Generic Class with Object ---");
console.log(`Initial user:`, userStore.getData());
userStore.setData({ name: "Bob", id: 2 });
console.log("\n");


// --- Generic Interface and Function with Constraints ---
// You can also add constraints to your generic types.
// Here, we ensure that the type `T` must have a 'length' property of type 'number'.
interface Lengthwise {
    length: number;
}

function logLength<T extends Lengthwise>(arg: T): void {
    console.log(`The length is: ${arg.length}`);
}

console.log("--- Generic Function with Constraints ---");
logLength("Hello, world!"); // Works because strings have a .length property
logLength([1, 2, 3, 4]);    // Works because arrays have a .length property
// logLength(42);           // This would cause a compile-time error because numbers do not have a .length property.

/*
Expected Output:
--- Generic Function Demo ---
Number: 123
String: Hello, Generics!
Boolean: true

--- Generic Class with String ---
Initial data: Initial String
Data has been updated to: Updated String

--- Generic Class with Object ---
Initial user: { name: 'Alice', id: 1 }
Data has been updated to: [object Object]

--- Generic Function with Constraints ---
The length is: 13
The length is: 4
*/