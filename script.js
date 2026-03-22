// Load data on startup
let teachers = JSON.parse(localStorage.getItem('teachers')) || [];
renderTable(teachers);

function saveTeacher() {
    const teacher = {
        id: Date.now(),
        name: document.getElementById('fullName').value,
        apptDate: document.getElementById('firstAppointment').value,
        subject: document.getElementById('subject').value,
        dob: document.getElementById('dob').value,
        contact: document.getElementById('contact').value
    };

    teachers.push(teacher);
    localStorage.setItem('teachers', JSON.stringify(teachers));
    renderTable(teachers);
    clearForm();
}

function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
    
    data.forEach(t => {
        tbody.innerHTML += `
            <tr>
                <td>${t.name}</td>
                <td>${t.apptDate}</td>
                <td>${t.subject}</td>
                <td>${t.dob}</td>
                <td>${t.contact}</td>
                <td>
                    <button onclick="deleteTeacher(${t.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function searchTable() {
    const val = document.getElementById('searchInput').value.toLowerCase();
    const filtered = teachers.filter(t => t.name.toLowerCase().includes(val));
    renderTable(filtered);
}

function printToPDF() {
    window.print(); // Simplest way to "Print to PDF" using browser drivers
}

function deleteTeacher(id) {
    teachers = teachers.filter(t => t.id !== id);
    localStorage.setItem('teachers', JSON.stringify(teachers));
    renderTable(teachers);
}

function clearForm() {
    document.querySelectorAll('input').forEach(input => input.value = '');
}

function downloadCSV() {
    if (teachers.length === 0) {
        alert("No data available to download!");
        return;
    }

    // 1. Define the headers for the CSV file
    const headers = ["Full Name", "Appointment Date", "Subject", "DOB", "Contact No"];
   
    // 2. Convert teacher data into CSV rows
    const rows = teachers.map(t => [
        `"${t.name}"`,
        `"${t.apptDate}"`,
        `"${t.subject}"`,
        `"${t.dob}"`,
        `"${t.contact}"`
    ]);

    // 3. Combine headers and rows
    let csvContent = "data:text/csv;charset=utf-8,"
        + headers.join(",") + "\n"
        + rows.map(e => e.join(",")).join("\n");

    // 4. Create a hidden link and trigger the download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "teachers_database.csv");
    document.body.appendChild(link);

    link.click(); // This starts the download
    document.body.removeChild(link); // Clean up
}

let editId = null; // This tells us if we are editing (not null) or saving new (null)

// Modified Save function
function saveTeacher() {
    const name = document.getElementById('fullName').value;
    if (!name) { alert("Please enter a name"); return; }

    const teacherData = {
        id: editId ? editId : Date.now(), // Use existing ID if editing
        name: name,
        apptDate: document.getElementById('firstAppointment').value,
        subject: document.getElementById('subject').value,
        dob: document.getElementById('dob').value,
        contact: document.getElementById('contact').value
    };

    if (editId) {
        // Update existing: Find index and replace
        const index = teachers.findIndex(t => t.id === editId);
        teachers[index] = teacherData;
        editId = null; // Reset edit mode
        document.querySelector('.btn-save').innerText = "Save Record";
    } else {
        // Add new
        teachers.push(teacherData);
    }

    localStorage.setItem('teachers', JSON.stringify(teachers));
    renderTable(teachers);
    clearForm();
}

// Function to pull data into the form
function editTeacher(id) {
    const teacher = teachers.find(t => t.id === id);
    if (teacher) {
        document.getElementById('fullName').value = teacher.name;
        document.getElementById('firstAppointment').value = teacher.apptDate;
        document.getElementById('subject').value = teacher.subject;
        document.getElementById('dob').value = teacher.dob;
        document.getElementById('contact').value = teacher.contact;

        editId = id; // Set the global ID
        document.querySelector('.btn-save').innerText = "Update Record"; // Change button text
        window.scrollTo(0, 0); // Scroll up to the form
    }
}

// Update Render Table to include Edit button
function renderTable(data) {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
   
    data.forEach(t => {
        tbody.innerHTML += `
            <tr>
                <td>${t.name}</td>
                <td>${t.apptDate}</td>
                <td>${t.subject}</td>
                <td>${t.dob}</td>
                <td>${t.contact}</td>
                <td>
                    <button class="btn-edit" onclick="editTeacher(${t.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteTeacher(${t.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

