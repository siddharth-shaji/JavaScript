/// callbakc

// function x(params) {
//     console.log("x call");
//     params()
    
// }
// x(function () {
//     console.log("y call");
    
// })

// function mrng(print) {
//     print()
// }
// function greet(){
//     console.log("Good Morning");
    
// }
// mrng(greet)


// callback hell

function step1(callback) {
    setTimeout(()=>{
        console.log("step 1 call");
        callback()
    },1000)
}
function step2(callback) {
    setTimeout(()=>{
        console.log("step 2 call");
        callback()
    },1000)
}
function step3(callback) {
    setTimeout(()=>{
        console.log("step 3 call");
        callback()
    },1000)
}

step1(()=>{
    step2(()=>{
        step3(()=>{
            console.log("all steps called");
            
        })
    })
})
