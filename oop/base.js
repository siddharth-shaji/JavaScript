
//class
// class student {
//     display(){
//         console.log("hello");
        
//     }
// }
// let s1=new studernt();
// let s2=new studernt();
// s1.display();
// s2.display();


//  abstraction 
class mobile{
    #internalprocess(){
        console.log("internal daata");
        
    }
    call(){
        this.#internalprocess();
        console.log("call");
        

    }
}
let m1=new mobile();
m1.call()