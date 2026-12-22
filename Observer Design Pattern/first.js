
class Student{
    constructor(name){
        this.name=name
    }
    hear(message){
        console.log(`${this.name} heard ${message}`)
    }
}

class Teacher{
    constructor(){
        this.list=[]
    }
    
    add(student){
        this.list.push(student)
    }
    remove(student){
        for(let i=0;i<this.list.length;i++){
            if(this.list[i] === student){
                this.list.splice(i,1)
            }
        }
    }

    announce(message){
        for(let student of this.list){
            student.hear(message)
        }
    }

}

//new student
let rakesh=new Student("Rakesh")
let teacher=new Teacher()
teacher.add(rakesh)
teacher.add(new Student('Radhav'))
let rakesh2=new Student("Rakesh")
teacher.add(rakesh2)

//anouncement
teacher.remove(rakesh2)
console.log(teacher.list)
teacher.announce("Tomorrow is holiday")
