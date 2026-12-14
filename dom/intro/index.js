
console.log(document.getElementById('heading'))

console.log(document.getElementsByClassName('description'))

console.log(document.getElementsByTagName('p'))

console.log(document.getElementsByTagName('p')[2])

console.log(document.querySelector('.description'))

console.log(document.querySelectorAll('.description'))

console.log(document.querySelector('#heading').textContent)

console.log(document.querySelector('#heading').innerText)

console.log(document.querySelector('#heading').innerHTML)

document.querySelector('#heading'). textContent ="DOM <i>Introduction </i>"
document.querySelector('#heading'). innerHTML ="DOM <i>Introduction </i>"

let heading = document. getElementById('head1')

heading.textContent ="New heading"

heading.style.color='red'

heading.style.textAlign='center'

heading.setAttribute('title', 'heading 2')

let  para1=document. querySelector('p')
para1.classList.add('highlight')
para1.classList.remove('highlight')
para1.classList.toggle('highlight')
para1 . remove()

let para2=document.createElement('p')
para2.textContent= 'That is a really nive tree, and i really dont like that '
para2.style.color='green'
para2.style.fontSize='30px'
para2.style.fontFamily='sans-serif'
para2.style.width='530px'
para2.style.textAlign='justify'

document.body.appendChild(para2)

function displayFruits(){
let fruits = ['apple', 'orange', 'banana', 'kivi', 'strawberry', 'passion fruit']

let fruitListElement=document.querySelector('ul')
fruits. forEach(fruit=>{
    let li=document.createElement('li')
    li.textContent=fruit
    fruitListElement.appendChild(li)
})

}
