// 1. Create a shipments collection and insert documents with tracking history
db.shipments.insertOne({ shipmentId: "SH001", status: "In Transit", currentLocation: "Hub A", trackingHistory: ["Picked up", "Arrived at Hub A"] });

// 2. Retrieve shipments with status "Out for Delivery"
db.shipments.find({ status: "Out for Delivery" });

// 3. Update the current location of a shipment
db.shipments.updateOne({ shipmentId: "SH001" }, { $set: { currentLocation: "Hub B" } });

// 4. Create indexes on status and location
db.shipments.createIndex({ status: 1 });
db.shipments.createIndex({ currentLocation: 1 });

// 5. Use explain() to analyze and optimize query performance
db.shipments.find({ status: "Out for Delivery" }).explain("executionStats");
