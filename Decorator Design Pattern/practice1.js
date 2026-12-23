//Base class
class SimpleCoffee {
  cost() { return 10; }
}


//Decorator class
class MilkDecorator {
  constructor(coffee) { this.coffee = coffee; }
  cost() { return this.coffee.cost() + 2; }
}

//decorator class
class SugarDecorator {
  constructor(coffee) { this.coffee = coffee; }
  cost() { return this.coffee.cost() + 1; }
}

let order = new SimpleCoffee(); //SimpleCoffee {}
console.log("ORDER",order)

order = new SugarDecorator(order);  //SugarDecorator {coffee : SimpleCoffee()} <- 10 + 1

order = new SugarDecorator(order); //SugarDecorator {coffee : SugarDecorator {coffee : SimpleCoffee()} } 11 + 1

order = new MilkDecorator(order);   //MilkDecorator {coffee : SugarDecorator {coffee : SimpleCoffee()} } 12 + 2


console.log(order.cost()); //14