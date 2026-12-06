// A method for creating an object in a parent class but let child class decides which class to create

class NormalBurger{
    constructor(){
        this.name='Normal'
    }
    prepare(){
        console.log(`Preparing a normal Burger`)
    }
}

class PremiumBurger{
    constructor(){
        this.name='Premium'
    }
    prepare(){
    console.log(`Preparing a Premium Burger`)
    }
}

class VeganBurger{
    constructor(){
        this.name='Vegan'
    }
    prepare(){
        console.log(`Preparing a Vegan Burger`)
    }
}


//a customer know which restarount he/she has to go to get the burger
class Restarount{
    createBurger(){ //factory method
        throw new Error('Not available')
    }

    orderBurger(){
        const burger=this.createBurger()
        burger.prepare();
        console.log(`${burger.name} Burger served successfully`)
    }
}

class VeganRes extends Restarount{
    createBurger(){
        return new VeganBurger()
    }
}

class PremiumRes extends Restarount{
    createBurger(){
        return new PremiumBurger()
    }
}

class NormalRes extends Restarount{
    createBurger(){
        return new NormalBurger()
    }
}

//vegan person come to vegan restarount for vegan burger
new VeganRes().orderBurger()
new PremiumRes().orderBurger()

//a person comes in normal res because of budget friedly burger
new NormalRes().orderBurger()
