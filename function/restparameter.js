// function d(a,b,c,d) {
//     console.log(a,b,c,d);
// }
// d(12,34,54,23)

function demo1(...numbers) {
    console.log(numbers);
}
demo1(10,20,30,40)

function fun(name, ...mark) {
    console.log(name);
    console.log(mark);
}
fun("anu",43,65,323,65,7)