let vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
let drivers = JSON.parse(localStorage.getItem("drivers")) || [];
let trips = JSON.parse(localStorage.getItem("trips")) || [];
let maintenance = JSON.parse(localStorage.getItem("maintenance")) || [];
let fuel = JSON.parse(localStorage.getItem("fuel")) || [];

function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function saveData() {
    localStorage.setItem("vehicles", JSON.stringify(vehicles));
    localStorage.setItem("drivers", JSON.stringify(drivers));
    localStorage.setItem("trips", JSON.stringify(trips));
    localStorage.setItem("maintenance", JSON.stringify(maintenance));
    localStorage.setItem("fuel", JSON.stringify(fuel));
}

function addVehicle() {
    let name = document.getElementById("vehicleName").value;
    if(name) {
        vehicles.push(name);
        saveData();
        render();
    }
}

function addDriver() {
    let name = document.getElementById("driverName").value;
    if(name) {
        drivers.push(name);
        saveData();
        render();
    }
}

function addTrip() {
    let trip = document.getElementById("tripInput").value;
    if(trip) {
        trips.push(trip);
        saveData();
        render();
    }
}

function addMaintenance() {
    let date = document.getElementById("maintenanceDate").value;
    if(date) {
        maintenance.push(date);
        saveData();
        render();
    }
}

function addFuel() {
    let amount = document.getElementById("fuelAmount").value;
    if(amount) {
        fuel.push(amount);
        saveData();
        render();
    }
}

function render() {
    document.getElementById("vehicleCount").innerText = vehicles.length;
    document.getElementById("driverCount").innerText = drivers.length;
    document.getElementById("tripCount").innerText = trips.length;

    document.getElementById("rVehicles").innerText = vehicles.length;
    document.getElementById("rDrivers").innerText = drivers.length;
    document.getElementById("rTrips").innerText = trips.length;

    document.getElementById("vehicleList").innerHTML =
        vehicles.map(v => `<li>${v}</li>`).join("");

    document.getElementById("driverList").innerHTML =
        drivers.map(d => `<li>${d}</li>`).join("");

    document.getElementById("tripList").innerHTML =
        trips.map(t => `<li>${t}</li>`).join("");

    document.getElementById("maintenanceList").innerHTML =
        maintenance.map(m => `<li>${m}</li>`).join("");

    document.getElementById("fuelList").innerHTML =
        fuel.map(f => `<li>${f} Liters</li>`).join("");
}

render();
