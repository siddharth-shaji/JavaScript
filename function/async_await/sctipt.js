async function fetchdata() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()
        console.log(data);

        const div = document.getElementById("users")

        data.forEach((user) => {
            const userCard = document.createElement('div')

            userCard.innerHTML = `
            <h2>${user.name}</h2>
            <p> ID: ${user.id } </p >
            <p> Email: ${user.email } </p >
            <p> Phone: ${user.phone } </p >
            <p > City:${user.address.city } </p >
            <p> Website: ${user.website } </p >

                    `
            div.appendChild(userCard)
        })
    }catch(err){
    console.log(err);
    }
    
}
fetchdata()