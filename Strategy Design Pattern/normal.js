class CheckoutService{
    constructor(service){
        this.service=service
    }
    checkout(pay){
        this.service.makePayment(pay)
    }
}

//Interface class
class IPaymentService{
    makePayment(pay){
        throw new Error("Payment is not allowed")
    }
}

class Stripe extends IPaymentService{
    makePayment(pay){
        console.log(`Payment of ${pay} is done via Stripe`)
    }
}

class Razorpay extends IPaymentService{
    makePayment(pay){
        console.log(`Payment of ${pay} done via Razorpay`)
    }
}

class Paypal extends IPaymentService{
    makePayment(pay){
        console.log(`Payment of ${pay} done via Paypal`)
    }
}

//Checking

let stripe=new CheckoutService(new Stripe());
let razorpay=new CheckoutService(new Razorpay());
let paypal=new CheckoutService(new Paypal())
stripe.checkout(200)
razorpay.checkout(500)
paypal.checkout(1000)