// src/controllers/OrderController.js

// Interface Adapters Layer
// Hindi: Yeh Controller hai. Iska kaam sirf itna hai ki incoming Web Request (HTTP) ko pakde, 
// data extract kare, aur Use Case ko bhej de. 
// Isko Express.js ke baare me pata hai (req, res), par business logic nahi pata.

const BuyProductUseCase = require('../usecases/BuyProductUseCase');

class OrderController {
  constructor(orderRepository) {
    // Injecting the repository here to pass it to the UseCase
    this.orderRepository = orderRepository;
  }

  // Action method for buying a product
  buyProduct = (req, res) => {
    try {
      const { user, product } = req.body;

      // Initialize UseCase
      const useCase = new BuyProductUseCase(this.orderRepository);

      // Execute UseCase (Business Logic happens here)
      const order = useCase.execute(user, product);

      // Send Response
      res.status(200).json({
        success: true,
        message: 'Product bought successfully! (Good Architecture)',
        order: order
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = OrderController;
