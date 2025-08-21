<p align="center">
  <img src="https://avatars.githubusercontent.com/u/138057124?s=200&v=4" width="150" />
</p>
<h1 align="center">Polymorphism</h1>

<p align="center">
  
</p>

<h4 align="center">
  <a href=""></a>
</h4>

<p align="center">Polymorphism Examples in Object Oriented Programming (OOP) Differing From Static, Compile-Time Polymorphism (Operator Overloading) as it Can Run Dynamically. Showcasing Generic, Subtype & Parametric Polymorphism</p>


## Why it matters
Polymorphism reduces duplication and makes APIs flexible. For example, a "start" action can mean igniting an engine for a car, playing a disc for a DVD player, or booting a computer — same action, different implementations.

## Types demonstrated

### Subtype Polymorphism (method overriding)
A subclass provides its own implementation of a method defined in its superclass.

```ts
class Device {
    start(): void {
        console.log("Starting device");
    }
}

class Car extends Device {
    start(): void {
        console.log("Igniting engine");
    }
}

class DVDPlayer extends Device {
    start(): void {
        console.log("Beginning playback");
    }
}

const devices: Device[] = [new Car(), new DVDPlayer()];
devices.forEach(d => d.start());
// Output:
// Igniting engine
// Beginning playback
```

### Parametric Polymorphism (generics)
A function or class works with multiple types specified at use time.

```ts
function identity<T>(value: T): T {
    return value;
}

const s = identity<string>("hello");
const n = identity<number>(42);
```
