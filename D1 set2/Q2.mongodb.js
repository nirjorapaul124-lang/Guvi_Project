// 1. Create a menu collection and insert multiple food items
db.menu.insertMany([
  { itemName: "Pasta", category: "veg", price: 12, rating: 4.5, availability: true },
  { itemName: "Burger", category: "non-veg", price: 15, rating: 4.0, availability: true },
  { itemName: "Salad", category: "veg", price: 8, rating: 4.8, availability: true },
  { itemName: "Sushi", category: "non-veg", price: 25, rating: 4.2, availability: false }
]);

// 2. Retrieve items belonging to a specific category (e.g., veg)
db.menu.find({ category: "veg" });

// 3. Find items within a price range using comparison operators
db.menu.find({ price: { $gte: 10, $lte: 20 } });

// 4. Sort items by rating in descending order
db.menu.find().sort({ rating: -1 });

// 5. Update availability status for multiple items using updateMany()
db.menu.updateMany({ category: "non-veg" }, { $set: { availability: false } });
