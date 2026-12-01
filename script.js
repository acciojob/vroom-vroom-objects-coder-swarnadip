
function Car(make, model) {
    this.make = make;
    this.model = model;
}

// Add method to Car prototype
Car.prototype.getMakeModel = function() {
    return this.make + " " + this.model;
};

function SportsCar(make, model, topSpeed) {
    // Call Car constructor to initialize make and model
    Car.call(this, make, model);

    this.topSpeed = topSpeed;
}

// Inherit Car's prototype
SportsCar.prototype = Object.create(Car.prototype);

// Restore constructor reference
SportsCar.prototype.constructor = SportsCar;

// Add method to SportsCar prototype
SportsCar.prototype.getTopSpeed = function() {
    return this.topSpeed;
};

// Do not change the code below
window.Car = Car;
window.SportsCar = SportsCar;
