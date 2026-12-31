class RemoteControl{

    constructor(){
        this.light=new Light() 
        this.ac=new AC()
    }

    pressButton(command){
        if(command === "Light"){
            this.light.turnOn()
        }
        else if(command === 'AC'){
            this.ac.startColling()
        }
    }

}

class Light{
    turnOn(){
        console.log('Light is on')
    }
    turnOff(){
        console.log('Light is off')
    }
}

class AC{
    startColling(){
        console.log('AC is started')
    }
    stopColling(){
        console.log('AC is stopped')
    }
}

//checking
let remote=new RemoteControl()
remote.pressButton('AC')

//Violations and breaks
// -> DIP 
// -> OCP 
// -> NO UNDO FEATURE