class Desk {
  id: string;
  floor: number;
  isOccupied: boolean;
  hourlyRate: number;

  constructor(id: string, floor: number, isOccupied: boolean, hourlyRate: number) {
    this.id = id;
    this.floor = floor;
    this.isOccupied = isOccupied;
    this.hourlyRate = hourlyRate;
  }

  getLabel(): string {
    return `${this.id}-F${this.floor}`;
  }

  occupy(): void {
    this.isOccupied = true;
  }

  release(): void {
    this.isOccupied = false;
  }

  getDailyEstimate(): number {
    return this.hourlyRate * 8;
  }
}

const desk1 = new Desk("D01", 1, false, 25000);
const desk2 = new Desk("D02", 1, true, 25000);
const desk3 = new Desk("D03", 2, false, 35000);
const desk4 = new Desk("D04", 3, true, 45000);

desk3.occupy();
desk2.release();

const desks: Desk[] = [desk1, desk2, desk3, desk4];

for (const desk of desks) {
  console.log(`${desk.getLabel()} | occupied ${desk.isOccupied} | daily ${desk.getDailyEstimate()}`);
}