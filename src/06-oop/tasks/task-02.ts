/**
 * A digital wallet application stores information about a user's account.
 * 
 * A wallet has:
 * - Owner name
 * - Wallet ID
 * - Balance
 * 
 * For example, Jude Bellingham creates a wallet with:
 * | Property        | Value           |
 * | --------------- | --------------- |
 * | Wallet ID       | WAL001          |
 * | Owner           | Harry Maguire   |
 * | Initial Balance | Rp500,000       |
 * 
 * The application allows the user to:
 * - Deposit money
 * - Withdraw money
 * - Check the current balance
 * However, the balance must not be changed directly from outside the class.
 * 
 * Student Tasks:
 * Create: class DigitalWallet
 * Use:
 * - private balance: number;
 * 
 * The class should provide public methods:
 * - deposit(amount)
 * - withdraw(amount)
 * - getBalance()
 * - showWalletInfo()
 * 
 * Business Rules
 * deposit():
 * - Amount must be greater than 0.
 * 
 * withdraw():
 * - Amount must be greater than 0.
 * - Amount cannot exceed the current balance.
 */

class DigitalWallet {
  walletId: string;
  ownerName: string;
  private balance: number;

  constructor(walletId: string, ownerName: string, initialBalance: number) {
    this.walletId = walletId;
    this.ownerName = ownerName;
    this.balance = initialBalance;
  }

  deposit(amount: number) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Berhasil deposit: Rp${amount}`);
    } else {
      console.log("Jumlah deposit harus lebih dari 0!");
    }
  }

  withdraw(amount: number) {
    if (amount <= 0) {
      console.log("Jumlah penarikan harus lebih dari 0!");
    } else if (amount > this.balance) {
      console.log("Saldo tidak mencukupi!");
    } else {
      this.balance -= amount;
      console.log(`Berhasil tarik tunai: Rp${amount}`);
    }
  }

  getBalance(): number {
    return this.balance;
  }

  showWalletInfo() {
    console.log(`Wallet ID: ${this.walletId}`);
    console.log(`Owner: ${this.ownerName}`);
    console.log(`Balance: Rp${this.balance}`);
    console.log("------------------------");
  }
}

const wallet1 = new DigitalWallet("WAL001", "Harry Maguire", 500000);

wallet1.showWalletInfo();
wallet1.deposit(200000);
wallet1.withdraw(100000);
console.log(`Saldo Saat Ini: Rp${wallet1.getBalance()}`);