(function () {
  const SERVICES = [
    {
      id: "scaling",
      name: "Scaling & Polishing",
      desc: "Pembersihan karang gigi ultrasonik dan pemolesan agar gusi sehat serta napas segar.",
      price: 350000,
      duration: 45
    },
    {
      id: "bleaching",
      name: "In-Office Bleaching",
      desc: "Perawatan pemutihan gigi aman dengan bahan medis untuk hasil cerah natural dalam 1 kunjungan.",
      price: 1650000,
      duration: 75
    },
    {
      id: "tambal",
      name: "Tambal Estetik Komposit",
      desc: "Penambalan gigi berlubang sewarna gigi asli agar tampak rapi dan nyaman saat mengunyah.",
      price: 450000,
      duration: 40
    },
    {
      id: "veneer",
      name: "Direct Composite Veneer",
      desc: "Perbaikan bentuk dan warna gigi depan secara minimalis untuk proporsi senyum ideal.",
      price: 1200000,
      duration: 90
    },
    {
      id: "aligner",
      name: "Konsultasi Clear Aligner",
      desc: "Pemetaan ortodonti transparan tanpa kawat dengan simulasi pergerakan gigi 3D.",
      price: 500000,
      duration: 45
    },
    {
      id: "checkup",
      name: "General Dental Check-Up",
      desc: "Pemeriksaan rutin kesehatan gigi & gusi lengkap dengan foto intraoral digital.",
      price: 150000,
      duration: 30
    }
  ];

  const DOCTORS = [
    {
      initials: "drg. AN",
      name: "drg. Amalia Nabila",
      specialty: "Aesthetic & Restorative Dentistry",
      schedule: "Senin – Jumat · 10.00–18.00"
    },
    {
      initials: "drg. RP",
      name: "drg. Reza Pratama, Sp.Ort",
      specialty: "Orthodontics & Clear Aligner",
      schedule: "Selasa, Kamis, Sabtu · 13.00–20.00"
    },
    {
      initials: "drg. DS",
      name: "drg. Dinda Salsabila",
      specialty: "Family & Preventive Dental Care",
      schedule: "Rabu – Minggu · 09.00–17.00"
    }
  ];

  const formatIDR = (val) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(val);

  const servicesGrid = document.getElementById("services-grid");
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map(
      (s) => `
      <article class="card">
        <h3>${s.name}</h3>
        <p class="muted">${s.desc}</p>
        <span class="price-tag">Mulai ${formatIDR(s.price)}</span>
      </article>
    `
    ).join("");
  }

  const doctorsGrid = document.getElementById("doctors-grid");
  if (doctorsGrid) {
    doctorsGrid.innerHTML = DOCTORS.map(
      (d) => `
      <article class="card">
        <div class="doctor-avatar">${d.initials}</div>
        <h3>${d.name}</h3>
        <p class="muted">${d.specialty}</p>
        <p class="price-tag">${d.schedule}</p>
      </article>
    `
    ).join("");
  }

  const selectedIds = new Set(["scaling"]);
  const estimatorList = document.getElementById("estimator-list");
  const countEl = document.getElementById("selected-count");
  const durationEl = document.getElementById("selected-duration");
  const totalEl = document.getElementById("selected-total");

  function renderEstimator() {
    if (!estimatorList) return;
    estimatorList.innerHTML = SERVICES.map((s) => {
      const checked = selectedIds.has(s.id);
      return `
        <label class="estimator-item ${checked ? "is-selected" : ""}">
          <span class="estimator-left">
            <input type="checkbox" data-id="${s.id}" ${checked ? "checked" : ""} />
            <span>
              <strong>${s.name}</strong><br />
              <small class="muted">± ${s.duration} menit</small>
            </span>
          </span>
          <strong>${formatIDR(s.price)}</strong>
        </label>
      `;
    }).join("");

    let total = 0;
    let duration = 0;
    SERVICES.forEach((s) => {
      if (selectedIds.has(s.id)) {
        total += s.price;
        duration += s.duration;
      }
    });

    if (countEl) countEl.textContent = `${selectedIds.size} layanan`;
    if (durationEl) durationEl.textContent = `${duration} menit`;
    if (totalEl) totalEl.textContent = formatIDR(total);
  }

  if (estimatorList) {
    estimatorList.addEventListener("change", (e) => {
      const box = e.target.closest("input[type='checkbox']");
      if (!box) return;
      const id = box.dataset.id;
      if (box.checked) selectedIds.add(id);
      else selectedIds.delete(id);
      renderEstimator();
    });
  }

  renderEstimator();

  const bookingForm = document.getElementById("booking-form");
  const bookingResult = document.getElementById("booking-result");
  if (bookingForm && bookingResult) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("patient-name").value.trim();
      const date = document.getElementById("visit-date").value;
      const service = document.getElementById("visit-service").value;
      bookingResult.hidden = false;
      bookingResult.textContent = `✓ Terima kasih ${name}! Permintaan jadwal untuk ${service} pada ${date} telah tercatat. Tim admin Aura Dental akan mengonfirmasi melalui WhatsApp.`;
      bookingForm.reset();
    });
  }
})();
