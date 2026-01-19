// 🌍 Initialize Map
const map = L.map("map").setView([22.3039, 70.8022], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

// 🚍 10+ Demo Vehicles
let vehicles = [
  { id: "BUS101", name: "City Bus A", type: "Bus", from: "Rajkot Central", to: "Gondal", capacity: 45, status: "On Route", lat: 22.307, lng: 70.802, speed: "42 km/h", eta: "20 mins" },
  { id: "BUS102", name: "Express Bus B", type: "Bus", from: "Rajkot West", to: "Morbi", capacity: 50, status: "Arrived", lat: 22.308, lng: 70.815, speed: "0 km/h", eta: "Arrived" },
  { id: "CAB204", name: "City Cab", type: "Cab", from: "Airport", to: "Kalawad", capacity: 4, status: "On Route", lat: 22.310, lng: 70.822, speed: "60 km/h", eta: "12 mins" },
  { id: "CAB210", name: "Premium Cab", type: "Cab", from: "Railway", to: "University", capacity: 4, status: "On Route", lat: 22.300, lng: 70.811, speed: "55 km/h", eta: "8 mins" },
  { id: "TRAIN501", name: "Express Train", type: "Train", from: "Rajkot", to: "Surendranagar", capacity: 800, status: "On Time", lat: 22.298, lng: 70.812, speed: "88 km/h", eta: "45 mins" },
  { id: "TRAIN502", name: "Passenger Train", type: "Train", from: "Rajkot", to: "Ahmedabad", capacity: 600, status: "Delayed", lat: 22.312, lng: 70.818, speed: "30 km/h", eta: "60 mins" },
  { id: "BUS150", name: "Night Bus", type: "Bus", from: "Rajkot", to: "Bhavnagar", capacity: 40, status: "Departed", lat: 22.320, lng: 70.830, speed: "70 km/h", eta: "2 hrs" },
  { id: "CAB300", name: "Intercity Cab", type: "Cab", from: "City Center", to: "Airport", capacity: 4, status: "On Route", lat: 22.305, lng: 70.825, speed: "48 km/h", eta: "15 mins" },
  { id: "TRAIN600", name: "Superfast Express", type: "Train", from: "Rajkot", to: "Delhi", capacity: 1000, status: "Running", lat: 22.290, lng: 70.805, speed: "110 km/h", eta: "5 hrs" },
  { id: "BUS999", name: "Tourist Bus", type: "Bus", from: "Rajkot", to: "Somnath", capacity: 35, status: "On Route", lat: 22.301, lng: 70.816, speed: "65 km/h", eta: "3 hrs" }
];

let markers = {};

// ✅ Add navigation buttons dynamically
function loadNavBar() {
  const navDiv = document.getElementById("vehicleList");
  vehicles.forEach((v) => {
    const btn = document.createElement("button");
    btn.textContent = v.id;
    btn.onclick = () => focusVehicle(v.id);
    navDiv.appendChild(btn);
  });
}

// ✅ Add markers to map
function updateVehicles() {
  vehicles.forEach((v) => {
    const popup = `
      <b>${v.name}</b> (${v.id})<br>
      🚩 From: ${v.from}<br>
      🏁 To: ${v.to}<br>
      📊 Status: ${v.status}<br>
      🚗 Speed: ${v.speed}<br>
      ⏱️ ETA: ${v.eta}
    `;
    if (markers[v.id]) {
      markers[v.id].setLatLng([v.lat, v.lng]).bindPopup(popup);
    } else {
      markers[v.id] = L.marker([v.lat, v.lng])
        .addTo(map)
        .bindPopup(popup)
        .on("click", () => showInfo(v));
    }
  });
}

// ✅ Simulate movement
function simulateMovement() {
  vehicles = vehicles.map((v) => ({
    ...v,
    lat: v.lat + (Math.random() - 0.5) * 0.001,
    lng: v.lng + (Math.random() - 0.5) * 0.001,
  }));
  updateVehicles();
}

// ✅ Show detailed info
function showInfo(vehicle) {
  const panel = document.getElementById("vehicleInfo");
  panel.innerHTML = `
    <h2>${vehicle.name} (${vehicle.id})</h2>
    <p><strong>Type:</strong> ${vehicle.type}</p>
    <p><strong>Route:</strong> ${vehicle.from} ➝ ${vehicle.to}</p>
    <p><strong>Capacity:</strong> ${vehicle.capacity}</p>
    <p><strong>Status:</strong> ${vehicle.status}</p>
    <p><strong>Speed:</strong> ${vehicle.speed}</p>
    <p><strong>ETA:</strong> ${vehicle.eta}</p>
    <p><strong>Location:</strong> Lat ${vehicle.lat.toFixed(4)}, Lng ${vehicle.lng.toFixed(4)}</p>
  `;
}

// ✅ Focus on a specific vehicle
function focusVehicle(id) {
  const vehicle = vehicles.find((v) => v.id === id);
  if (vehicle) {
    map.setView([vehicle.lat, vehicle.lng], 14);
    markers[vehicle.id].openPopup();
    showInfo(vehicle);
  }
}

// ✅ Search function
function searchVehicle() {
  const query = document.getElementById("searchInput").value.trim().toUpperCase();
  const vehicle = vehicles.find((v) => v.id === query);
  if (vehicle) {
    focusVehicle(vehicle.id);
  } else {
    alert("❌ Vehicle not found!");
  }
}

// 🕐 Init
loadNavBar();
updateVehicles();
setInterval(simulateMovement, 5000);
