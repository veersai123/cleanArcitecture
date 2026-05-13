// src/database/MemoryOrderRepository.js

// Frameworks & Drivers Layer (Outer most layer)
// Hindi: Yeh sabse bahar ka layer hai. Isme actual database ka code hota hai.
// Demo ke liye, hum ek simple array ka use kar rahe hain database ki jagah.

const OrderRepository = require('../repositories/OrderRepository');

class MemoryOrderRepository extends OrderRepository {
  constructor() {
    super();
    this.orders = []; // Acting as our Fake Database
  }

  // Implementation of the interface method
  save(order) {
    const newOrder = { ...order, id: Date.now() };
    this.orders.push(newOrder);
    console.log('[DATABASE] Order saved to database:', newOrder);
    return newOrder;
  }
}

module.exports = MemoryOrderRepository;
