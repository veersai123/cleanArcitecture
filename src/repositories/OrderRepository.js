// src/repositories/OrderRepository.js

// Interface Adapters / Gateways Layer
// Hindi: Yeh ek Interface ki tarah kaam karta hai. Javascript me Interfaces nahi hote, isliye hum ek base class banate hain.
// Iska kaam sirf itna define karna hai ki Data save/get kaise hoga, par EXACTLY kahan (MongoDB, SQL) yeh decide nahi karta.

class OrderRepository {
  save(order) {
    throw new Error('save() method must be implemented');
  }
}

module.exports = OrderRepository;
