class Ticket {
  code: string;
  category: string;
  price: number;
  isUsed: boolean;

  constructor(code: string, category: string, price: number, isUsed: boolean) {
    this.code = code;
    this.category = category;
    this.price = price;
    this.isUsed = isUsed;
  }

  getStatus(): string {
    return this.isUsed ? "Used" : "Valid";
  }

  markUsed(): void {
    this.isUsed = true;
  }

  canEnter(): boolean {
    return !this.isUsed;
  }

  getRefund(): number {
    return this.isUsed ? 0 : this.price * 0.5;
  }
}

const ticketA1 = new Ticket("A1", "regular", 150000, false);
const ticketA2 = new Ticket("A2", "vip", 350000, false);
const ticketA3 = new Ticket("A3", "regular", 150000, true);
const ticketA4 = new Ticket("A4", "vip", 350000, false);

ticketA1.markUsed();

const tickets: Ticket[] = [ticketA1, ticketA2, ticketA3, ticketA4];

for (const ticket of tickets) {
  console.log(`${ticket.code} | ${ticket.getStatus()} | enter ${ticket.canEnter()} | refund ${ticket.getRefund()}`);
}