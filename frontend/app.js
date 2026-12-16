const staffList = document.getElementById("staffList");
const searchInput = document.getElementById("searchInput");
const staffCount = document.getElementById("staffCount");
const welcome = document.getElementById("welcome");
const timetableView = document.getElementById("timetableView");
const timetableBody = document.getElementById("timetableBody");

let staffMembers = [];
let selectedId = null;

async function loadStaff() {
  try {
    const response = await fetch("/api/staff");
    if (!response.ok) throw new Error("Could not load staff");
    staffMembers = await response.json();
    staffCount.textContent = staffMembers.length;
    renderStaff(staffMembers);
  } catch (error) {
    staffList.innerHTML = `<p class="muted">Unable to load staff. Please refresh the page.</p>`;
  }
}

function renderStaff(items) {
  staffList.innerHTML = "";
  if (!items.length) {
    staffList.innerHTML = `<p class="muted">No staff members found.</p>`;
    return;
  }
  items.forEach((person) => {
    const button = document.createElement("button");
    button.className = `staff-item ${person.id === selectedId ? "active" : ""}`;
    button.innerHTML = `<span class="avatar">${person.name.split(" ").map(x => x[0]).slice(0,2).join("")}</span>
      <span><span class="staff-name">${person.name}</span><br><span class="staff-dept">${person.department}</span></span>`;
    button.addEventListener("click", () => selectStaff(person.id));
    staffList.appendChild(button);
  });
}

async function selectStaff(id) {
  try {
    const response = await fetch(`/api/staff/${id}/timetable`);
    if (!response.ok) throw new Error("Staff timetable not found");
    const person = await response.json();
    selectedId = id;
    renderStaff(filteredStaff());
    document.getElementById("staffName").textContent = person.name;
    document.getElementById("staffMeta").textContent = `${person.role} · ${person.department} · ${person.id}`;
    renderTimetable(person.timetable);
    welcome.hidden = true;
    timetableView.hidden = false;
  } catch (error) {
    alert("Unable to load this timetable. Please try again.");
  }
}

function renderTimetable(days) {
  timetableBody.innerHTML = "";
  days.forEach((day) => {
    const row = document.createElement("tr");
    const dayCell = document.createElement("td");
    dayCell.textContent = day.day;
    row.appendChild(dayCell);
    day.periods.forEach((period) => {
      const cell = document.createElement("td");
      const slot = document.createElement("span");
      slot.className = `slot ${period === "Free" ? "free" : period === "Lunch" ? "lunch" : ""}`;
      slot.textContent = period;
      cell.appendChild(slot);
      row.appendChild(cell);
    });
    timetableBody.appendChild(row);
  });
}

function filteredStaff() {
  const term = searchInput.value.toLowerCase().trim();
  return staffMembers.filter(person =>
    `${person.name} ${person.department} ${person.role}`.toLowerCase().includes(term)
  );
}

searchInput.addEventListener("input", () => renderStaff(filteredStaff()));
loadStaff();
