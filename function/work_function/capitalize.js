//    6

function capitalize(str) {

    let result = str.charAt(0).toUpperCase() + str.slice(1);

    return result;

}

console.log(capitalize("hello world"));