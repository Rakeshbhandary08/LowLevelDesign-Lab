class AppConfig {
    static #instance=null;

  constructor() {
    if(AppConfig.#instance){
       throw new Error("Use AppConfig.getInstance")
    }
    AppConfig.#instance=this;
    this.settings = { theme: "light", language: "en" };
  }
  
  getInstance(){
    if(!AppConfig.#instance){
        AppConfig.#instance=new AppConfig()
    }
    return AppConfig.#instance
  }

  set(key, value) { this.settings[key] = value; }
  get(key) { return this.settings[key]; }

  
}


let first=new AppConfig() //create the first instance
console.log(first.getInstance())

first.set("theme",'dark')
first.set('language','hindi')

console.log(first.get("theme"))

console.log(first.getInstance())




// Tasks:

// Turn it into a Singleton with getInstance().
// Prove it: call getInstance() twice, set theme to "dark" on the first, and read it from the second. Check that c1 === c2 prints true.
// Make new AppConfig() throw an error after the first instance exists.
// Bonus: convert it to the Node module style (module.exports = new AppConfig()) and explain why it is also a singleton.
// Design question: write a short Header class that receives the config through its constructor instead of calling getInstance() inside. Why is that easier to test?