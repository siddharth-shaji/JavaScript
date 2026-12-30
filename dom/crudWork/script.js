let student =[];

let form =document.getElementById('studentForm')
let table= document.getElementById('studentTable')
let editIndex= document.getElementById('editIndex')



//add
form.addEventListener("submit",function (a) {
    a.preventDefault() ;

    const id=document.getElementById('id').value;
    const name=document.getElementById('name').value;
    const email=document.getElementById('email').value;
    const cource=document.getElementById('cource').value;
    const age=document.getElementById('age').value;
    const phone=document.getElementById('phone').value;

    const students={id,name,email,cource,age,phone};

    student.push(students);

    localStorage.setItem('students',JSON.stringify(student));

    form.reset();

    displayData();
})

function displayData() {
    table.innerHTML="";

    student.forEach((s,index)=>{
        table.innerHTML +=`
        <tr>

           <td> ${s.id}  </td>
           <td> ${s.name}  </td>
           <td> ${s.email}  </td>
           <td> ${s.cource}  </td>
          <td> ${s.age}  </td>
          <td> ${s.phone}  </td>

           <td>
             <button class="button.edit" onClick="editStudent(${index})" > Edit </button>
             <button onClick="deleteStudent(${index})"> Delete </button>
           </td>
        
        </tr>
        `;
    });
}