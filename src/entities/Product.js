// src/entities/Product.js

// Entity: Represent pure business data and rules.
// Hindi: Yeh Entity hai. Isme sirf business rules hote hain. Yeh kisi bhi database ya framework se connected nahi hota.
// Outer layers pe bilkul depend nahi karta. (No dependency on controllers, DB, etc.)

class Product {
  constructor(id, name, price, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }

  // Business rule
  canAfford(userBalance) {
    return userBalance >= this.price;
  }

  // Business rule
  isAvailable() {
    return this.stock > 0;
  }

  reduceStock() {
    if (this.stock > 0) {
      this.stock--;
    }
  }
}

module.exports = Product;
