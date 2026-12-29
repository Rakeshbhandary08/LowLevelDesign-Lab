class Worker {
  work()  { throw new Error("not implemented"); }
  eat()   { throw new Error("not implemented"); }
  sleep() { throw new Error("not implemented"); }
}

class HumanWorker extends Worker {
  work()  { console.log("Human working"); }
  eat()   { console.log("Human eating"); }
  sleep() { console.log("Human sleeping"); }
}

class RobotWorker extends Worker {
  work()  { console.log("Robot working"); }
  eat()   { throw new Error("Robots don't eat"); }    // forced to fake it
  sleep() { throw new Error("Robots don't sleep"); }  // forced to fake it
}