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
    constructor(repo,observable){
        this.repo=repo
        this.observable=observable
    }

    sendNotification(notification){
        this.repo.save(notification)
        this.observable.setNotification(notification)
    }
}



/********************* RUNNING TEST  ************************ */

// 1. Setup repository & service
// 1. Setup repo, observable, and service
let repo = new NotificationRepository();
let observable = new NotificationObservable();
let service = new NotificationService(repo, observable);

// 2. Setup observers (Logger + Engine with Strategy channels)
let logger = new LoggerObserver();
let engine = new NotificationEngine();
engine.addChannel(new EmailChannel());
engine.addChannel(new SMSChannel());
engine.addChannel(new WhatsappChannel());

// 3. Subscribe observers to observable
observable.addObserver(logger);
observable.addObserver(engine);

// 4. Send a decorated notification
console.log("--- Sending Notification 1 (Logger + Engine) ---");
let notif1 = new SimpleNotification(
    "rakesh9298@gmail.com",
    "Offer Letter",
    "Welcome to the team!"
);
notif1 = new TimestampDecorator(notif1);
notif1 = new SignatureDecorator(notif1, "-- Sent by HR");
service.sendNotification(notif1);

// 5. Test unsubscribing an observer dynamically
console.log("\n--- Removing Logger & Sending Notification 2 ---");
observable.removeObserver(logger);
let notif2 = new SimpleNotification(
    "rakesh9298@gmail.com",
    "Onboarding",
    "Please submit your documents."
);
service.sendNotification(notif2);