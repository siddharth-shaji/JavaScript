// const myPromise = new Promise((resolve.reject)=>{
//     resolve("sucess")
//     reject("Fail")
// })
// .then()  //for resolve
// .catch()  //for reject


// synchronus operation preventing 


let myPromise = new Promise((resolve,reject)=>{
    let sucess=true
    setTimeout(()=>{
        if(sucess){
            resolve("success")
        }else{
            reject("rejected")
        }
    })
})

myPromise
.then(r=>console.log(r)
)
.then(e=>console.log(e)
)