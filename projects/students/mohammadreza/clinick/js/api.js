
const API_URL = "http://localhost:3000";

async function getData(resource) {
  const response = await fetch(`${API_URL}/${resource}`);
  if (!response.ok) throw new Error("خطا در دریافت اطلاعات");
  return response.json();
}

async function addData(resource, data) {
  const response = await fetch(`${API_URL}/${resource}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!response.ok) throw new Error("ثبت اطلاعات ناموفق بود");
  return response.json();
}

async function updateData(resource, id, data) {
  const response = await fetch(`${API_URL}/${resource}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (!response.ok) throw new Error("ویرایش اطلاعات ناموفق بود");
  return response.json();
}

async function deleteData(resource, id) {
  const response = await fetch(`${API_URL}/${resource}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) throw new Error("حذف اطلاعات ناموفق بود");
  return true;
}

function showError(error) {
  alert(error.message || "خطایی رخ داده است");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }
  