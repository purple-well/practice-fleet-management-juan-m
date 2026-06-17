/* 

=================
FLEET MANAGEMENT 
=================

*/

class vehicle {
    constructor(type, make, model,year, mileage = 0) {

        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;

    } drive(distance) {
        this.mileage += distance;  
        }
        
        getDetails() {
            return `type:${this.type}, make:${this.make}, model:${this.model}, year:${this.year}, mileage:${this.mileage}`;

    }
}

let car = new vehicle("Car", "Toyota", "Supra", 1994, 80000)
let motorcycle = new vehicle("Motorcycle", "Ducati", "Panigale", 2005, 3470)
let truck = new vehicle("Truck", "Ram", "1500", 2026, 1)

car.drive(200);
motorcycle.drive(750)
truck.drive(999)

console.log(car.getDetails());
console.log(motorcycle.getDetails());
console.log(truck.getDetails());


