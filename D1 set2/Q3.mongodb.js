// 1. Create an enrollments collection and insert documents with an array field
db.enrollments.insertOne({ studentId: "S101", courseId: "C1", courseName: "MongoDB", progress: 10, enrolledModules: ["Module 1", "Module 2"] });

// 2. Retrieve enrollments for a specific student
db.enrollments.find({ studentId: "S101" });

// 3. Add a new module to the enrolledModules array using $push
db.enrollments.updateOne({ studentId: "S101" }, { $push: { enrolledModules: "Module 3" } });

// 4. Update course progress for a student
db.enrollments.updateOne({ studentId: "S101" }, { $set: { progress: 50 } });

// 5. Delete enrollments where progress is 0%
db.enrollments.deleteMany({ progress: 0 });
