//ISP = Interface segregation principle

// It states no class should be forced to use or override the method which they don't use or need.

class HumanWork{
    work()  { console.log("Human working"); }
   eat()   { console.log("Human eating"); }
   sleep() { console.log("Human sleeping"); }
}

class RobotWork{
    work(){console.log("Robot working")}
}

function startWork(workers){
     for(let worker of workers){
        worker.work()
     }
}
startWork([new HumanWork(),new RobotWork()])

function lunchTime(workers){
    for(let worker of workers){
        worker.eat()
    }
}

lunchTime([new HumanWork()])