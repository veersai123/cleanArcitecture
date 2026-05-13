// src/usecases/BuyProductUseCase.js

// Use Case: Application Business Rules
// Hindi: Yeh 'Use Case' layer hai. Yeh app ka specific kaam karta hai (jaise Product kharidna).
// Yeh layer sirf Entities aur Repository Interfaces par depend karta hai. Isko express ya database ki koi knowledge nahi hoti.
// Isko aap Restaurant ke 'Chef' ki tarah samajh sakte hain.

const User = require('../entities/User');
const Product = require('../entities/Product');

class BuyProductUseCase {
  // Dependency Injection: Hum repository ko bahar se inject karte hain (Dependency Rule).
  // Inner layers (Use Case) should NOT depend on outer layers (Database).
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }

  // Execute the use case
  execute(userData, productData) {
    const user = new User(userData.id, userData.name, userData.balance);
    const product = new Product(productData.id, productData.name, productData.price, productData.stock);

    // Business Logic Check
    if (!product.isAvailable()) {
      throw new Error('Product is out of stock!');
    }

    if (!product.canAfford(user.balance)) {
      throw new Error('Insufficient balance to buy this product.');
    }

    // Update state
    user.deductBalance(product.price);
    product.reduceStock();

    // Save to Database via Repository interface
    // Note: We don't care IF it's MongoDB, SQL, or Memory array here.
    const order = {
      userId: user.id,
      productId: product.id,
      price: product.price,
      status: 'SUCCESS'
    };

    return this.orderRepository.save(order);
  }
}

module.exports = BuyProductUseCase;
