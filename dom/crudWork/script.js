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

    if(editIndex.value===""){
        student.push(students);
    }else{
        student[editIndex.value]=students;
        editIndex.value="";
    }

    // student.push(students);

    localStorage.setItem('students',JSON.stringify(student));

    form.reset();

    displayData();
});

// display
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

// edit

function editStudent(index) {
    const s=student[index]
    document.getElementById('id').value=s.id
    document.getElementById('name').value=s.name
    document.getElementById('email').value=s.email
    document.getElementById('cource').value=s.cource
    document.getElementById('age').value=s.age
    document.getElementById('phone').value=s.phone

    editIndex.value=index;
}

//  delete

function deleteStudent(index) {
    let result=confirm("want to delte or not")
    if(result==true){
        student.splice(index,1);

        localStorage.setItem('students', JSON.stringify(student));
        displayData();
        alert("deleted completly")
    }
    
}

displayData();