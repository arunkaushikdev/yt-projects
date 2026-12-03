interface Vehicle {
  wheels: number;
  start(): string;
}

class Bike implements Vehicle {
  wheels = 2;

  start(): string {
    return "Bike started";
  }
}

const bike: Vehicle = new Bike();
console.log(bike.start(), bike.wheels);
