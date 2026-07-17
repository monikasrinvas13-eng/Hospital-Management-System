const form = document.getElementById("patientForm");
const patientList = document.getElementById("patientList");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const gender = document.getElementById("gender").value;
    const disease = document.getElementById("disease").value;
    const doctor = document.getElementById("doctor").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${age}</td>
        <td>${gender}</td>
        <td>${disease}</td>
        <td>${doctor}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;

    patientList.appendChild(row);

    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
    });

    form.reset();
});