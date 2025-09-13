let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// render table
function renderTable() {
    document.getElementById("studentData").innerHTML = "";
    students.forEach((student, index) => {
        document.getElementById("studentData").innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${student.Fullname}</td>
            <td>${student.Phone}</td>
            <td>
                <button class="btn btn-sm btn-warning">Edit</button>
                <button class="btn btn-sm btn-danger">Delete</button>
            </td>
        </tr>
        `;
    });
    localStorage.setItem("students", JSON.stringify(students));
}

// add student
document.getElementById("add").onclick = function () {
    const Fullname = document.getElementById("Fullname").value;
    const Phone = document.getElementById("phone").value;

    if (!Fullname || !Phone) {
        alert("Please fill all the fields");
        return;
    }

    students.push({ Fullname, Phone });
    localStorage.setItem("students", JSON.stringify(students));
    renderTable();
};

renderTable();