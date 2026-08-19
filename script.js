const STORAGE_KEY = "attendanceRegister.records.v1";

class AttendanceRegister {
  constructor(storageKey) {
    this.storageKey = storageKey;
    this.records = this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Could not load attendance data:", error);
      return [];
    }
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.records));
  }

  addStudent(name) {
    const cleanName = name.trim().replace(/\s+/g, " ");
    if (!cleanName) throw new Error("Student name cannot be empty.");

    const duplicate = this.records.some(
      record => record.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (duplicate) throw new Error("A student with that name already exists.");

    this.records.push({
      id: Date.now().toString(),
      name: cleanName,
      status: "Absent"
    });
    this.save();
  }

  updateRecord(id, name, status) {
    const cleanName = name.trim().replace(/\s+/g, " ");
    if (!cleanName) throw new Error("Student name cannot be empty.");

    const duplicate = this.records.some(
      record => record.id !== id && record.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (duplicate) throw new Error("Another student already has that name.");

    const record = this.records.find(item => item.id === id);
    if (!record) throw new Error("Attendance record was not found.");

    record.name = cleanName;
    record.status = status === "Present" ? "Present" : "Absent";
    this.save();
  }

  toggleStatus(id) {
    const record = this.records.find(item => item.id === id);
    if (!record) return;
    record.status = record.status === "Present" ? "Absent" : "Present";
    this.save();
  }

  deleteRecord(id) {
    this.records = this.records.filter(record => record.id !== id);
    this.save();
  }

  clearAll() {
    this.records = [];
    this.save();
  }

  search(term) {
    const query = term.trim().toLowerCase();
    if (!query) return [...this.records];
    return this.records.filter(record => record.name.toLowerCase().includes(query));
  }

  getCounts() {
    let present = 0;
    let absent = 0;

    for (const record of this.records) {
      if (record.status === "Present") present++;
      else absent++;
    }

    return { total: this.records.length, present, absent };
  }
}

const register = new AttendanceRegister(STORAGE_KEY);
const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const formMessage = document.getElementById("formMessage");
const searchInput = document.getElementById("searchInput");
const attendanceBody = document.getElementById("attendanceBody");
const emptyState = document.getElementById("emptyState");
const resultLabel = document.getElementById("resultLabel");
const toast = document.getElementById("toast");
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");
const editId = document.getElementById("editId");
const editName = document.getElementById("editName");
const editStatus = document.getElementById("editStatus");
const editMessage = document.getElementById("editMessage");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderStats() {
  const counts = register.getCounts();
  document.getElementById("totalStudents").textContent = counts.total;
  document.getElementById("totalPresent").textContent = counts.present;
  document.getElementById("totalAbsent").textContent = counts.absent;
  document.getElementById("attendanceRate").textContent = counts.total
    ? `${Math.round((counts.present / counts.total) * 100)}%`
    : "0%";
}

function renderTable() {
  const records = register.search(searchInput.value);
  attendanceBody.innerHTML = "";

  records.forEach((record, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td><strong>${escapeHtml(record.name)}</strong></td>
      <td>
        <button class="status-btn ${record.status.toLowerCase()}" data-action="toggle" data-id="${record.id}" type="button">
          ${record.status}
        </button>
      </td>
      <td>
        <div class="actions">
          <button class="action-btn" data-action="edit" data-id="${record.id}" type="button" aria-label="Edit ${escapeHtml(record.name)}">Edit</button>
          <button class="action-btn delete" data-action="delete" data-id="${record.id}" type="button" aria-label="Delete ${escapeHtml(record.name)}">Delete</button>
        </div>
      </td>
    `;
    attendanceBody.appendChild(row);
  });

  const total = register.records.length;
  resultLabel.textContent = searchInput.value.trim()
    ? `${records.length} of ${total} students`
    : `${total} student${total === 1 ? "" : "s"}`;

  emptyState.classList.toggle("hidden", records.length > 0);
  if (records.length === 0) {
    emptyState.querySelector("h3").textContent = total ? "No matching students" : "No students yet";
    emptyState.querySelector("p").textContent = total
      ? "Try another search term."
      : "Add a student above to start taking attendance.";
  }
}

function render() {
  renderStats();
  renderTable();
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function openEditModal(id) {
  const record = register.records.find(item => item.id === id);
  if (!record) return;
  editId.value = record.id;
  editName.value = record.name;
  editStatus.value = record.status;
  editMessage.textContent = "";
  editModal.classList.remove("hidden");
  editName.focus();
}

function closeEditModal() {
  editModal.classList.add("hidden");
}

studentForm.addEventListener("submit", event => {
  event.preventDefault();
  formMessage.textContent = "";

  try {
    register.addStudent(studentName.value);
    studentName.value = "";
    render();
    showToast("Student added successfully.");
    studentName.focus();
  } catch (error) {
    formMessage.textContent = error.message;
    studentName.focus();
  }
});

searchInput.addEventListener("input", renderTable);

attendanceBody.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;

  if (action === "toggle") {
    register.toggleStatus(id);
    render();
    showToast("Attendance status updated.");
  }

  if (action === "edit") openEditModal(id);

  if (action === "delete") {
    const record = register.records.find(item => item.id === id);
    if (record && confirm(`Delete ${record.name}'s attendance record?`)) {
      register.deleteRecord(id);
      render();
      showToast("Attendance record deleted.");
    }
  }
});

editForm.addEventListener("submit", event => {
  event.preventDefault();
  editMessage.textContent = "";

  try {
    register.updateRecord(editId.value, editName.value, editStatus.value);
    closeEditModal();
    render();
    showToast("Attendance record updated.");
  } catch (error) {
    editMessage.textContent = error.message;
  }
});

document.getElementById("closeModalBtn").addEventListener("click", closeEditModal);
document.getElementById("cancelEditBtn").addEventListener("click", closeEditModal);
editModal.addEventListener("click", event => {
  if (event.target === editModal) closeEditModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !editModal.classList.contains("hidden")) closeEditModal();
});

document.getElementById("clearAllBtn").addEventListener("click", () => {
  if (!register.records.length) {
    showToast("There are no records to clear.");
    return;
  }

  if (confirm("Clear all attendance records? This cannot be undone.")) {
    register.clearAll();
    searchInput.value = "";
    render();
    showToast("All attendance records cleared.");
  }
});

document.getElementById("exportBtn").addEventListener("click", () => {
  if (!register.records.length) {
    showToast("Add at least one student before exporting.");
    return;
  }

  const rows = [["Student Name", "Status"]];
  register.records.forEach(record => rows.push([record.name, record.status]));
  const csv = rows
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "attendance-register.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Attendance exported as CSV.");
});

const today = new Date();
document.getElementById("todayLabel").textContent = today.toLocaleDateString(undefined, {
  weekday: "long", year: "numeric", month: "short", day: "numeric"
});

render();
