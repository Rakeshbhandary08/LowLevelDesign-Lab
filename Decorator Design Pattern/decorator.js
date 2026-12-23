
//Plain coffee
class PlainCoffee{
    cost(){
        return 50;
    }
    description(){
        return "Coffee"
    }
}

//Milk wraps any coffee
class MilkDecorator{
    constructor(coffee){
      this.coffee=coffee
    }

    cost(){
        return this.coffee.cost() + 2
    }

    description(){
        return this.coffee.description() +" "+ "milk"
    }
}

class SugarDecorator{
    constructor(coffee){
        this.coffee=coffee
    }
    cost(){return this.coffee.cost() + 1}
    description(){return this.coffee.description() +" "+"Sugar"}
}


let plainCoffee=new PlainCoffee();
console.log(plainCoffee.description(),plainCoffee.cost())

//add milk
let milkCoffee=new MilkDecorator(plainCoffee)
console.log(milkCoffee.description(),milkCoffee.cost())

console.log("MILK COFFEE",milkCoffee)
let sugar=new SugarDecorator(plainCoffee)
console.log(sugar.description(),sugar.cost())