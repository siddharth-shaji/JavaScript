// function a() {
//     let name="Amal";

//     return function () {
//         console.log("Hi" + name);
        
//     };
// }
// let hello=a();
// hello()


//closure function

// function student(name){
//     this.b=name;
// }

// let s1=new student("amal");
// let s2=new student("ajith");
// console.log(s1.b);
// console.log(s2.b);



//constrructor function

// function print(place){
//     this.p=place;

// }
// let objectname= new print("kochin")

// console.log(objectname.p);

function user (name, age){
    this.name=name
    this.age=age
    this.greet=function(){
        return "hello"
    }
    
}
let  object = new user("Amal" , 34)
console.log(object.greet());


