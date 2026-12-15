let student = [
  { id: 1, name: "Amal", subject: "maths" },
  { id: 2, name: "Ajith", subject: "Physics" },
];
function view() {
  let data = "";

  student.forEach(function (s) {
    ((data += "\n Id:" + s.id),
      (data += "\n Name:" + s.name),
      (data += " \n subject:" + s.subject));
  });
  alert(data);
}


function add(){
    let id=prompt("Enter Your id")
    let name=prompt("Enter Your name")
    let subject=prompt("Enter Your subject")

    student.push({
        id:id, name:name, subject:subject
    });

    alert("added");
}
