class BankAccount {
    #balance = 1000; // Private variable

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(amount +"Amount deposited successfully");
        }
    }

    debit(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            console.log(amount + " Amount debited successfully");
        }
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(500);
account.debit(200);

console.log(account.getBalance()); // 1300

// console.log(account.#balance); 
// Error: Private field cannot be accessed directly