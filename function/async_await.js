// async function fetchUser () {
//     try{
//         const response= await fetch ("https://jsonplaceholder.typicode.com/users")
//         // console.log(response);
//         const data =await response.json()  //html array conversion
//         console.log(data);
        
        
//     }catch(err){
//         console.log(err);
        
//     }
// }
// fetchUser()

async function fetchdata() {
    try{
        const response =await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json();
        // console.log(data[0].name);
        // console.log(data[0]);

        data.forEach((user) => {
            console.log(user.name);
        });
        
        
    }catch(err){
        console.log(err);
        
    }
}
fetchdata()