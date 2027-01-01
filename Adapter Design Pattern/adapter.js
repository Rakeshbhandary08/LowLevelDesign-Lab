class CheckoutService{
    constructor(processor){
        this.processor=processor
    }
    checkout(rupee){
      this.processor.pay(rupee)
    }
}

class Stripe{
    // Expects paise (amount * 100) + currency string
    makePayment(paise, currency="") {
        console.log(`Stripe charged ${paise} ${currency} (paise)`);
    }
}

class Razorpay {
    // Different method name completely!
    chargeCard(rupees) {
        console.log(`Razorpay charged ₹${rupees}`);
    }
}

class Paypal{
    payInDollor(dollor,currency){
        console.log(`Paypal charged ${currency}${dollor} from your Account `);
    }
}

//Implementing Adapter Design Pattern
class IPaymentProcessor{
    pay(rupee){
        throw new Error("Payment failed")
    }
}

class StripeAdapter extends IPaymentProcessor{
    constructor(stripe){
     super()
     this.stripe=stripe
    }
    
    pay(rupee){
        this.stripe.makePayment(rupee*100,'INR')
    }
}

class RazorpayAdapter extends IPaymentProcessor{
    constructor(razorpay){
        super()
        this.razorpay=razorpay
    }
    pay(rupee){
        this.razorpay.chargeCard(rupee)
    }
}

class PaypalAdapter extends IPaymentProcessor{
    constructor(paypal){
        super()
        this.paypal=paypal
    }
    pay(rupee){
       this.paypal.payInDollor(Math.round(rupee/100),"$")
    }
}
//Checking
let stripe=new Stripe()
let razorpay=new Razorpay()

let pay1=new StripeAdapter(stripe)
let pay2=new RazorpayAdapter(razorpay)

//checkout 
let checkout=new CheckoutService(pay1)
checkout.checkout(500)
let checkout2=new CheckoutService(pay2)
checkout2.checkout(1000)

let pay3=new Paypal() 
let adapter3=new PaypalAdapter(pay3) //Adapter implement
let checkout3=new CheckoutService(adapter3)
checkout3.checkout(800)