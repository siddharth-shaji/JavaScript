//fetch(URL, optins)
//.then(res=>conslole.log(res))

fetch("https://jsonplaceholder.typicode.com/users")
//.then(res=>console.log(res))
.then((responsive)=>responsive.json())
.then((data)=>{
    console.log(data);
    
})