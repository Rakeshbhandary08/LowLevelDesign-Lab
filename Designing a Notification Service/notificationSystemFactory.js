class INotification{
    constructor(recipient,title){
        this.recipient=recipient;
        this.title=title;
    }
    getMessage(){
       return this.message
    }
}

class SimpleNotification{
    constructor(recipient,title,message){
        this.recipient=recipient;
        this.title=title;
        this.message=message
    }
    getMessage(){
        return this.message
    }
}

//NOTIFICATION DECORATOR - (n + 2)
class NotificationDecorator extends INotification{
     constructor(notification){
       super(notification.recipient,notification.title)
       this.notification=notification
     }
     getMessage(){
        return this.notification.getMessage()
     }
}

class SignatureDecorator extends NotificationDecorator{
     constructor(notification,signature){
        super(notification)
        this.signature=signature
     }
    getMessage(){
        return `${this.notification.getMessage()} ${this.signature}`
    }
     
}

class TimestampDecorator extends NotificationDecorator{
    constructor(notification){
        super(notification)
    }
    getMessage(){
        return `${this.notification.getMessage()} [${new Date().toLocaleTimeString()}]`
    }
}

//Storage system
class NotificationRepository{
    constructor(){
        this.history=[]
    }

    save(notification){
        this.history.push(notification)
    }

    getAll(){
        return this.history;
    }
}

//Base Class
class NotificationChannel{
    send(notification){
       throw new Error("Not allowed")
    }
}

class EmailChannel extends NotificationChannel{
    send(notification){
      console.log(`Email send to ${notification.recipient}, with title ${notification.title},- ${notification.getMessage()}`)
    }
}

class SMSChannel extends NotificationChannel{
    send(notification){
      console.log(`SMS send to ${notification.recipient}, with title ${notification.title},- ${notification.getMessage()}`)
    }
}

class WhatsappChannel extends NotificationChannel{
    send(notification){
        console.log(`Whatsapp send to ${notification.recipient}, with title ${notification.title},- ${notification.getMessage()}`)
    }
}

//FACTORY DESIGN PATTERN
class ChannelFactory{
   static Create(type){
       type=type?.toUpperCase()
       switch(type) {
        case "EMAIL" : return new EmailChannel();
        case "SMS" : return new SMSChannel();
        case "WHATSAPP" : return new WhatsappChannel();
        default : throw new Error("This channel is not allowed")
       }
   }
}


//USING OBSERVER PATTERN
class IObserver{
    update(notification){
        throw new Error("Not allowed")
    }
}

class IObservable{
    addObserver(o){
        throw new Error("Not Allowed")
    }
    removeObserver(o){
        throw new Error("Not Allowed")
    }
    notifyObservers(){
        throw new Error("Not Allowed")
    }
}

class NotificationObservable extends IObservable{
    constructor(){
        super();
        this.observers=[];
        this.currentNotification=null;
    }

    addObserver(observer){
        this.observers.push(observer)
    }

    removeObserver(observer){
        this.observers=this.observers.filter((item)=>item !== observer)
    }

    setNotification(notification){
        this.currentNotification=notification
        this.notifyObservers()
    }

    notifyObservers(){
        for(let observer of this.observers){
            observer.update(this.currentNotification)
        }
    }

}


class LoggerObserver extends IObserver{
    update(notification){
        console.log(`[LOG]: ${notification.recipient} - ${notification.getMessage()}`)
    }
}

class NotificationEngine extends IObserver{
    constructor(){
        super();
        this.channel=[]
    }

    addChannel(channel){
        this.channel.push(channel)
    }

    update(notification){
         for(let channel of this.channel){
            channel.send(notification)
         }
    }
}


//Notification service
class NotificationService{
    static instance=null;

    constructor(){
        if(NotificationService.instance){
            return NotificationService.instance
        }
        else{
           this.repo=new NotificationRepository()
           this.observable=new NotificationObservable()
           
           NotificationService.instance=this;
        }
    }

    static getInstance(){
        if(!NotificationService.instance){
            new NotificationService()
        }
        return NotificationService.instance
    }

    getObservable(){
        return this.observable;
    }

    sendNotification(notification){
        this.repo.save(notification)
        this.observable.setNotification(notification)
    } 
    
    getAll(){
        return this.repo.getAll()
    }

}

/********************* RUNNING TEST  ************************ */

// --- MODULE 1: Auth Service (properly configured) ---

let service = NotificationService.getInstance();
let observable=service.getObservable()

let logger = new LoggerObserver();
let engine = new NotificationEngine();

//engine.addChannel(new EmailChannel())  //DIP VIOLATION
//engine.addChannel(ChannelFactory.create("EMAIL"));

let userChannels = ["EMAIL", "SMS", "FAX"];
for(let channel of userChannels){
    try{
        engine.addChannel(ChannelFactory.Create(channel))
    }
    catch(err){
          console.log('Factory Error caught',err.message)
    }
   
}

observable.addObserver(logger)
observable.addObserver(engine)

service.sendNotification(
    new SimpleNotification("rakesh@gmail.com", "OTP", "Your OTP is 4821")
);

// --- MODULE 2: Order Service (accidentally creates a 2nd instance) ---
let repo2 = new NotificationRepository();
let obs2 = new NotificationObservable();
let orderService = new NotificationService(repo2, obs2);

orderService.sendNotification(
    new SimpleNotification("rakesh@gmail.com", "Order", "Your package shipped!")
);

// --- THE PROOF ---
console.log("\n=== SINGLETON FAILURE PROOF ===");
console.log("1. Same instance?", service === orderService);
console.log("2. Auth repo count:", service.getAll().length);
console.log("3. Order repo count:", orderService.getAll().length);