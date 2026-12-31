
class RemoteControl{
    constructor(){
        this.command=null;
        this.history=[];
    }
    setCommand(command){
       this.command=command
    }
    pressButton(){
        if(!this.command) return;

        //Avoid pressing single button multiple times
        if(this.history[this.history.length-1] !== this.command){
        this.command.execute()
        this.history.push(this.command)
        }
        
    }
    pressUndo(){
         this.history.length > 0 && this.history?.pop().undo()
    }
}

class ICommand{
    execute(){
      throw new Error('Invalid Command')
    }
    undo(){
      throw new Error('Invalid Command')
    }
}

class LightOnCommand extends ICommand{
      constructor(light){
        super()
        this.light=light
      }
      execute(){
        this.light.turnOn()
      }
      undo(){
        this.light.turnOff()
      }
}

class AcOnCommand extends ICommand{
     constructor(ac){
        super()
        this.ac=ac
     }
     execute(){
        this.ac.startColling()
     }
     undo(){
        this.ac.stopColling()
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

class Ac{
    startColling(){
        console.log('AC is started')
    }
    stopColling(){
        console.log('AC is stopped')
    }
}


/********************* RUNNING TEST *************************/

// 1. Create Receivers
let light = new Light();
let ac = new Ac();

// 2. Wrap them in Concrete Commands
let lightOn = new LightOnCommand(light);
let acOn = new AcOnCommand(ac);

// 3. Create Invoker (RemoteControl)
let remote = new RemoteControl();

// 4. Test Light Command + Undo
console.log("--- Testing Light ---");
remote.setCommand(lightOn);
remote.pressButton();
remote.pressUndo();

// 5. Test AC Command + Undo
console.log("\n--- Testing AC ---");
remote.setCommand(acOn);
remote.pressButton();
remote.pressUndo();

// 6. Test Multi-Step Undo (if you added a `this.history = []` stack)
console.log("\n--- Testing History Stack (Multi-Undo) ---");
remote.setCommand(lightOn);
remote.pressButton();

remote.setCommand(acOn);
remote.pressButton();
remote.pressButton();
remote.pressButton();
remote.pressButton();

remote.pressUndo(); // Should stop AC
remote.pressUndo(); // Should turn off Light