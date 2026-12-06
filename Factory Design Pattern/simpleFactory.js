// It is a class whose only job is to create object for us.

class BasicBurger{
    prepare(){
        console.log('Preparing Basic Burger')
    }
}

class StandardBurger{
    prepare(){
        console.log('Preparing Standard Burger')
    }
}

class PremiumBurger{
    prepare(){
        console.log('Preparing Premium Burger')
    }
}

//create a simple factory whose job is to create the burger based on type
class Burger{
    //simple factory logic
    create(type){
        switch(type){
            case "Basic" : return new BasicBurger()
            case "Standard" :return new StandardBurger()
            case "Premium" : return new PremiumBurger()
            default : throw new Error(`Unknown Burger type ${type}`)
        }
    }
}

//a client come and ask for basic burger
let user1=new Burger().create("Basic").prepare()
let user2=new Burger().create("Premium").prepare()