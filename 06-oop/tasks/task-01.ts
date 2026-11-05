class Car {
    public carId: string;
    public brand: string;
    private rentalRatePerday: number;
    private isRented: boolean;

    constructor(carId: string, brand: string, rentalRatePerday: number) {
        this.carId = carId;
        this.brand = brand;
        this.rentalRatePerday = rentalRatePerday;
        this.isRented = false;
    }

    getRentalRate(): number {
        return this.rentalRatePerday;
    }

    rentCar(): void {
        if (!this.isRented) {
            this.isRented = true;
            console.log(`Mobil ${this.brand} berhasil disewa.`);
        } else {
            console.log(`Mobil ${this.brand} sedang disewa.`);
        }
    }

    returnCar(): void {
        if (this.isRented) {
            this.isRented = false;
            console.log(`Mobil ${this.brand} berhasil dikembalikan.`);
        } else {
            console.log(`Mobil ${this.brand} sedang ada di garasi.`);
        }
    }

    calculateTotalFee(days: number): number {
        return this.rentalRatePerday * days;
    }
}

class ElectricCar extends Car {
    public batteryCapacity: number;

    constructor(carId: string, brand: string, rentalRatePerday: number, batteryCapacity: number) {
        super(carId, brand, rentalRatePerday);
        this.batteryCapacity = batteryCapacity;
    }

    calculateTotalFee(days: number): number {
        const normalFee = this.getRentalRate() * days;
        const discount = normalFee * 0.1;
        return normalFee - discount;
    }
}

// Uji Coba Objek
const car1 = new Car("C001", "Toyota", 500000);
const eCar1 = new ElectricCar("EC001", "Tesla", 1000000, 75);

car1.rentCar();
console.log(`Total biaya mobil biasa (3 hari): Rp${car1.calculateTotalFee(3)}`);
car1.returnCar();

eCar1.rentCar();
console.log(`Total biaya mobil listrik + diskon 10% (3 hari): Rp${eCar1.calculateTotalFee(3)}`);