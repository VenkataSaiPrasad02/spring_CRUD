const BASE_URL = "http://localhost:8080";
let currentStudents = [];
// -----------------------------
// MESSAGE BOX
// -----------------------------
function showMessage(message, isError = false) {
    const messageBox = document.getElementById("messageBox");
    messageBox.innerText = message;
    messageBox.style.color = isError ? "red" : "green";
}

// -----------------------------
// TOKEN HELPERS
// -----------------------------
function saveToken(token) {
    localStorage.setItem("jwtToken", token);
}

function getToken() {
    return localStorage.getItem("jwtToken");
}

function clearToken() {
    localStorage.removeItem("jwtToken");
}

function getAuthHeader() {
    const token = getToken();

    if (!token) {
        showMessage("Please login first.", true);
        return null;
    }

    return {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
    };
}

// -----------------------------
// FORM HELPERS
// -----------------------------
function getStudentFormData() {
    return {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        course: document.getElementById("course").value.trim(),
        city: document.getElementById("city").value.trim(),
        dob: document.getElementById("dob").value || null,
        gender: document.getElementById("gender").value.trim(),
        address: document.getElementById("address").value.trim()
    };
}

function fillStudentForm(student) {
    const studentId = document.getElementById("studentId");
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const course = document.getElementById("course");
    const city = document.getElementById("city");
    const formTitle = document.getElementById("studentFormTitle");
    const submitBtn = document.getElementById("studentSubmitBtn");

    if (studentId) studentId.value = student.id || "";
    if (name) name.value = student.name || "";
    if (email) email.value = student.email || "";
    if (phone) phone.value = student.phone || "";
    if (course) course.value = student.course || "";
    if (city) city.value = student.city || "";

    if (formTitle) formTitle.innerText = "Edit Student";
    if (submitBtn) submitBtn.innerText = "Update Student";
}

function resetStudentForm() {
    document.getElementById("studentForm").reset();
    document.getElementById("studentId").value = "";
    document.getElementById("studentFormTitle").innerText = "Add Student";
    document.getElementById("studentSubmitBtn").innerText = "Add Student";
}

// -----------------------------
// COMMON RESPONSE HANDLER
// -----------------------------
async function parseResponse(response) {
    const text = await response.text();

    if (!text) {
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        return null;
    }

    let data;
    try {
        data = JSON.parse(text);
    } catch (error) {
        throw new Error("Invalid JSON response from server");
    }

    if (!response.ok) {
        throw new Error(data.message || data.error || `Request failed with status ${response.status}`);
    }

    return data;
}

// -----------------------------
// REGISTER
// -----------------------------
document.getElementById("registerForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const userData = {
        username: document.getElementById("registerUsername").value.trim(),
        password: document.getElementById("registerPassword").value.trim()
    };

    try {
        const response = await fetch(`${BASE_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const text = await response.text();

        if (!response.ok) {
            throw new Error(text || "Registration failed");
        }

        showMessage(text || "Registered successfully");
        document.getElementById("registerForm").reset();
    } catch (error) {
        console.error("Register error:", error);
        showMessage(error.message || "Registration failed", true);
    }
});

// -----------------------------
// LOGIN
// -----------------------------
document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const loginData = {
        username: document.getElementById("loginUsername").value.trim(),
        password: document.getElementById("loginPassword").value.trim()
    };

    try {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginData)
        });

        const data = await parseResponse(response);

        let token = null;
        let role = null;

        if (data.token) {
            token = data.token;
            role = data.role;
        } else if (data.data && data.data.token) {
            token = data.data.token;
            role = data.data.role;
        }

        if (!token) {
            throw new Error("Token not found in login response");
        }

        // clear old values first
        localStorage.removeItem("jwtToken");
        localStorage.removeItem("userRole");

        // save new values
        localStorage.setItem("jwtToken", token);
        localStorage.setItem("userRole", (role || "USER").trim());

        console.log("Login response:", data);
        console.log("Saved role:", localStorage.getItem("userRole"));

        showMessage("Login successful.");
        document.getElementById("loginForm").reset();

        getAllStudents();
    } catch (error) {
        console.error("Login error:", error);
        showMessage(error.message || "Login failed", true);
    }
});

// -----------------------------
// TOKEN INFO logout
// -----------------------------
function showSavedToken() {
    const token = getToken();

    if (token) {
        console.log("Saved token:", token);
        showMessage("Token found. Check console.");
    } else {
        showMessage("No token found. Please login first.", true);
    }
}

function logoutUser() {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("userRole");
    resetStudentForm();
    document.getElementById("studentsList").innerHTML = "";
    showMessage("Logged out successfully.");
}

// -----------------------------
// GET ALL STUDENTS
// -----------------------------
async function getAllStudents() {
    const headers = getAuthHeader();
    if (!headers) return;

    try {
        const response = await fetch(`${BASE_URL}/students`, {
            method: "GET",
            headers: headers
        });

        const data = await parseResponse(response);
        const students = data.data || data || [];

        currentStudents = students;
        renderStudents(students);
        showMessage("Students loaded successfully");
    } catch (error) {
        console.error("Get students error:", error);
        showMessage(error.message || "Failed to load students", true);
    }
}

// -----------------------------
// ADD / UPDATE STUDENT
// -----------------------------
document.getElementById("studentForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const headers = getAuthHeader();
    if (!headers) return;

    const studentId = document.getElementById("studentId").value.trim();
    const studentData = getStudentFormData();

    const isEdit = studentId !== "";
    const url = isEdit ? `${BASE_URL}/students/${studentId}` : `${BASE_URL}/students`;
    const method = isEdit ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: headers,
            body: JSON.stringify(studentData)
        });

        const data = await parseResponse(response);

        showMessage(data.message || (isEdit ? "Student updated successfully" : "Student added successfully"));
        resetStudentForm();
        getAllStudents();
    } catch (error) {
        console.error("Save student error:", error);
        showMessage(error.message || "Failed to save student", true);
    }
});

// -----------------------------
// EDIT STUDENT
// -----------------------------
function editStudent(id) {
     if (!isAdmin()) {
         showMessage("Only admin can edit students.", true);
         return;
     }

     const student = currentStudents.find(s => s.id === id);

     if (!student) {
         showMessage("Student not found for editing.", true);
         return;
     }

     fillStudentForm(student);
     showMessage("Student loaded into form for editing.");
 }

// -----------------------------
// DELETE STUDENT
// -----------------------------
async function deleteStudent(id) {
  if (!isAdmin()) {
        showMessage("Only admin can delete students.", true);
        return;
    }
    const headers = getAuthHeader();
    if (!headers) return;

    const confirmed = confirm("Are you sure you want to delete this student?");
    if (!confirmed) return;

    try {
        const response = await fetch(`${BASE_URL}/students/${id}`, {
            method: "DELETE",
            headers: headers
        });

        const data = await parseResponse(response);

        showMessage(data.message || "Student deleted successfully");
        getAllStudents();
    } catch (error) {
        console.error("Delete student error:", error);
        showMessage(error.message || "Failed to delete student", true);
    }
}
const admin = isAdmin();

// -----------------------------
// RENDER STUDENTS
// -----------------------------
 function renderStudents(students) {
     const container = document.getElementById("studentsList");
     const admin = isAdmin();

     if (!students || students.length === 0) {
         container.innerHTML = "<p>No students found</p>";
         return;
     }

     let html = `
         <table border="1" cell padding="10">
             <tr>
                 <th>ID</th>
                 <th>Reg No</th>
                 <th>Name</th>
                 <th>Email</th>
                 <th>Phone</th>
                 <th>Course</th>
                 <th>City</th>
                 <th>Status</th>
                 ${admin ? "<th>Actions</th>" : ""}
             </tr>
     `;

     students.forEach(student => {
         html += `
             <tr>
                 <td>${student.id ?? ""}</td>
                 <td>${student.registrationNumber ?? ""}</td>
                 <td>${student.name ?? ""}</td>
                 <td>${student.email ?? ""}</td>
                 <td>${student.phone ?? ""}</td>
                 <td>${student.course ?? ""}</td>
                 <td>${student.city ?? ""}</td>
                 <td class="${student.status === 'ACTIVE' ? 'status-active' : 'status-inactive'}">
                     ${student.status ?? ""}
                 </td>
                 ${admin ? `
                     <td>
                         <button type="button" class="edit" onclick="editStudent(${student.id})">Edit</button>
                         <button type="button" class="delete" onclick="deleteStudent(${student.id})">Delete</button>
                     </td>
                 ` : ""}
             </tr>
         `;
     });

     html += `</table>`;
     container.innerHTML = html;
 }

// -----------------------------
// AUTO LOAD ON PAGE OPEN
// -----------------------------
window.onload = function () {
    const token = getToken();
    if (token) {
        getAllStudents();
    }
};

function getUserRole() {
    return (localStorage.getItem("userRole") || "").trim();
}

function isAdmin() {
    const role = getUserRole();
    return role === "ADMIN" || role === "ROLE_ADMIN";
}