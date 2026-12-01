

    add(element){
       this.elements.push(element + "/n")
    }

    render(){
        let result=""
        console.log(this.elements)
        for(let element of this.elements){
            
            result=result + element + "/n"
        }