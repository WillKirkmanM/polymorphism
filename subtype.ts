// Base class (Superclass)
abstract class Shape {
    // An abstract method that must be implemented by any subclass.
    // It defines a "contract" for all shapes.
    abstract draw(): void;

    // A concrete method shared by all subclasses.
    getInfo(): string {
        return "This is a geometric shape.";
    }
}

// Derived class (Subclass)
class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super(); // Call the constructor of the parent class
        this.radius = radius;
    }

    // Overriding the abstract draw() method with a specific implementation for Circle.
    draw(): void {
        console.log(`Drawing a circle with radius ${this.radius}. 🎨`);
    }
}

// Another derived class
class Square extends Shape {
    private sideLength: number;

    constructor(sideLength: number) {
        super();
        this.sideLength = sideLength;
    }

    // Overriding the draw() method for Square.
    draw(): void {
        console.log(`Drawing a square with side length ${this.sideLength}. 🖼️`);
    }
}

// A third derived class
class Triangle extends Shape {
    private base: number;
    private height: number;

    constructor(base: number, height: number) {
        super();
        this.base = base;
        this.height = height;
    }

    // Overriding the draw() method for Triangle.
    draw(): void {
        console.log(`Drawing a triangle with base ${this.base} and height ${this.height}. 🔺`);
    }
}


// --- DEMONSTRATION ---

// Create an array of Shape objects. Notice we can mix Circle, Square, and Triangle
// objects because they all satisfy the 'Shape' contract.
const shapes: Shape[] = [
    new Circle(10),
    new Square(5),
    new Triangle(4, 8),
    new Circle(3)
];

// This is where polymorphism shines.
// We iterate through the array and call the draw() method on each object.
// TypeScript knows which specific draw() method to call at runtime (Circle's, Square's, or Triangle's).
// The same method call `shape.draw()` behaves differently depending on the actual object type.
console.log("--- Demonstrating Polymorphism ---");
shapes.forEach(shape => {
    shape.draw(); // The correct draw() is invoked for each shape.
    console.log(shape.getInfo()); // This method is inherited from the base class.
    console.log("--------------------");
});

/*
Expected Output:
--- Demonstrating Polymorphism ---
Drawing a circle with radius 10. 🎨
This is a geometric shape.
--------------------
Drawing a square with side length 5. 🖼️
This is a geometric shape.
--------------------
Drawing a triangle with base 4 and height 8. 🔺
This is a geometric shape.
--------------------
Drawing a circle with radius 3. 🎨
This is a geometric shape.
--------------------
*/