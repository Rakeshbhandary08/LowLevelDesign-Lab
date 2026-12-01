const fs=require('fs')

class TextElement{
   constructor(text){
      this.text=text
   }
   render(){
     return this.text
   }
}

class ImageElement{
    constructor(path){
      this.path=path;
    }
    render(){
        return `[Image: ${this.path}]`
    }
}

class VideoElement{
    constructor(video){
        this.video=video
    }
    render(){
        return `[Video: ${this.video}]`
    }
}


class Document{//Basket
    constructor(){
        this.elements=[]
    }

    add(element){
       this.elements.push(element)
    }

    render(){
        let result=""
        for(let element of this.elements){
            
            result=result + element.render() + '\n'
        }
        return result
    }
}

//File storage Logic
class FileStorage {
    constructor(database){
        this.database=database
    }
    
    save(content){
        fs.writeFileSync(this.database,content)
        console.log(`Document saved to ${this.database}`)
    }

}


const doc = new Document();
doc.add(new TextElement("Hello, world!"));
doc.add(new ImageElement("picture.jpg"));
doc.add(new TextElement("This is a document editor."));

console.log(doc.render());

doc.add(new TextElement("Added later"));
doc.add(new VideoElement('reel.mp4'))

console.log(doc.render());   // must include "Added later"

new FileStorage('database.txt').save(doc.render())



