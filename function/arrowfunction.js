// syntaxx
// ()=>{
//     code 
// }


// 1.example
let a = ()=>{
    console.log("hello");
}
a()


// 2.example
let sum = (a,b)=>{
    // console.log(a+b);
    // console.log(20+60);
    return a+b
}
// sum(10,20)
console.log(sum(20,60));


// 3. example 
let fun1 =()=> "hello"
let text = fun1()         //also called IIEF -- Immediatly Invoked Fucntion Expression
console.log(text);

let fun2 =(a,b)=> a+b
console.log(fun2(20,30));

