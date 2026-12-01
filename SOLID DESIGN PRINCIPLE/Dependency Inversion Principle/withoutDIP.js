class MySQLDatabase {
  save(order) {
    console.log(`Saving order ${order.id} to MySQL`);
  }
}

//class mongodb

class OrderService {
  constructor() {
    this.database = new MySQLDatabase();   // hard-wired
  }

  placeOrder(order) {
    this.database.save(order);
  }
}