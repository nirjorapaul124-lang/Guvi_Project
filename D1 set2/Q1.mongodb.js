// 1. Create an employees collection and insert one employee document
db.employees.insertOne({ name: "Alice", age: 30, department: "IT", salary: 70000, city: "New York" });

// 2. Insert at least 5 employee records using insertMany()
db.employees.insertMany([
  { name: "Bob", age: 25, department: "HR", salary: 50000, city: "Chicago" },
  { name: "Charlie", age: 35, department: "IT", salary: 85000, city: "Austin" },
  { name: "Diana", age: 28, department: "Finance", salary: 60000, city: "Miami" },
  { name: "Edward", age: 40, department: "Sales", salary: 55000, city: "Seattle" },
  { name: "Fiona", age: 32, department: "IT", salary: 72000, city: "Denver" }
]);

// 3. Retrieve all employee records using find()
db.employees.find().pretty();

// 4. Display only name and salary using projection
db.employees.find({}, { name: 1, salary: 1, _id: 0 });

// 5. Delete an employee document based on name
db.employees.deleteOne({ name: "Bob" });
