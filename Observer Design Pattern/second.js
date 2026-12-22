class WeatherStation{
    constructor(){
        this.observer=[]
        this.temperature=null
    }

    //Adding the observer with the main station
    subscribe(observer){
      this.observer.push(observer)
    }

    //Removing the Observer/screen which don't need the temperature
    unsubscribe(observer){
        this.observer=this.observer.filter((o)=>o !== observer)
    }
    
    setTemperature(temp){
        for(let observer of this.observer){
            observer.update(temp)
        }
    }
    
}

class PhoneApp{
    update(temp){
       console.log(`Phone app: temperature is ${temp}`)
    }
}

class Website{
    update(temp){
       console.log(`Website: temperature is ${temp}`)
    }
}

class HeatAlarm{
    update(temp){
       if(temp > 40){
        console.log(`Warning: It is too hot,${temp}`)
       }
    }
}

//Observers has update feature like listening

const station = new WeatherStation();

//add the observers
const phone = new PhoneApp(); 
const website = new Website();
const alarm = new HeatAlarm();

station.subscribe(phone);
station.subscribe(website);
station.subscribe(alarm);

station.setTemperature(30);
station.setTemperature(45);

station.unsubscribe(website);
station.setTemperature(50);