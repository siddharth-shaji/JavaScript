// 1. in operator
let user = {name:"Anu" , age:20}
console.log("name" in user);
console.log("email" in user);


// 2. hasOwnProperty()
console.log(user.hasOwnProperty("name"));
console.log(user.hasOwnProperty("email"));


//direct
console.log(user.name);
console.log(user.email);
