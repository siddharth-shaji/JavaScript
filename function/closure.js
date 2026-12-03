function count() {
    let count=0;
    function increase() {
        count++;
        console.log(count);
        
    }
    return increase;
}
let result=count();

result();
result();
result();