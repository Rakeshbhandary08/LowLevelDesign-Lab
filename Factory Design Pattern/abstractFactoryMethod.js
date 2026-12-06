// It provide an interface for creating a family of relation object, without naming their concrete class.

//create the family - vegatarians
class VegBurger{
    prepare(){
        console.log(`Preparing Veg Burger`)
    }
} 

class Lemonade{
    serve(){
       console.log('Serving Lemonade')
    }
}

// ANother class for Non-vegetarians
class ChickenBurger{
    prepare(){
        console.log('Preparing Chicken Burger')
    }
}

class MilkShake{
    serve(){
        console.log('Serving Milkshake')
    }
}

//menu factory
class MenuFactory{
    createBurger() { throw new Error("createBurger() must be implemented"); }
    createDrink()  { throw new Error("createDrink() must be implemented"); }
}

class VegMenuFactory extends MenuFactory{
     createBurger(){
        return new VegBurger()
     }
     createDrink(){
        return new Lemonade()
     }
}

class NonVegMenuFactory extends MenuFactory{
    createBurger(){
        return new ChickenBurger()
    }
    createDrink(){
        return new MilkShake()
    }
}


class Restaurant{
    constructor(menu){
      this.menu=menu
    }

    serveCombo(){
       let burger=this.menu.createBurger()
       burger.prepare()
       let drink=this.menu.createDrink()
       drink.serve()
       console.log('Combo served successfully...')
    }
}




// ---------- APP ENTRY POINT: the only place that picks a family ----------
new Restaurant(new VegMenuFactory()).serveCombo();
new Restaurant(new NonVegMenuFactory()).serveCombo();
