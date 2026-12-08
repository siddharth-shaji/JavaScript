// 1. setTimeout()

// setTimeout(fucntion, delay)

//synchronous
// console.log("Start");
// console.log("step 1");
// console.log("step 2");
// console.log("end");

//Asynchronous
// console.log("Start");

// setTimeout(function() {
//     console.log("Hello js");
// }, 2000);

// console.log("End");


// 2, setInterval()

// setInterval(fucntion, delay)

// setInterval(function() {
//     console.log("hello");
// }, 1000);




// 3. clearInterval()

// let id= setInterval(fucntion, delay)
// clearInterval(id)

let count =1

let timer =setInterval(function(){
    if (count===5) {
        clearInterval(timer)
        console.log("timeer end ");
        
    }
        console.log(count);

    count++
    
},1000)


