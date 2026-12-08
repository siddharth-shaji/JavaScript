// function a() {
//     let name="Amal";

//     return function () {
//         console.log("Hi" + name);
        
//     };
// }
// let hello=a();
// hello()




function student(name){
    this.b=name;
}

let s1=new student("amal");
let s2=new student("ajith");

console.log(s1.b);
console.log(s2.b);
