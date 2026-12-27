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


//Notification service
class NotificationService{
    constructor(repo){
        this.repo=repo
        this.channel=[]
    }
    addChannel(channel){
        this.channel.push(channel)
    }

    sendNotification(notification){
        this.repo.save(notification)
        for(let channel of this.channel){
             channel.send(notification)
        }
    }
}



/********************* RUNNING TEST  ************************ */
// 1. Setup repository & service
let repo = new NotificationRepository();
let service = new NotificationService(repo);

service.addChannel(new EmailChannel());
service.addChannel(new SMSChannel());
service.addChannel(new WhatsappChannel());

//2. Plain notification (no decorators)
console.log("--- 1. Plain Notification ---");
let notif1 = new SimpleNotification(
  "rakesh9298@gmail.com",
  "Application",
  "Hello Dear team"
);
service.sendNotification(notif1);

//3. Wrapped with Timestamp only
 console.log("\n--- 2. With Timestamp ---");
 let notif2 = new SimpleNotification(
  "rakesh9298@gmail.com",
  "Interview",
  "You are shortlisted!"
);

notif2 = new TimestampDecorator(notif2);
service.sendNotification(notif2);

// 4. Wrapped with BOTH Timestamp AND Signature
console.log("\n--- 3. With Timestamp + Signature ---");
let notif3 = new SimpleNotification(
  "rakesh9298@gmail.com",
  "Offer Letter",
  "Welcome to the team!"
);
notif3 = new TimestampDecorator(notif3);
notif3 = new SignatureDecorator(notif3, "-- Sent by HR");
service.sendNotification(notif3);

// 5. Check stored history
console.log("\n--- Stored Notifications ---");
console.log("Total saved:", repo.getAll().length);