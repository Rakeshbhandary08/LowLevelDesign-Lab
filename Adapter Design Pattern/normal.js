class CheckoutService{
    constructor(){
        this.stripe=new Stripe()
        this.razorpay=new Razorpay()
    }
    checkout(type,currency){
        type=type.toUpperCase()
        if(type === "STRIPE"){
            this.stripe.makePayment(currency)
        }
        else if(type === "RAZORPAY"){
            this.razorpay.makePayment(currency)
        }
    }
}

class Stripe{
    makePayment(pay){
        console.log(`Payment of ${pay} is done via Stripe`)
    }
}

class Razorpay{
    makePayment(pay){
        console.log(`Payment of ${pay} done via Razorpay`)
    }
}

//Checking
let payment1=new CheckoutService();
payment1.checkout('STRIPE',100)
payment1.checkout('RAZORPAY',100)