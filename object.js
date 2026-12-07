//creating using literals

// const user={name:"Anu", age:20, isActive:true}
// console.log(user);


//using constructor
// const user2= new Object()
// user2.name ="Abhi"
// user2.age =20
// user2.isActive =true
// console.log(user2);

//acessing object properties
// let user = {
//     name:"Abhi",
//     age:30,
//     email:"name@gmail.com"
// }
// console.log(user);

//1. Dont notation
// console.log(user.name);
// console.log(user.email);

//2. Braket Notation
// console.log(user["age"]);



//to add and update value
// user.city ="malappuram"
// user.age=21
// console.log(user);

//to delete
// delete user.email
// console.log(user);


//multiple object
// let users = [ { name:"Abhi ," ,age:30, emial:"abhi@gmail.com" }, {name:"Amal", age:29 , email:"name@gmail.com"},]
// console.log(user);

// console.log(users[1].age);

// let user = { name: "A", age: 20 };

// Object.keys(user).forEach(key => {
//     console.log(key, user[key]);
// });

// console.log(Object.keys(user));

// console.log(Object.values(user));


// Object.values(user).forEach(value => {
//     console.log(value);
// });



// console.log(Object.entries(user));

// Object.entries(user).forEach(entry=>{
//     console.log(entry);  
// })

// Object.entries(user).forEach(([key,value])=>{
//     console.log(key, value);  
// })




// object method

let user={
    name:'abhi',
    greet: function(){
        console.log(`hello ${this.name}`);
        
    }
}
// console.log(user);
console.log(user.name);

user.greet()
