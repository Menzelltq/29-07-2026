class parkingSpot {
    id: string;
    slotNumber: number;
    hourlyRate: number;
    isOccupied: boolean;

    constructor(id:string, slotNumber:number, hourlyRate: number, isOccupied: boolean){
        this.id = id;
        this.slotNumber = slotNumber;
        this.hourlyRate = hourlyRate;
        this.isOccupied = isOccupied;
    }

    getSpotLabel(): string{
        return `${this.id}-${this.slotNumber}`
    }
    park(): void{
        this.isOccupied = true;
    }
    leave(): void {
        this.isOccupied = false;
    }
    calculateFee(hour: number): number{
        if(this.isOccupied){
            return (hour*this.hourlyRate) + 10000
        } else {
            return this.hourlyRate*hour
        }

    }


}
const park1 = new parkingSpot("P01",101,5000,false);
const park2 = new parkingSpot("P02",102,5000,true);
const park3 = new parkingSpot("P03",201,10000,false);
const park4 = new parkingSpot("P04",202,10000,true);


const spots: parkingSpot[] = [park1, park2, park3, park4]
park1.park
park2.leave

for(const spot of spots){
    console.log(``)
}