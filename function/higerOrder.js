// function greet(function){
//     //code
// }

// function greet(name) {
//     console.log(name);
// }
// function User(calling) {
//     calling("anu")
// }
// User(greet)


function double(x){
    return x*2
}
function applyOperation(x,operation) {
    return operation(x)
}
console.log(applyOperation(5,double));
