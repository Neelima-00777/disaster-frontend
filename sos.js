// 🌐 Language Toggle
const langToggle = document.getElementById("lang-toggle");

langToggle.addEventListener("click", () => {
  document.querySelectorAll("#title-en, #form-title-en, #send-en").forEach(el => el.classList.toggle("hidden"));
  document.querySelectorAll("#title-ta, #form-title-ta, #send-ta").forEach(el => el.classList.toggle("hidden"));
});

// 🗺️ Leaflet Map
let map = L.map('map').setView([13.0827, 80.2707], 10); // Default Chennai
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
let marker;

// 📍 Get Current Location
document.getElementById("getLocation").addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      document.getElementById("location").value = `${lat.toFixed(5)}, ${lon.toFixed(5)}`;
      if (marker) map.removeLayer(marker);
      marker = L.marker([lat, lon]).addTo(map).bindPopup("📍 Your Location").openPopup();
      map.setView([lat, lon], 14);
    }, () => alert("Unable to access location."));
  } else alert("Geolocation not supported.");
});

// 🚨 SOS Form Submit
document.getElementById("sosForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("disasterType").value;
  const location = document.getElementById("location").value;
  const desc = document.getElementById("description").value;

  if (!type || !location || !desc) {
    alert("⚠️ Please fill all required fields.");
    return;
  }

  alert("✅ SOS Alert Sent Successfully! / எஸ்.ஓ.எஸ் அனுப்பப்பட்டது!");
  e.target.reset();
});
