// 3. Wrapped with Timestamp only
// console.log("\n--- 2. With Timestamp ---");
// let notif2 = new SimpleNotification(
//   "rakesh9298@gmail.com",
//   "Interview",
//   "You are shortlisted!"
// );
// notif2 = new TimestampDecorator(notif2);
// service.sendNotification(notif2);

// // 4. Wrapped with BOTH Timestamp AND Signature
// console.log("\n--- 3. With Timestamp + Signature ---");
// let notif3 = new SimpleNotification(
//   "rakesh9298@gmail.com",
//   "Offer Letter",
//   "Welcome to the team!"
// );
// notif3 = new TimestampDecorator(notif3);
// notif3 = new SignatureDecorator(notif3, "-- Sent by HR");
// service.sendNotification(notif3);

// // 5. Check stored history
// console.log("\n--- Stored Notifications ---");
// console.log("Total saved:", repo.getAll().length);