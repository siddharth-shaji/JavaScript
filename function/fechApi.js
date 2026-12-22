//fetch(URL, optins)
//.then(res=>conslole.log(res))

// fetch("https://jsonplaceholder.typicode.com/users")
// //.then(res=>console.log(res))
// .then((response)=>response.json())
// .then((data)=>{ 
//     // console.log(data.name);
//     console.log(data[0].username);
    
// })
// .catch(err=>console.log(err))


fetch("https://jsonplaceholder.typicode.com/users")
.then((response)=>response.json())
.then((data)=>{
    data.forEach((user)=>{
        console.log(user.name);
        
    })
})
.catch(err=>console.log(err))
