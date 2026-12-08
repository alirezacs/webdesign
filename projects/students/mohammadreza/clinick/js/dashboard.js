
async function loadDashboard() {
    try {
      const [doctors, patients, appointments] = await Promise.all([
        getData("doctors"),
        getData("patients"),
        getData("appointments")
      ]);
  
      document.getElementById("doctorCount").textContent =
        doctors.length;
  
      document.getElementById("patientCount").textContent =
        patients.length;
  
      document.getElementById("appointmentCount").textContent =
        appointments.length;
  
      document.getElementById("pendingCount").textContent =
        appointments.filter(a => a.status === "در انتظار").length;
  
      const tbody = document.getElementById("recentAppointments");
  
      const sorted = appointments
        .sort((a, b) =>
          (b.date + b.time).localeCompare(a.date + a.time)
        )
        .slice(0, 5);
  
      if (!sorted.length) {
        tbody.innerHTML =
          '<tr><td colspan="5" class="empty">نوبتی ثبت نشده است</td></tr>';
        return;
      }
  
      tbody.innerHTML = sorted.map(a => {
        const patient = patients.find(p => p.id == a.patientId);
        const doctor = doctors.find(d => d.id == a.doctorId);
  
        return `
          <tr>
            <td>${patient ? patient.name : "نامشخص"}</td>
            <td>${doctor ? doctor.name : "نامشخص"}</td>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td>${getStatusBadge(a.status)}</td>
          </tr>
        `;
      }).join("");
  
    } catch (error) {
      showError(error);
    }
  }
  
  function getStatusBadge(status) {
    const classes = {
      "تأیید شده": "badge-success",
      "در انتظار": "badge-warning",
      "لغو شده": "badge-danger"
    };
  
    return `<span class="badge ${classes[status] || ""}">
      ${status}
    </span>`;
  }
  
  loadDashboard();
  