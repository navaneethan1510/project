
let cows = JSON.parse(localStorage.getItem("cowRecords")) || [];
let editIndex = -1;

const form = document.getElementById("cowForm");

function saveData() {
    localStorage.setItem("cowRecords", JSON.stringify(cows));
}

// ADD OR UPDATE COW
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let cow = {
        id: document.getElementById("cowId").value.trim(),
        aiDate: document.getElementById("aiDate").value,
        aiTime: document.getElementById("aiTime").value,
        birthDate: document.getElementById("birthDate").value,
        calf: document.getElementById("calfDetails").value.trim()
    };

    if (!cow.id) {
        alert("Enter Cow ID");
        return;
    }

    let duplicate = cows.some((c, i) =>
        c.id.toLowerCase() === cow.id.toLowerCase()
        && i !== editIndex
    );

    if (duplicate) {
        alert("This Cow ID already exists!");
        return;
    }

    if (editIndex === -1) {
        cows.push(cow);
        alert("Cow record added successfully!");
    } else {
        cows[editIndex] = cow;
        editIndex = -1;
        document.getElementById("saveBtn").innerText =
            "Add Cow Record";
        alert("Cow record updated successfully!");
    }

    saveData();
    form.reset();
    displayCows();
});

// DISPLAY COW RECORDS
function displayCows() {

    let table = document.getElementById("cowTable");
    let search = document.getElementById("search")
                    .value.toLowerCase();

    table.innerHTML = "";

    cows.forEach((cow, index) => {

        if (!cow.id.toLowerCase().includes(search)) {
            return;
        }

        let row = document.createElement("tr");

        let values = [
            cow.id,
            cow.aiDate || "-",
            cow.aiTime || "-",
            cow.birthDate || "-",
            cow.calf || "-"
        ];

        values.forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editCow(index);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteCow(index);

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);
        table.appendChild(row);
    });

    updateDashboard();
}

// EDIT COW
function editCow(index) {

    let cow = cows[index];

    document.getElementById("cowId").value = cow.id;
    document.getElementById("aiDate").value = cow.aiDate;
    document.getElementById("aiTime").value = cow.aiTime;
    document.getElementById("birthDate").value = cow.birthDate;
    document.getElementById("calfDetails").value = cow.calf;

    editIndex = index;

    document.getElementById("saveBtn").innerText =
        "Update Cow Record";

    window.scrollTo(0, 0);
}

// DELETE COW
function deleteCow(index) {

    if (confirm("Are you sure you want to delete this record?")) {

        cows.splice(index, 1);

        saveData();
        displayCows();

        alert("Record deleted!");
    }
}

// UPDATE DASHBOARD
function updateDashboard() {

    document.getElementById("totalCows").innerText =
        cows.length;

    document.getElementById("totalAI").innerText =
        cows.filter(cow => cow.aiDate).length;

    document.getElementById("totalBirths").innerText =
        cows.filter(cow => cow.birthDate).length;
}

// INITIAL DISPLAY
displayCows();
