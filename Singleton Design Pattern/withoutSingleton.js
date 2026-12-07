class Logger{

    constructor(){
        if(Logger.instance){
           return Logger.instance;
        }
        else{
            this.logs=[];
            Logger.instance=this;
        }
        
    }
    log(msg){
        this.logs.push(msg)
        console.log(`log message is ${msg}`)
    }

}

const a=new Logger() //first instance created


const b=new Logger()
a.log('first')

console.log(b.logs)

console.log(a === b)