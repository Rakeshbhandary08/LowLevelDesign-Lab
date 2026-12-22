class MenuItem{
    constructor(id,name,price){
        this.id=id
        this.name=name,
        this.price=price
    }
}

//Restaurant Logic
class Restaurant{
    constructor(id,name,location){
       this.id=id,
       this.name=name,
       this.location=location
       this.menu=[]
    }

    addMenuItem(item){
      this.menu.push(item)
    }
}

let restaurant1=new Restaurant("r1","Bhandary Bhatore","Gurugram sector-28")

let dish1=new MenuItem("d1","Chhola Bhature",120)
let dish2=new MenuItem("d2","Samosa",20)
let dish3=new MenuItem('d3',"Gulab Jamun",10)

restaurant1.addMenuItem(dish1)
restaurant1.addMenuItem(dish2)
restaurant1.addMenuItem(dish3)

//console.log(restaurant1)

//Cart logic
class Cart{
    constructor(){
        this.items=[]
    }

    addToCart(item){
        this.items.push(item)
    }

    totalCost(){
        //Calculate the prices of every item
        let total=0;
        for(let item of this.items){
            total=total + item.price
        }
        return total;
    }

}


// cart1.addToCart(restaurant1.menu[1])
// cart1.addToCart(restaurant1.menu[0])

//User logic - user has a cart
class User{
    constructor(id,name,address){
       this.id=id,
       this.name=name,
       this.address=address
       this.cart=new Cart()
    }
}

let user1=new User("u1","Rakesh Kumar","Gurugram sector-40")

//user add some items to the cart
user1.cart.addToCart(restaurant1.menu[1])
// user1.cart.addToCart(restaurant1.menu[0])
user1.cart.addToCart(restaurant1.menu[2])

// console.log(user1.cart)
// console.log(user1.cart.totalCost())

//Order Logic
class Order{
    constructor(id,user,type){
        this.id=id,
        this.user=user,
        this.type=type,
        this.items=[...user.cart.items],
        this.total=user.cart.totalCost()
    }
}

//Payment Logic - STRATEGY PATTERN
class UpiPayment{
  pay(amount){
     console.log(`Paid ₹${amount} via UPI`)
  }
}

class CardPayment{
    pay(amount){
      console.log(`Paid ₹${amount} via Card`)
    }
}

//Next: function that will do the payment
function makePayment(order,payment){
       payment.pay(order.total)
}

//Next: notification and checkout
class NotificationService{
   notify(order){
     console.log(`Hi ${order.user.name}, Your ${order.type} order is placed`)
   }
}

// Main App Logic - TAMOTA - FACADE PATTERN
class Tomato{
    checkout(user,type,paymentMethod){
       if(user.cart.items.length === 0){
        console.log('Cart is empty')
        return;
       }

       //create order
        let order1=new Order("o1",user,type)

       //take the payment
       makePayment(order1,paymentMethod)

       //notify
       new NotificationService().notify(order1)

       user.cart.items=[];
       return;
    }
}

const app = new Tomato();
app.checkout(user1, "Delivery", new UpiPayment());
app.checkout(user1, "Pickup", new CardPayment()); 

//Delivery Order logic
class DeliveryOrder extends Order{
    constructor(id,user){
      super(id,user,'Delivery')
      this.address=user.address
    }
}

class PickupOrder extends Order{
    constructor(id,user,restaurant){
        super(id,user,'Pickup')
        this.restaurant=restaurant
    }
}

console.log(new DeliveryOrder("o1", user1));
console.log(new PickupOrder("o2", user1, restaurant1));