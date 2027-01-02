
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
// class mobile{
//     #internalprocess(){
//         console.log("internal daata");
        
//     }
//     call(){
//         this.#internalprocess();
//         console.log("call");
        

//     }
// }
// let m1=new mobile();
// m1.call()



// encapsulation
class BankAccount {
    #balance = 1000;

    deposit(amount) {
        this.#balance += amount;
    }
    showBalance() {
        console.log(this.#balance);
    }
}
let account = new BankAccount();
account.deposit(500);
account.showBalance();


// inheritance
// class Animal {
//     eat() {
//         console.log("Animal is eating");
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log("Dog is barking");
//     }
// }
// let d1 = new Dog();
// d1.eat();
// d1.bark();


// polimarphism
class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}
class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}
class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}
let a1 = new Dog();
let a2 = new Cat();
a1.sound();
a2.sound();