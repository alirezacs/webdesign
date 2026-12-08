
const appointmentForm = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");
const patientSelect = document.getElementById("patientId");
const doctorSelect = document.getElementById("doctorId");
const searchInput = document.getElementById("search");

let patients = [];
let doctors = [];
let appointments = [];

async function loadAppointments() {
  try {
    [patients, doctors, appointments] = await Promise.all([
      getData("patients"),
      getData("doctors"),
      getData("appointments")
    ]);

    fillSelects();
    renderAppointments();

  } catch (error) {
    showError(error);
  }
}

function fillSelects() {
  patientSelect.innerHTML =
    '<option value="">انتخاب بیمار</option>' +
    patients.map(p =>
      `<option value="${p.id}">${escapeHTML(p.name)}</option>`
    ).join("");

  doctorSelect.innerHTML =
    '<option value="">انتخاب پزشک</option>' +
    doctors.map(d =>
      `<option value="${d.id}">${escapeHTML(d.name)} - ${escapeHTML(d.specialty)}</option>`
    ).join("");
}

function getBadge(status) {
  const classes = {
    "تأیید شده": "badge-success",
    "در انتظار": "badge-warning",
    "لغو شده": "badge-danger"
  };

  return `<span class="badge ${classes[status] || ""}">
    ${escapeHTML(status)}
  </span>`;
}

function renderAppointments() {
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = appointments.filter(a => {
    const patient = patients.find(p => p.id == a.patientId);
    const doctor = doctors.find(d => d.id == a.doctorId);

    return (
      (patient?.name || "").toLowerCase().includes(keyword) ||
      (doctor?.name || "").toLowerCase().includes(keyword) ||
      a.date.includes(keyword)
    );
  });

  if (!filtered.length) {
    appointmentList.innerHTML =
      '<tr><td colspan="6" class="empty">نوبتی یافت نشد</td></tr>';
    return;
  }

  appointmentList.innerHTML = filtered
    .sort((a, b) =>
      (a.date + a.time).localeCompare(b.date + b.time)
    )
    .map(a => {
      const patient = patients.find(p => p.id == a.patientId);
      const doctor = doctors.find(d => d.id == a.doctorId);

      return `
        <tr>
          <td>${patient ? escapeHTML(patient.name) : "نامشخص"}</td>
          <td>${doctor ? escapeHTML(doctor.name) : "نامشخص"}</td>
          <td>${escapeHTML(a.date)}</td>
          <td>${escapeHTML(a.time)}</td>
          <td>
            <select class="status-select" data-status="${a.id}">
              <option value="در انتظار" ${a.status === "در انتظار" ? "selected" : ""}>در انتظار</option>
              <option value="تأیید شده" ${a.status === "تأیید شده" ? "selected" : ""}>تأیید شده</option>
              <option value="لغو شده" ${a.status === "لغو شده" ? "selected" : ""}>لغو شده</option>
            </select>
          </td>
          <td>
            <button class="btn btn-danger" data-delete="${a.id}">
              حذف
            </button>
          </td>
        </tr>
      `;
    }).join("");
}

appointmentForm.addEventListener("submit", async e => {
  e.preventDefault();

  const data = {
    patientId: patientSelect.value,
    doctorId: doctorSelect.value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    status: "در انتظار",
    description: document.getElementById("description").value.trim()
  };

  if (!data.patientId || !data.doctorId ||
      !data.date || !data.time) {
    alert("لطفاً تمام فیلدهای ضروری را تکمیل کنید.");
    return;
  }

  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().slice(0, 10);

  if (data.date < localToday) {
    alert("امکان ثبت نوبت در تاریخ گذشته وجود ندارد.");
    return;
  }

  const duplicate = appointments.some(a =>
    a.doctorId == data.doctorId &&
    a.date === data.date &&
    a.time === data.time &&
    a.status !== "لغو شده"
  );

  if (duplicate) {
    alert("این ساعت برای پزشک انتخاب‌شده قبلاً رزرو شده است.");
    return;
  }

  try {
    await addData("appointments", data);
    alert("نوبت با موفقیت ثبت شد.");
    appointmentForm.reset();
    await loadAppointments();
  } catch (error) {
    showError(error);
  }
});

appointmentList.addEventListener("change", async e => {
  const select = e.target.closest("[data-status]");
  if (!select) return;

  const id = select.dataset.status;
  const status = select.value;

  try {
    await updateData("appointments", id, { status });
    await loadAppointments();
  } catch (error) {
    showError(error);
  }
});

appointmentList.addEventListener("click", async e => {
  const button = e.target.closest("[data-delete]");
  if (!button) return;

  const id = button.dataset.delete;

  if (confirm("آیا از حذف این نوبت مطمئن هستید؟")) {
    try {
      await deleteData("appointments", id);
      await loadAppointments();
    } catch (error) {
      showError(error);
    }
  }
});

searchInput.addEventListener("input", renderAppointments);

loadAppointments();
