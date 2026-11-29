class MySQLDatabase { //low level code
  save(order) {
    console.log(`${order.name} placed,Saving order ${order.id} to MySQL`);
  }
}

class MongoDB{ //low level code
    save(order){
        console.log(`${order.name} placed,Saving order ${order.id} to MongoDB`)
    }
}

class NewDB{
    save(order){
         console.log(`${order.name} placed,Saving order ${order.id} to newDB`)
    }
}

class OrderService {  //high level code
  constructor(database) {
    this.database = database   // hard-wired
  }

  placeOrder(order) {
    this.database.save(order);
  }

}

let order={"id":10,"name":'Laptop'}

function saveToDB(databases,order){
    for(let database of databases){
       database.placeOrder(order)
    }
}

saveToDB([new OrderService(new MongoDB()),new OrderService(new MySQLDatabase()),new OrderService(new NewDB())],order)


