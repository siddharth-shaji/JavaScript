async function fetchdata() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()
        console.log(data);

        const div = document.getElementById("users")

        data.forEach((user) => {
            const userCard = document.createElement('div')

            userCard.innerhtml = `
            <h2> ${user.name}</h2>
            < p > ${ user.email } </p >
                    `
            div.appendChild(userCard)
        })
    }catch(err){
    console.log(err);
    }
    
}
fetchdata()