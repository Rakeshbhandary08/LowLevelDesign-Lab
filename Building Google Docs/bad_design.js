const fs=require('fs')

class DocumentEditor{

    constructor(){
        this.documentElements=[];
        this.renderElements=""
    }

    // Adds text as a plain string
    addText(text){
        this.documentElements.push(text)
    }

    // Adds an image represented by its file path
    addImage(imagePath){
        this.documentElements.push(imagePath)
    }

     // Renders the document by checking the type of each element at runtime
     renderDocument(){
        if(this.renderElements === ""){

            let result=""
            for(const document of this.documentElements){
                //image
                if(document.length > 4 && (document.endsWith(".jpg") || document.endsWith(".png"))){
                    result += `[Image: ${document}]\n`;
                }
                else{
                    result += document + "\n";
                }
            }
            this.renderElements=result
        }
        return this.renderElements
     }

    saveToFile() {
    try {
      fs.writeFileSync("database.txt", this.renderDocument());
      console.log("Document saved to database.txt");
    } catch (e) {
      console.log("Error: Unable to open file for writing.");
    }
   }

}

const editor = new DocumentEditor();
editor.addText("Hello, world!");
editor.addImage("picture.jpg");
editor.addText("This is a document editor.");

console.log(editor.renderDocument())
//save to database
editor.saveToFile()
//console.log(editor.documentElements)



// Summary
// #	Problem	Principle broken
// 1	Types are guessed from strings, wrong results	Weak design (no real types)
// 2	if/else must grow for every new element	OCP
// 3	Cached output is never refreshed	Bug
// 4	Store + render + save in one class	SRP
// 5	fs and the file name are hard-wired	DIP