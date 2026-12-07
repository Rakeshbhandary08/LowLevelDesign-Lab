class AppConfig{
    constructor(){
        this.name="light"
    }
}

instance=new AppConfig() //pahle hi object bana lo

function getInstance(){
   return instance
}


const a = getInstance();
const b = getInstance();
const c = getInstance();
c.name='dark'

console.log(a.name)

console.log(a===b && a===c)