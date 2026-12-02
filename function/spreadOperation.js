// let num=[1,2,3,4]
// // console.log(num);
// console.log(...num);

let num1=[1,2,3,4]
let num2=[5,6,7,8]
let num3=[...num1, ...num2]
console.log(num3);

// let object={name:"anu" , age:20}
// console.log(...object);
// this wont work becase here data is key value paris so

// that's why  it's give in {}
let obj1 ={name:"anu"}
let obj2 = {age:38}
let obj3= {...obj1, ...obj2}
console.log(obj3);
    
