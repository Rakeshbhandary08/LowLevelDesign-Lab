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


/*************** PROBLEMATIC CLIENT CODE ***************/
// Just to watch ONE movie, the client has to know 4 classes & 7 method calls!
let lights = new Lights();
let projector = new Projector();
let sound = new SoundSystem();
let player = new StreamingPlayer();

console.log("--- Starting Movie ---");
lights.dim(10);
projector.on();
projector.setWideScreenMode();
sound.on();
sound.setVolume(25);
player.on();
player.play("Inception");

console.log("\n--- Ending Movie ---");
player.stop();
player.off();
sound.off();
projector.off();
lights.on();