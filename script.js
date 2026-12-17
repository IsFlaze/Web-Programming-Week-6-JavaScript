const students = ["Alya Putri", "Andi Saputra", "Ayu Lestari", "Dimas Pratama", "Dina Maharani", "Dewi Anggraini", "Raka Aditya", "Rani Oktavia", "Rizky Ramadhan"];
const nameInput = document.querySelector("#student-name");
const suggestionList = document.querySelector("#suggestions");

function closeSuggestions() {
  suggestionList.hidden = true;
  suggestionList.replaceChildren();
}

nameInput.addEventListener("input", () => {
  const query = nameInput.value.trim().toLocaleLowerCase("id");
  const matches = query ? students.filter((student) => student.toLocaleLowerCase("id").includes(query)).slice(0, 5) : [];
  suggestionList.replaceChildren();
  matches.forEach((student) => {
    const item = document.createElement("li");
    const option = document.createElement("button");
    option.type = "button";
    option.setAttribute("role", "option");
    option.textContent = student;
    option.addEventListener("click", () => {
      nameInput.value = student;
      closeSuggestions();
      nameInput.focus();
    });
    item.append(option);
    suggestionList.append(item);
  });
  suggestionList.hidden = matches.length === 0;
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".autocomplete-wrap")) closeSuggestions();
});

const locations = [
  { province: "DKI Jakarta", city: "Jakarta Pusat", district: "Gambir", postal: "10110", info: "Kelurahan Gambir, Jakarta Pusat, DKI Jakarta" },
  { province: "DKI Jakarta", city: "Jakarta Pusat", district: "Menteng", postal: "10310", info: "Kelurahan Menteng, Jakarta Pusat, DKI Jakarta" },
  { province: "DKI Jakarta", city: "Jakarta Selatan", district: "Kebayoran Baru", postal: "12110", info: "Kecamatan Kebayoran Baru, Jakarta Selatan, DKI Jakarta" },
  { province: "DKI Jakarta", city: "Jakarta Selatan", district: "Tebet", postal: "12810", info: "Kecamatan Tebet, Jakarta Selatan, DKI Jakarta" },
  { province: "Jawa Barat", city: "Kota Bandung", district: "Coblong", postal: "40132", info: "Kecamatan Coblong, Kota Bandung, Jawa Barat" },
  { province: "Jawa Barat", city: "Kota Bandung", district: "Sukajadi", postal: "40162", info: "Kecamatan Sukajadi, Kota Bandung, Jawa Barat" },
  { province: "Jawa Barat", city: "Kota Bandung", district: "Lengkong", postal: "40263", info: "Kecamatan Lengkong, Kota Bandung, Jawa Barat" },
  { province: "Jawa Barat", city: "Kota Depok", district: "Beji", postal: "16421", info: "Kecamatan Beji, Kota Depok, Jawa Barat" },
  { province: "Jawa Tengah", city: "Kota Semarang", district: "Semarang Tengah", postal: "50134", info: "Kecamatan Semarang Tengah, Kota Semarang, Jawa Tengah" },
  { province: "Jawa Tengah", city: "Kota Semarang", district: "Tembalang", postal: "50275", info: "Kecamatan Tembalang, Kota Semarang, Jawa Tengah" },
  { province: "DI Yogyakarta", city: "Kota Yogyakarta", district: "Gondokusuman", postal: "55224", info: "Kecamatan Gondokusuman, Kota Yogyakarta, DI Yogyakarta" },
  { province: "DI Yogyakarta", city: "Kota Yogyakarta", district: "Jetis", postal: "55233", info: "Kecamatan Jetis, Kota Yogyakarta, DI Yogyakarta" },
];

const provinceSelect = document.querySelector("#province");
const citySelect = document.querySelector("#city");
const districtSelect = document.querySelector("#district");
const postalResult = document.querySelector("#postal-result");

function setOptions(select, placeholder, values) {
  select.replaceChildren(new Option(placeholder, ""));
  values.forEach((value) => select.add(new Option(value, value)));
}

function uniqueValues(rows, field) {
  return [...new Set(rows.map((row) => row[field]))];
}

setOptions(provinceSelect, "Pilih provinsi", uniqueValues(locations, "province"));

provinceSelect.addEventListener("change", () => {
  const rows = locations.filter((row) => row.province === provinceSelect.value);
  setOptions(citySelect, "Pilih kota", uniqueValues(rows, "city"));
  citySelect.disabled = rows.length === 0;
  setOptions(districtSelect, "Pilih kecamatan", []);
  districtSelect.disabled = true;
  showPostalResult(null);
});

citySelect.addEventListener("change", () => {
  const rows = locations.filter((row) => row.province === provinceSelect.value && row.city === citySelect.value);
  setOptions(districtSelect, "Pilih kecamatan", uniqueValues(rows, "district"));
  districtSelect.disabled = rows.length === 0;
  showPostalResult(null);
});

function showPostalResult(location) {
  postalResult.classList.toggle("has-result", Boolean(location));
  postalResult.innerHTML = location
    ? `<span class="result-pin">⌖</span><div><b>${location.postal}</b><small>${location.info}</small></div><span class="result-dots">✓</span>`
    : '<span class="result-pin">⌖</span><div><b>Hasil wilayah tampil di sini</b><small>Pilih provinsi, kota, dan kecamatan.</small></div><span class="result-dots">···</span>';
}

districtSelect.addEventListener("change", () => {
  const selected = locations.find((row) => row.province === provinceSelect.value && row.city === citySelect.value && row.district === districtSelect.value);
  showPostalResult(selected);
});

document.querySelector("#registration-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.querySelector("#registration-message");
  if (!form.reportValidity()) {
    message.className = "form-message error";
    message.textContent = "Lengkapi semua kolom sebelum mendaftar.";
    return;
  }
  message.className = "form-message success";
  message.textContent = `Berhasil! ${nameInput.value.trim()} sudah terdaftar di ${document.querySelector("#course").value}.`;
});

document.querySelector("#validation-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email");
  const password = document.querySelector("#password");
  const message = document.querySelector("#validation-message");
  const validPassword = password.value.length >= 8 && /[A-Za-z]/.test(password.value) && /\d/.test(password.value);
  if (!email.validity.valid || !validPassword) {
    message.className = "form-message error";
    message.textContent = !email.validity.valid ? "Masukkan alamat email dengan format yang benar." : "Kata sandi perlu minimal 8 karakter, berisi huruf dan angka.";
    return;
  }
  message.className = "form-message success";
  message.textContent = "Semua data valid. Siap dikirim!";
});
