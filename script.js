
// Get saved student records
let students = JSON.parse(localStorage.getItem("students")) || [];

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const searchInput = document.getElementById("search");

// Display students on the dashboard
function displayStudents(data = students) {

    studentList.innerHTML = "";

    data.forEach((student) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.phone}</td>
            <td>${student.course}</td>
            <td>${student.gender}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);
    });

    totalStudents.textContent = students.length;
}

// Register a new student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        id: Date.now(),
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        course: document.getElementById("course").value,
        gender: document.getElementById("gender").value
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    studentForm.reset();

    alert("Student Registered Successfully!");
});

// Search students
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
});

// Delete student
function deleteStudent(id) {

    let confirmDelete = confirm("Are you sure you want to delete this student?");

    if (confirmDelete) {

        students = students.filter((student) => student.id !== id);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();

        alert("Student deleted successfully!");
    }
}

// Show previously registered students
displayStudents();
