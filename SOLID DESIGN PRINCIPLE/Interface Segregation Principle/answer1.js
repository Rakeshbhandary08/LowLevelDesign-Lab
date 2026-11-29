class Light{
    turnOn()  { console.log("Light on"); }
    turnOff() { console.log("Light off"); }
}

class AirConditioner{
      turnOn()  { console.log("AC on"); }
     turnOff() { console.log("AC off"); }
     setTemperature(t) { console.log(`AC set to ${t}`); }
}

class Camera{
    turnOn(){console.log("Camera on")}
    turnOff(){console.log("Camera off")}
    recordVideo(){console.log("Camera recording")}
}

//turn off all the class
function goodNight(devices){
   for(let device of devices){
    device.turnOff()
   }
}
goodNight([new Light(),new AirConditioner(),new Camera()])

//recording
function recording(devices){
    for(let device of devices){
        device.recordVideo()
    }
}

let device1=new Camera()
let device2=new Camera()
recording([new Camera(),device1,device2])
