// src/entities/User.js

// Entity: Pure Business Rules
// Hindi: User ka data aur rules. Yeh sabse andar ka layer hai (Core Layer).

class User {
  constructor(id, name, balance) {
    this.id = id;
    this.name = name;
    this.balance = balance;
  }

  deductBalance(amount) {
    if (this.balance >= amount) {
      this.balance -= amount;
      return true;
    }
    return false;
  }
}

module.exports = User;
