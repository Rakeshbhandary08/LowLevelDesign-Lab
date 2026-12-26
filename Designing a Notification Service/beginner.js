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


//Notification service
class NotificationService{
    constructor(repository){
        this.repository=repository
        this.channel=[]
    }
    addChannel(channel){
        this.channel.push(channel)
    }

    sendNotification(){
        for(let notification of this.repository){
            for(let channel of this.channel){
                channel.send(notification)
            }
        }
    }
}


let notification1=new Notification('rakesh9298@gmail.com','Application','Hello Dear team')
let notification2=new Notification('mahesh2026@gmail.com','Urgent Delivery','Hello do the delivery urgently')
//new NotificationChannel().send()
let repo=new NotificationRepository()
repo.save(notification1)
repo.save(notification2)

let service=new NotificationService(repo.getAll())

//Add channle
service.addChannel(new EmailChannel())
service.addChannel(new SMSChannel())

service.sendNotification()
