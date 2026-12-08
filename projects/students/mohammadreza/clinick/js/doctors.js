
const doctorForm = document.getElementById("doctorForm");
const doctorList = document.getElementById("doctorList");
const search = document.getElementById("search");
const cancelEdit = document.getElementById("cancelEdit");

let doctors = [];
let editingId = null;

async function loadDoctors() {
  try {
    doctors = await getData("doctors");
    renderDoctors();
  } catch (error) {
    showError(error);
  }
}

function renderDoctors() {
  const keyword = search.value.trim().toLowerCase();

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(keyword) ||
    d.specialty.toLowerCase().includes(keyword) ||
    d.phone.includes(keyword)
  );

  if (!filtered.length) {
    doctorList.innerHTML =
      '<tr><td colspan="5" class="empty">پزشکی یافت نشد</td></tr>';
    return;
  }

  doctorList.innerHTML = filtered.map(d => `
    <tr>
      <td>${escapeHTML(d.name)}</td>
      <td>${escapeHTML(d.specialty)}</td>
      <td>${escapeHTML(d.phone)}</td>
      <td>${d.experience} سال</td>
      <td>
        <div class="actions">
          <button class="btn btn-edit" data-edit="${d.id}">ویرایش</button>
          <button class="btn btn-danger" data-delete="${d.id}">حذف</button>
        </div>
      </td>
    </tr>
  `).join("");
}

doctorForm.addEventListener("submit", async e => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    specialty: document.getElementById("specialty").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    experience: Number(document.getElementById("experience").value)
  };

  if (!data.name || !data.specialty ||
      !/^09\d{9}$/.test(data.phone) ||
      !Number.isInteger(data.experience) ||
      data.experience < 0 || data.experience > 80) {
    alert("لطفاً اطلاعات را به‌درستی وارد کنید.");
    return;
  }

  try {
    if (editingId) {
      await updateData("doctors", editingId, data);
      alert("اطلاعات پزشک ویرایش شد.");
    } else {
      await addData("doctors", data);
      alert("پزشک با موفقیت ثبت شد.");
    }

    doctorForm.reset();
    editingId = null;
    document.getElementById("formTitle").textContent =
      "افزودن پزشک جدید";
    cancelEdit.hidden = true;
    await loadDoctors();

  } catch (error) {
    showError(error);
  }
});

doctorList.addEventListener("click", async e => {
  const editButton = e.target.closest("[data-edit]");
  const deleteButton = e.target.closest("[data-delete]");

  if (editButton) {
    const doctor = doctors.find(d => d.id == editButton.dataset.edit);
    if (!doctor) return;

    editingId = doctor.id;

    document.getElementById("name").value = doctor.name;
    document.getElementById("specialty").value = doctor.specialty;
    document.getElementById("phone").value = doctor.phone;
    document.getElementById("experience").value = doctor.experience;

    document.getElementById("formTitle").textContent =
      "ویرایش اطلاعات پزشک";
    cancelEdit.hidden = false;
  }

  if (deleteButton) {
    const id = deleteButton.dataset.delete;

    const appointments = await getData("appointments");

    if (appointments.some(a => a.doctorId == id)) {
      alert("این پزشک دارای نوبت ثبت‌شده است. ابتدا نوبت‌های او را مدیریت کنید.");
      return;
    }

    if (confirm("آیا از حذف این پزشک مطمئن هستید؟")) {
      try {
        await deleteData("doctors", id);
        await loadDoctors();
      } catch (error) {
        showError(error);
      }
    }
  }
});

cancelEdit.addEventListener("click", () => {
  doctorForm.reset();
  editingId = null;
  document.getElementById("formTitle").textContent =
    "افزودن پزشک جدید";
  cancelEdit.hidden = true;
});

search.addEventListener("input", renderDoctors);

loadDoctors();
