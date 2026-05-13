# Clean Architecture Demo 🏗️

Welcome to the beginner-friendly guide to Clean Architecture!
Yeh project aapko sikhayega ki ek badi application ko effectively kaise structure kiya jata hai.

## 🚀 How to Run

1. Open terminal in this folder.
2. Run `npm install`
3. Run `node src/app.js`
4. Open your browser and go to `http://localhost:3000`

---

## 🍔 The Restaurant Analogy

Clean Architecture samajhne ke liye, ek Restaurant ka example lete hain:

1. **Entities (Recipe / Secret Formula)** 📜
   - Yeh application ka core hai. Restaurant me, recipe change nahi hoti chahe waiter badle ya tables.
   - **Rule:** Isko kisi aur layer ke baare me kuch nahi pata hona chahiye. Pure Logic.

2. **Use Cases (Chef / Cook)** 👨‍🍳
   - Chef recipe padhta hai aur ingredients milata hai. Isko pata hai khana *kaise* banega, par isko matlab nahi hai ki order phone se aaya tha ya direct customer se.
   - **Rule:** Sirf Entities pe depend karta hai.

3. **Controllers / Interface Adapters (Waiter)** 💁‍♂️
   - Waiter customer se order (HTTP Request) leta hai, Chef ko bolta hai, aur khana aane pe wapas de deta hai (HTTP Response). Waiter ko khana banana nahi aata.
   - **Rule:** Express.js `req` aur `res` sirf yahin tak aane chahiye.

4. **Frameworks & Database (Building & Pantry)** 🏢
   - Restaurant ki deewar, kursi, gas stove, aur fridge (Database). Agar kal ko Gas badal ke Induction lagana ho, to Recipe ya Chef pe farq nahi padega.
   - **Rule:** Yeh sabse bahar hote hain. Dependency hamesha andar ki taraf honi chahiye.

---

## 🎯 The Dependency Rule (Arrows point inwards)

```text
Database/Web (Outer)  ➔  Controllers  ➔  Use Cases  ➔  Entities (Inner)
```
- **Matlab:** Ander wale layers ko bahar walon ke baare me kuch nahi pata hona chahiye.
- Entity cannot import Database.
- Use Case cannot import Controller.
- Controller cannot import Database directly.

---

## ❌ Bad Architecture Example (Spaghetti Code)

Check out `src/bad_example/BadBuyProductController.js`.
Yahan humne ek hi function me sab kuch mix kar diya:
1. `req.body` read karna (Web layer)
2. Stock and balance check karna (Business logic)
3. Balance reduce karna (Entity rules)
4. Array me save karna (Database rules)

**Kyun bura hai?**
Agar kal ko MongoDB lagana ho, ya Express hatana ho, to yeh pura code todna padega. Isko hum test bhi easily nahi kar sakte.

## ✅ Good Architecture Example (Clean Code)

Humne code ko in folders me divide kiya hai:
- `src/entities/` -> Pure rules
- `src/usecases/` -> Steps to buy
- `src/repositories/` -> Database Interface
- `src/controllers/` -> Handles Web Request
- `src/database/` -> Actual data saving

**Fayda:** Agar MongoDB lagana ho, to hume sirf ek naya `MongoRepository.js` banana padega. Controller, UseCase aur Entity ko hath lagane ki zaroorat nahi padegi!

Happy Coding! 💻✨
