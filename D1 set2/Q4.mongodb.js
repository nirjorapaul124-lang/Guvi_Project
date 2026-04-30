// 1 & 2. Design collections and insert sample documents maintaining relationships
db.doctors.insertOne({ _id: 1, name: "Dr. Smith", specialty: "Cardiology" });
db.patients.insertOne({ _id: 101, name: "John Doe", age: 45 });
db.appointments.insertOne({ patientId: 101, doctorId: 1, date: "2026-05-15", status: "Scheduled" });

// 3. Retrieve all appointments for a specific patient
db.appointments.find({ patientId: 101 });

// 4. Add a new appointment record for a patient
db.appointments.insertOne({ patientId: 101, doctorId: 1, date: "2026-06-01", status: "Follow-up" });

// 5. Justification: Referencing is better here to avoid the 16MB document size limit 
// as a patient's appointment history grows, and to allow independent doctor queries.
