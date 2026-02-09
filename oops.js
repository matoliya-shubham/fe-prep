// 1. Objects in JavaScript
const car = {
  brand: "Toyota",
  drive() {
    console.log("Driving...");
  },
};
car.drive(); // Driving...

// 2. Constructor Functions
function Car2(brand) {
  this.brand = brand;
  this.drive = function () {
    console.log(`${this.brand} is driving`);
  };
}

const bmw = new Car2("BMW");
bmw.drive(); // BMW is driving

// 3. Prototypes
function Car3(brand) {
  this.brand = brand;
}
Car3.prototype.drive = function () {
  console.log(`${this.brand} is driving`);
};

const ford = new Car3("Ford");
ford.drive();

// 4. ES6 classes
class Car4 {
  constructor(brand) {
    this.brand = brand;
  }
  drive() {
    console.log(`${this.brand} is driving`);
  }
}

const audi = new Car4("Audi");
audi.drive(); // Audi is driving

// 5. Inheritance
class Vehicle {
  constructor(type) {
    this.type = type;
  }
  start() {
    console.log(`${this.type} started`);
  }
}

class Car5 extends Vehicle {
  constructor(brand) {
    super("Car");
    this.brand = brand;
  }
  drive() {
    console.log(`${this.brand} is driving`);
  }
}

const tesla = new Car5("Tesla");
tesla.start();
tesla.drive();

// 6. Encapsulation
class BankAccount {
  #balance = 0; // private
  deposit(amount) {
    this.#balance += amount;
  }
  withdraw(amount) {
    this.#balance -= amount;
  }
  getBalance() {
    return this.#balance;
  }
}
const account = new BankAccount();
account.deposit(500);
account.withdraw(200);
console.log("account balance is ", account.getBalance());

// 7. Polymorphism
// Different classes can define the same method but behave differently.
class Animal {
  speak() {
    console.log("Some sound");
  }
}
class Dog extends Animal {
  speak() {
    console.log("Bark");
  }
}

const dog = new Dog();
dog.speak(); // Bark

// ********************************************************************

// What is a prototype in JavaScript?
// A prototype is an object from which other objects inherit properties/methods.
// Every function has a .prototype property used when creating objects with new.
function Person(name) {
  this.name = name;
}
Person.prototype.sayHi = function () {
  console.log(`Hi, I'm ${this.name}`);
};
const p1 = new Person("Shubham");
p1.sayHi(); // Hi, I'm Shubham

// 8. What is method chaining and how do you implement it?
class Calculator {
  constructor() {
    this.value = 0;
  }
  add(n) {
    this.value += n;
    return this;
  }
  multiply(n) {
    this.value *= n;
    return this;
  }
}
const result = new Calculator().add(5).multiply(2).value; // 10
console.log("chaining result: ", result);

// 9. What is super in JavaScript classes?
// super calls the parent’s constructor or methods.
class Parent {
  greet() {
    console.log("Hello from parent");
  }
}
class Child extends Parent {
  greet() {
    super.greet();
    console.log("Hello from child");
  }
}
new Child().greet();

// 10. Difference between Object.create() and class for inheritance?
// •	Object.create(proto) → Creates a new object with proto as its prototype (no constructor).
// •	class → Provides a constructor, methods, and syntactic sugar for prototype-based inheritance.

// How does instanceof work?
// instanceof checks if an object’s prototype chain contains the constructor’s prototype.
class A {}
const obj = new A();
console.log(obj instanceof A); // true
