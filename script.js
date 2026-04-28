const allCountries = [
    { name: "Japan", code: "NRT", price: 850, airline: "Tokyo Air" },
    { name: "USA", code: "LAX", price: 920, airline: "Delta State" },
    { name: "United Kingdom", code: "LHR", price: 780, airline: "Britannic" },
    { name: "France", code: "CDG", price: 740, airline: "Air France" },
    { name: "Philippines", code: "MNL", price: 400, airline: "Cebu Pacific" },
    { name: "Australia", code: "SYD", price: 650, airline: "Qantas" },
    { name: "Canada", code: "YYZ", price: 890, airline: "Air Canada" },
    { name: "Germany", code: "FRA", price: 710, airline: "Lufthansa" }
];

let currentUser = null;
let selectedFlight = null;

function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// 1. Account Registration
function registerUser() {
    const name = document.getElementById('reg-name').value;
    if(!name) return alert("Please enter your name");
    
    currentUser = name;
    document.getElementById('user-welcome').innerText = name;
    document.getElementById('auth-status').innerText = `Logged in as: ${name}`;
    showView('step-search');
    filterFlights(); // Initial load of flights
}

// 2. Search & Filter
function filterFlights() {
    const query = document.getElementById('country-search').value.toLowerCase();
    const container = document.getElementById('flight-results');
    container.innerHTML = "";

    const filtered = allCountries.filter(c => c.name.toLowerCase().includes(query));

    filtered.forEach(f => {
        const card = document.createElement('div');
        card.className = 'flight-card';
        card.innerHTML = `
            <h3>${f.name} (${f.code})</h3>
            <p>${f.airline}</p>
            <div class="price">$${f.price}</div>
            <button class="btn-primary" onclick="goToPayment('${f.name}', ${f.price})">Book Flight</button>
        `;
        container.appendChild(card);
    });
}

// 3. Payment Processing
function goToPayment(name, price) {
    selectedFlight = { name, price };
    document.getElementById('order-summary').innerHTML = `
        <p><strong>Destination:</strong> ${name}</p>
        <p><strong>Total Amount:</strong> $${price}</p>
    `;
    showView('step-pay');
}

function processFinalPayment() {
    const btn = document.querySelector('#step-pay .btn-primary');
    btn.innerText = "Authorizing Card...";
    btn.disabled = true;

    setTimeout(() => {
        showView('step-success');
    }, 2000);
}
