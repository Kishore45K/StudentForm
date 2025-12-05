document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const course = document.getElementById('course').value;
    const email = document.getElementById('email').value;

    const table = document.getElementById('std-details').getElementsByTagName('tbody')[0];
    const newRow = table.insertRow();

    newRow.innerHTML = `
    <td>${username}</td>
    <td>${age}</td>
    <td>${gender}</td>
    <td>${course}</td>
    <td>${email}</td>
    <td><button class="delete-btn">Delete</button></td>
`;

    document.getElementById('studentForm').reset();
    // document.querySelector('input[name="gender"][value="Male"]').checked = true;


    newRow.querySelector(".delete-btn").addEventListener('click', function () {
        table.deleteRow(newRow.rowIndex - 1);
    });
});