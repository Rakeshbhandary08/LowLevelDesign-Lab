class Notification{
    constructor(recipient,title,message){
        this.recipient=recipient;
        this.title=title;
        this.message=message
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
      console.log(`Email send to ${notification.recipient}, with title ${notification.title},- ${notification.message}`)
    }
}

class SMSChannel extends NotificationChannel{
    send(notification){
      console.log(`SMS send to ${notification.recipient}, with title ${notification.title},- ${notification.message}`)
    }
}

class WhatsappChannel extends NotificationChannel{
    send(notification){
        console.log(`Whatsapp send to ${notification.recipient}, with title ${notification.title},- ${notification.message}`)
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
        repo.save(notification)
        for(let channel of this.channel){
             channel.send(notification)
        }
    }
}





let notification1=new Notification('rakesh9298@gmail.com','Application','Hello Dear team')
//let notification2=new Notification('mahesh2026@gmail.com','Urgent Delivery','Hello do the delivery urgently')
//new NotificationChannel().send()
let repo=new NotificationRepository()

let service=new NotificationService(repo)

//Add channle
service.addChannel(new EmailChannel())
service.addChannel(new SMSChannel())
service.addChannel(new WhatsappChannel())

service.sendNotification(notification1)

console.log("--- Sending 2nd notification ---");
let notification2 = new Notification('rakesh9298@gmail.com', 'Interview', 'You are shortlisted!');

service.sendNotification(notification2);


//Need to know all the notifications that has been sent
console.log("LOGS OF MESSAGE",repo.getAll())
