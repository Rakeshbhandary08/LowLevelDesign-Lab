// Subsystem 1
class Lights {
    dim(level) {
        console.log(`Lights dimmed to ${level}%`);
    }
    on() {
        console.log("Lights are ON (100%)");
    }
}

// Subsystem 2
class Projector {
    on() {
        console.log("Projector is ON");
    }
    setWideScreenMode() {
        console.log("Projector set to Wide Screen (16:9)");
    }
    off() {
        console.log("Projector is OFF");
    }
}

// Subsystem 3
class SoundSystem {
    on() {
        console.log("Sound System is ON");
    }
    setVolume(level) {
        console.log(`Sound System volume set to ${level}`);
    }
    off() {
        console.log("Sound System is OFF");
    }
}

// Subsystem 4
class StreamingPlayer {
    on() {
        console.log("Streaming Player is ON");
    }
    play(movie) {
        console.log(`Now playing: "${movie}"`);
    }
    stop() {
        console.log("Movie stopped");
    }
    off() {
        console.log("Streaming Player is OFF");
    }
}

//Solving using Facade Design Pattern
class HomeTheaterFacade{
    constructor(lights,projector,sound,player){
        this.lights=lights;
        this.projector=projector;
        this.sound=sound;
        this.player=player;
    }
    watchMovie(movie){
        this.lights.dim(10);
        this.projector.on();
        this.projector.setWideScreenMode();
        this.sound.on();
        this.sound.setVolume(25);
        this.player.on();
        this.player.play(movie);
    }
    endMovie(){
        this.player.stop();
        this.player.off();
        this.sound.off();
        this.projector.off();
        this.lights.on();
    }
}

/*************** PROBLEMATIC CLIENT CODE ***************/

let lights = new Lights();
let projector = new Projector();
let sound = new SoundSystem();
let player = new StreamingPlayer();

let client=new HomeTheaterFacade(lights,projector,sound,player)

console.log("--- Starting Movie ---");
client.watchMovie("Bahubali")

console.log("\n--- Ending Movie ---");
client.endMovie()
