//Array destructuring 

let arr = [24,53,5,23]
// console.log(arr);
let [a,,c,d]=arr  // to skipp b 53 array 
// console.log(a);
// console.log(c);
// console.log(d);


// object destructuring

let obj={
    name: "Amal",
    age:43
}
let {name,age}=obj
console.log(name);
