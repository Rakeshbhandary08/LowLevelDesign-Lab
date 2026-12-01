class SmartDevice {
  turnOn()          { throw new Error("not implemented"); }
  turnOff()         { throw new Error("not implemented"); }
  setTemperature(t) { throw new Error("not implemented"); }
  playMusic(song)   { throw new Error("not implemented"); }
  recordVideo()     { throw new Error("not implemented"); }
}

class Light extends SmartDevice {
  turnOn()  { console.log("Light on"); }
  turnOff() { console.log("Light off"); }
  setTemperature(t) { throw new Error("Lights have no temperature"); }
  playMusic(song)   { throw new Error("Lights can't play music"); }
  recordVideo()     { throw new Error("Lights can't record"); }
}

class AirConditioner extends SmartDevice {
  turnOn()  { console.log("AC on"); }
  turnOff() { console.log("AC off"); }
  setTemperature(t) { console.log(`AC set to ${t}`); }
  playMusic(song)   { throw new Error("AC can't play music"); }
  recordVideo()     { throw new Error("AC can't record"); }
}

class SecurityCamera extends SmartDevice {
  turnOn()  { console.log("Camera on"); }
  turnOff() { console.log("Camera off"); }
  setTemperature(t) { throw new Error("Camera has no temperature"); }
  playMusic(song)   { throw new Error("Camera can't play music"); }
  recordVideo()     { console.log("Camera recording"); }
}

function goodNight(devices) {
  for (const d of devices) d.turnOff();
}

function setComfort(devices) {
  for (const d of devices) d.setTemperature(24);
}

goodNight([new Light(), new AirConditioner(), new SecurityCamera()]);
setComfort([new Light(), new AirConditioner()]); // crashes on Light