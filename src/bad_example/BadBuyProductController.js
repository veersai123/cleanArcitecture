// src/bad_example/BadBuyProductController.js

// BAD ARCHITECTURE EXAMPLE (Spaghetti Code)
// Hindi: Yeh ek 'Bad Example' hai. Isme sab kuch ek hi file me hai.
// HTTP Request, Business Logic, Database connection - sab mix hai.
// Agar hume database change karna ho (jaise array se MongoDB), to pura function badalna padega.
// Agar kal ko hume same logic CLI app me chahiye, to hum is function ko reuse nahi kar sakte, kyunki yeh Express pe depend karta hai.

// Direct Dependency on "Database" (Violation of Dependency Rule)
const FakeDatabase = []; // Direct DB dependency

class BadBuyProductController {
  
  buyProduct = (req, res) => {
    try {
      // 1. Data Extraction (Express Responsibility)
      const { user, product } = req.body;

      // 2. Business Logic (Entity Responsibility - MIXED HERE)
      if (product.stock <= 0) {
        return res.status(400).json({ success: false, message: 'Product is out of stock!' });
      }

      if (user.balance < product.price) {
        return res.status(400).json({ success: false, message: 'Insufficient balance to buy this product.' });
      }

      // 3. State update (Entity Responsibility - MIXED HERE)
      user.balance -= product.price;
      product.stock -= 1;

      // 4. Database Save (Repository Responsibility - MIXED HERE)
      const newOrder = {
        id: Date.now(),
        userId: user.id,
        productId: product.id,
        price: product.price,
        status: 'SUCCESS'
      };
      
      FakeDatabase.push(newOrder); // Direct insert into array/DB
      console.log('[BAD DATABASE] Order saved directly:', newOrder);

      // 5. Response (Express Responsibility)
      res.status(200).json({
        success: true,
        message: 'Product bought successfully! (Bad Architecture)',
        order: newOrder
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server error'
      });
    }
  }
}

module.exports = new BadBuyProductController();
