function a() {
    let name="Amal";

    return function () {
        console.log("Hi" + name);
        
    };
}
let hello=a();
hello()