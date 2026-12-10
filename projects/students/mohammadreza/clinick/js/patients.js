
const patientForm = document.getElementById("patientForm");
const patientList = document.getElementById("patientList");
const searchInput = document.getElementById("search");
const cancelEdit = document.getElementById("cancelEdit");

let patients = [];
let editingId = null;

async function loadPatients() {
  try {
    patients = await getData("patients");
    renderPatients();
  } catch (error) {
    showError(error);
  }
}

function renderPatients() {
  const keyword = searchInput.value.trim().toLowerCase();

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(keyword) ||
    p.phone.includes(keyword)
  );

  if (!filtered.length) {
    patientList.innerHTML =
      '<tr><td colspan="5" class="empty">بیماری یافت نشد</td></tr>';
    return;
  }

  patientList.innerHTML = filtered.map(p => `
    <tr>
      <td>${escapeHTML(p.name)}</td>
      <td>${escapeHTML(p.phone)}</td>
      <td>${p.age}</td>
      <td>${escapeHTML(p.gender)}</td>
      <td>
        <div class="actions">
          <button class="btn btn-edit" data-edit="${p.id}">ویرایش</button>
          <button class="btn btn-danger" data-delete="${p.id}">حذف</button>
        </div>
      </td>
    </tr>
  `).join("");
}

patientForm.addEventListener("submit", async e => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    age: Number(document.getElementById("age").value),
    gender: document.getElementById("gender").value
  };

  if (!data.name || !/^09\d{9}$/.test(data.phone) ||
      !Number.isInteger(data.age) ||
      data.age < 0 || data.age > 120 || !data.gender) {
    alert("اطلاعات واردشده معتبر نیست.");
    return;
  }

  try {
    if (editingId) {
      await updateData("patients", editingId, data);
      alert("اطلاعات بیمار ویرایش شد.");
    } else {
      await addData("patients", data);
      alert("بیمار ثبت شد.");
    }

    patientForm.reset();
    editingId = null;
    cancelEdit.hidden = true;
    document.getElementById("formTitle").textContent =
      "ثبت بیمار جدید";

    await loadPatients();

  } catch (error) {
    showError(error);
  }
});

patientList.addEventListener("click", async e => {
  const editButton = e.target.closest("[data-edit]");
  const deleteButton = e.target.closest("[data-delete]");

  if (editButton) {
    const patient = patients.find(p => p.id == editButton.dataset.edit);
    if (!patient) return;

    editingId = patient.id;

    document.getElementById("name").value = patient.name;
    document.getElementById("phone").value = patient.phone;
    document.getElementById("age").value = patient.age;
    document.getElementById("gender").value = patient.gender;

    document.getElementById("formTitle").textContent =
      "ویرایش اطلاعات بیمار";
    cancelEdit.hidden = false;
  }

  if (deleteButton) {
    const id = deleteButton.dataset.delete;

    const appointments = await getData("appointments");

    if (appointments.some(a => a.patientId == id)) {
      alert("این بیمار دارای نوبت ثبت‌شده است. ابتدا نوبت‌های او را مدیریت کنید.");
      return;
    }

    if (confirm("آیا از حذف بیمار مطمئن هستید؟")) {
      try {
        await deleteData("patients", id);
        await loadPatients();
      } catch (error) {
        showError(error);
      }
    }
  }
});

cancelEdit.addEventListener("click", () => {
  patientForm.reset();
  editingId = null;
  cancelEdit.hidden = true;
  document.getElementById("formTitle").textContent =
    "ثبت بیمار جدید";
});

searchInput.addEventListener("input", renderPatients);

loadPatients();
