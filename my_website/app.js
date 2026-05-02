// Global State
let users = [
  { id: '1001', name: 'Alice Smith', role: 'Employee' },
  { id: '2005', name: 'Bob Johnson', role: 'Student' }
];
let attendanceLog = [];

// DOM Elements
const pages = document.querySelectorAll(".page");
const logList = document.getElementById("logList");
const userList = document.getElementById("userList");
const userIDInput = document.getElementById("userIDInput");
const popup = document.getElementById("popup");
const popupMsg = document.getElementById("popupMessage");
const totalUsersDisplay = document.getElementById("totalUsers");
const checkedInCountDisplay = document.getElementById("checkedInCount");

// --- Helper Functions ---

/** Gets the current time in HH:MM:SS format */
function getCurrentTime() {
    return new Date().toTimeString().slice(0, 8);
}

/** Renders the list of registered users */
function renderUsers() {
    userList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement("li");
        li.textContent = `ID: ${user.id} | Name: ${user.name} (${user.role})`;
        userList.appendChild(li);
    });
    totalUsersDisplay.textContent = users.length;
}

/** Renders the attendance log for today */
function renderLog() {
    logList.innerHTML = '';
    const today = new Date().toDateString();
    const todayLog = attendanceLog.filter(log => new Date(log.timestamp).toDateString() === today);

    let checkedInUsers = 0;
    todayLog.forEach(log => {
        const li = document.createElement("li");
        li.textContent = `[${log.time}] ${log.name} (ID: ${log.id}) - **${log.type}**`;
        logList.appendChild(li);

        // Simple check-in count logic
        if (log.type === 'Clock In') {
            checkedInUsers++;
        } else if (log.type === 'Clock Out') {
            checkedInUsers--;
        }
    });

    // Update Dashboard Count
    // This is a basic counter. A real system would track open sessions.
    checkedInCountDisplay.textContent = Math.max(0, checkedInUsers);
}

/** Shows a status popup */
function showStatusPopup(message) {
    popupMsg.innerHTML = message;
    popup.style.display = "flex";
}


// --- Event Listeners ---

// 1. Page navigation (from sidebar)
document.querySelectorAll(".menu-link").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.page;
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(target).classList.add("active");
    document.getElementById("sideMenu").classList.remove("active");
  });
});

// 2. Sidebar toggle
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sideMenu").classList.toggle("active");
});

// 3. Dark mode toggle
const darkToggle = document.getElementById("darkModeToggle");
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  darkToggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// 4. Close Popup
document.getElementById("closePopup").addEventListener("click", () => {
  popup.style.display = "none";
});

// 5. User Clock In
document.getElementById("checkInBtn").addEventListener("click", () => {
    const id = userIDInput.value.trim();
    const user = users.find(u => u.id === id);

    if (!user) {
        showStatusPopup(`❌ Error: User ID **${id}** not found.`);
        return;
    }

    const time = getCurrentTime();
    const logEntry = {
        id: id,
        name: user.name,
        type: "Clock In",
        time: time,
        timestamp: new Date().toISOString()
    };
    attendanceLog.push(logEntry);
    showStatusPopup(`✅ Success: **${user.name}** Clocked IN at ${time}`);
    renderLog();
    userIDInput.value = ''; // Clear input
});

// 6. User Clock Out
document.getElementById("checkOutBtn").addEventListener("click", () => {
    const id = userIDInput.value.trim();
    const user = users.find(u => u.id === id);

    if (!user) {
        showStatusPopup(`❌ Error: User ID **${id}** not found.`);
        return;
    }

    const time = getCurrentTime();
    const logEntry = {
        id: id,
        name: user.name,
        type: "Clock Out",
        time: time,
        timestamp: new Date().toISOString()
    };
    attendanceLog.push(logEntry);
    showStatusPopup(`🚪 Success: **${user.name}** Clocked OUT at ${time}`);
    renderLog();
    userIDInput.value = ''; // Clear input
});

// 7. Add New User
document.getElementById("addUserBtn").addEventListener("click", () => {
    const id = document.getElementById("newUserID").value.trim();
    const name = document.getElementById("newUserName").value.trim();
    const role = document.getElementById("userRoleSelect").value;

    if (!id || !name) {
        showStatusPopup("⚠️ Please enter both ID and Name.");
        return;
    }

    if (users.find(u => u.id === id)) {
        showStatusPopup(`❌ User ID **${id}** already exists.`);
        return;
    }

    users.push({ id, name, role });
    showStatusPopup(`👥 New User **${name}** (${role}) added.`);
    renderUsers();

    // Clear inputs
    document.getElementById("newUserID").value = '';
    document.getElementById("newUserName").value = '';
});

// 8. Generate Report (Placeholder)
document.getElementById("generateReport").addEventListener("click", () => {
    const reportType = document.getElementById("reportType").value;
    const reportResults = document.getElementById("reportResults");

    // Placeholder for actual report generation logic
    reportResults.innerHTML = `<li>Generating **${reportType}** report...</li>`;

    // Simulate report data
    setTimeout(() => {
        reportResults.innerHTML += `<li>- Total Entries: ${attendanceLog.length}</li>`;
        reportResults.innerHTML += `<li>- Users Present Today: ${checkedInCountDisplay.textContent}</li>`;
        reportResults.innerHTML += `<li>- Report Generation Complete.</li>`;
        showStatusPopup(`📊 ${reportType} Report Generated!`);
    }, 500);
});


// 9. Login / Profile handling (Kept similar to original)
const loginForm = document.getElementById("loginForm");
const loginBtn = document.getElementById("loginBtn");
const profileBtn = document.getElementById("profileBtn");

loginBtn.addEventListener("click", () => {
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById("login").classList.add("active");
});

loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  profileBtn.style.display = "inline";
  loginBtn.style.display = "none";
  document.getElementById("profileDetails").textContent = `Logged in as Admin: ${email}`;
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById("profile").classList.add("active");
  showStatusPopup(`🔑 Admin Login Successful!`);
});

profileBtn.addEventListener("click", () => {
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById("profile").classList.add("active");
});

// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
    renderUsers(); // Populate initial user list
    renderLog(); // Start with an empty/initial log
});