// vehicle.ts
// TypeScript checkpoint — Interface, Class, and Instance

// ── Step 1: Define the Interface ──────────────────────────
// An interface is a contract — it defines what properties and
// methods any class that implements it MUST have.
// It contains no logic, only the shape (types and signatures).

interface Vehicle {
  make: string;           // the brand of the vehicle e.g. "Toyota"
  model: string;          // the model name e.g. "Corolla"
  year: number;           // the manufacturing year e.g. 2022
  start(): void;          // method that returns nothing (void)
}

// ── Step 2: Implement the Class ───────────────────────────
// The Car class uses `implements Vehicle` to promise it will
// fulfill every property and method defined in the interface.
// If any required member is missing, TypeScript throws an error.

class Car implements Vehicle {

  // Property declarations with TypeScript types
  make: string;
  model: string;
  year: number;

  // Constructor — runs when we create a new Car instance.
  // Parameters are typed to match the interface requirements.
  constructor(make: string, model: string, year: number) {
    this.make = make;     // assign passed values to class properties
    this.model = model;
    this.year = year;
  }

  // Implementing the start method from the Vehicle interface.
  // The class logs its own message — "Car engine started".
  // The interface required start(): void — this satisfies that contract.
  start(): void {
    console.log("Car engine started");
  }
}

// ── Step 3: Create an Instance ────────────────────────────
// `new Car(...)` calls the constructor with our chosen values.
// TypeScript checks that we pass the correct types:
//   - "Toyota" is a string ✅
//   - "Camry"  is a string ✅
//   - 2024     is a number ✅

const myCar = new Car("Toyota", "Camry", 2024);

// ── Step 4: Log the instance details ─────────────────────
// Show the values stored in the instance properties
console.log("=== Vehicle Details ===");
console.log(`Make  : ${myCar.make}`);
console.log(`Model : ${myCar.model}`);
console.log(`Year  : ${myCar.year}`);
console.log("=======================");

// ── Step 5: Call the start method ────────────────────────
// Calls start() on our Car instance.
// Expected output: "Car engine started"
myCar.start();