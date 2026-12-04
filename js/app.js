
// BUS DATA

const busData = [
    {
        id: 1,
        name: "Super Luxury Express",
        type: "Luxury",
        from: "Colombo",
        to: "Galle",
        departure: "06:00 AM",
        arrival: "09:00 AM",
        price: 1500,
        seats: 32,
        rating: "4.8",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80",
        number: "NB-4521"
    },
    {
        id: 2,
        name: "City Express",
        type: "Normal",
        from: "Colombo",
        to: "Galle",
        departure: "08:30 AM",
        arrival: "11:30 AM",
        price: 1200,
        seats: 18,
        rating: "4.5",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80",
        number: "WP-2084"
    },
    {
        id: 3,
        name: "Southern Express",
        type: "Deluxe",
        from: "Colombo",
        to: "Galle",
        departure: "10:00 AM",
        arrival: "01:00 PM",
        price: 1800,
        seats: 28,
        rating: "4.7",
        image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=700&q=80",
        number: "SP-7710"
    },
    {
        id: 4,
        name: "Panadura Express",
        type: "Normal",
        from: "Panadura",
        to: "Galle",
        departure: "07:00 AM",
        arrival: "10:00 AM",
        price: 1000,
        seats: 20,
        rating: "4.3",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=700&q=80",
        number: "WP-3412"
    },
    {
        id: 5,
        name: "Kandy Express",
        type: "Luxury",
        from: "Colombo",
        to: "Kandy",
        departure: "07:30 AM",
        arrival: "11:00 AM",
        price: 1400,
        seats: 22,
        rating: "4.6",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=700&q=80",
        number: "CP-6520"
    },
    {
        id: 6,
        name: "Coastal Line",
        type: "Deluxe",
        from: "Negombo",
        to: "Matara",
        departure: "09:00 AM",
        arrival: "02:00 PM",
        price: 2200,
        seats: 15,
        rating: "4.7",
        image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&w=700&q=80",
        number: "SP-9031"
    }
];


// ELEMENT SELECTOR

const $ = (id) => document.getElementById(id);


// DATE

const today = new Date();

$("travelDate").min = today.toISOString().split("T")[0];

$("travelDate").value = today.toISOString().split("T")[0];

$("year").textContent = new Date().getFullYear();


// GLOBAL VARIABLES

let currentBuses = [...busData];

let selectedBus = null;

let selectedSeats = [];

let currentSearch = {
    from: "Colombo",
    to: "Galle",
    date: $("travelDate").value
};


// LOCAL STORAGE

function getBookings() {

    return JSON.parse(
        localStorage.getItem("busBookings") || "[]"
    );

}


function saveBookings(items) {

    localStorage.setItem(
        "busBookings",
        JSON.stringify(items)
    );

}


// TOAST MESSAGE

function showToast(message) {

    const toast = $("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2600);

}


// MODAL FUNCTIONS

function showModal(html) {

    $("modalContent").innerHTML = html;

    $("modalBackdrop").classList.add("show");

}


function closeModal() {

    $("modalBackdrop").classList.remove("show");

}


$("modalClose").addEventListener("click", closeModal);


$("modalBackdrop").addEventListener("click", e => {

    if (e.target === $("modalBackdrop")) {

        closeModal();

    }

});


// MOBILE MENU

$("mobileMenu").addEventListener("click", () => {

    $("mainNav").classList.toggle("open");

});


// PROFILE MENU

$("profileButton").addEventListener("click", () => {

    $("profileMenu").classList.toggle("show");

});


document.addEventListener("click", e => {

    if (!e.target.closest(".profile-wrap")) {

        $("profileMenu").classList.remove("show");

    }

    const action = e.target.closest("[data-action]")?.dataset.action;

    if (action) {

        e.preventDefault();

        handleAction(action);

    }

});


// DISPLAY BUSES

function renderBuses(list) {

    const container = $("busList");

    if (!list.length) {

        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-bus"></i>
                <h3>No buses found</h3>
                <p>Try another route or travel date.</p>
            </div>
        `;

        return;

    }

    container.innerHTML = list.map(bus => `

        <article class="bus-card">

            <img
                class="bus-image"
                src="${bus.image}"
                alt="${bus.name}"
                onerror="this.src='https://placehold.co/500x300/e7f1fb/07518d?text=Bus'"
            >

            <div class="bus-main">

                <h3>
                    ${bus.name}

                    <span class="tag ${bus.type.toLowerCase()}">
                        ${bus.type}
                    </span>
                </h3>

                <p class="bus-meta">
                    <i class="fa-solid fa-location-dot"></i>
                    ${bus.from} → ${bus.to}
                </p>

                <p class="bus-meta">
                    <i class="fa-regular fa-clock"></i>
                    Departure: ${bus.departure}
                    |
                    Arrival: ${bus.arrival}
                </p>

                <p class="bus-meta">
                    <i class="fa-solid fa-chair"></i>
                    Available Seats:
                    <strong>${bus.seats}</strong>
                </p>

            </div>

            <div class="bus-price">

                <strong>
                    Rs. ${bus.price.toLocaleString("en-US")}
                </strong>

                <div class="rating">
                    ★★★★★
                    <span>${bus.rating}</span>
                </div>

            </div>

            <div class="bus-actions">

                <button
                    class="details-button"
                    onclick="viewDetails(${bus.id})"
                >
                    View Details
                </button>

                <button
                    class="book-button"
                    onclick="startBooking(${bus.id})"
                >
                    Book Now
                </button>

            </div>

        </article>

    `).join("");

}


// SEARCH BUSES

function searchBuses(e) {

    if (e) e.preventDefault();

    const from = $("fromLocation").value;

    const to = $("toLocation").value;

    const date = $("travelDate").value;

    if (!from || !to || !date) {

        showToast("Please select locations and travel date.");

        return;

    }

    if (from === to) {

        showToast("Starting point and destination must be different.");

        return;

    }

    currentSearch = {
        from,
        to,
        date
    };

    currentBuses = busData.filter(bus =>

        bus.from === from &&
        bus.to === to

    );

    $("resultsNote").textContent =
        `${from} → ${to} · ${date} · ${currentBuses.length} bus(es) found`;

    renderBuses(currentBuses);

    document.querySelector(".bus-column").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


$("searchForm").addEventListener("submit", searchBuses);


// SORT BUSES

$("sortBuses").addEventListener("change", () => {

    const list = [...currentBuses];

    const sort = $("sortBuses").value;

    if (sort === "price") {

        list.sort((a, b) => a.price - b.price);

    }

    if (sort === "seats") {

        list.sort((a, b) => b.seats - a.seats);

    }

    if (sort === "time") {

        list.sort((a, b) =>
            a.departure.localeCompare(b.departure)
        );

    }

    renderBuses(list);

});


// VIEW BUS DETAILS

function viewDetails(id) {

    const bus = busData.find(b => b.id === id);

    if (!bus) return;

    showModal(`

        <h2>${bus.name}</h2>

        <p class="modal-subtitle">
            Complete bus information
        </p>

        <img
            src="${bus.image}"
            alt="${bus.name}"
            style="width:100%;height:165px;object-fit:cover;border-radius:10px"
        >

        <div class="modal-bus-summary">

            <strong>Bus Number:</strong> ${bus.number}<br>

            <strong>Bus Type:</strong> ${bus.type}<br>

            <strong>Route:</strong> ${bus.from} → ${bus.to}<br>

            <strong>Departure:</strong> ${bus.departure}<br>

            <strong>Arrival:</strong> ${bus.arrival}<br>

            <strong>Ticket Price:</strong>
            Rs. ${bus.price.toLocaleString("en-US")}<br>

            <strong>Available Seats:</strong> ${bus.seats}

        </div>

        <button
            class="modal-primary"
            onclick="startBooking(${bus.id})"
        >
            Book This Bus
        </button>

    `);

}


// START BOOKING

function startBooking(id) {

    selectedBus = busData.find(b => b.id === id);

    selectedSeats = [];

    if (!selectedBus) return;

    const booked = getBookings()

        .filter(b =>
            b.busId === id &&
            b.date === currentSearch.date &&
            b.status === "Confirmed"
        )

        .flatMap(b => b.seats);

    const seats = Array.from(
        { length: 40 },
        (_, i) => i + 1
    );

    showModal(`

        <h2>Select Your Seats</h2>

        <p class="modal-subtitle">
            ${selectedBus.name}
            ·
            ${selectedBus.from} to ${selectedBus.to}
        </p>

        <div class="modal-bus-summary">

            <strong>${currentSearch.date}</strong>

            · ${selectedBus.departure}

            · Rs. ${selectedBus.price.toLocaleString("en-US")} per seat

        </div>

        <div class="seat-legend">

            <span>
                <i class="legend-dot" style="background:#d9f5e3"></i>
                Available
            </span>

            <span>
                <i class="legend-dot" style="background:#f8dede"></i>
                Booked
            </span>

            <span>
                <i class="legend-dot" style="background:#0878e8"></i>
                Selected
            </span>

        </div>

        <div class="seat-grid">

            ${seats.map(n => `

                <button

                    class="seat ${booked.includes(n) ? "booked" : ""}"

                    ${booked.includes(n) ? "disabled" : ""}

                    data-seat="${n}"

                    onclick="toggleSeat(${n},this)"

                >

                    ${n}

                </button>

            `).join("")}

        </div>

        <p
            id="seatSummary"
            style="text-align:center;color:#53677e;font-size:12px;margin:12px 0"
        >
            No seats selected
        </p>

        <button
            class="modal-primary"
            style="width:100%"
            onclick="showPassengerForm()"
        >
            Continue Booking
        </button>

    `);

}


// SELECT / DESELECT SEATS

function toggleSeat(n, button) {

    if (selectedSeats.includes(n)) {

        selectedSeats = selectedSeats.filter(x => x !== n);

        button.classList.remove("selected");

    } else {

        selectedSeats.push(n);

        button.classList.add("selected");

    }

    selectedSeats.sort((a, b) => a - b);

    $("seatSummary").textContent = selectedSeats.length

        ? `Selected seats: ${selectedSeats.join(", ")} · Total: Rs. ${(selectedSeats.length * selectedBus.price).toLocaleString("en-US")}`

        : "No seats selected";

}


// PASSENGER DETAILS FORM

function showPassengerForm() {

    if (!selectedSeats.length) {

        showToast("Please select at least one seat.");

        return;

    }

    showModal(`

        <h2>Passenger Details</h2>

        <p class="modal-subtitle">
            Enter your details to confirm the booking.
        </p>

        <div class="modal-bus-summary">

            ${selectedBus.name}

            · Seats ${selectedSeats.join(", ")}

            <br>

            <strong>
                Total: Rs. ${(selectedSeats.length * selectedBus.price).toLocaleString("en-US")}
            </strong>

        </div>

        <form id="passengerForm" class="form-grid">

            <div class="form-field full">

                <label>Full Name</label>

                <input
                    id="passengerName"
                    required
                    placeholder="Enter your full name"
                >

            </div>

            <div class="form-field">

                <label>Email Address</label>

                <input
                    id="passengerEmail"
                    type="email"
                    required
                    placeholder="name@example.com"
                >

            </div>

            <div class="form-field">

                <label>Phone Number</label>

                <input
                    id="passengerPhone"
                    type="tel"
                    required
                    pattern="[0-9+ ]{9,15}"
                    placeholder="07XXXXXXXX"
                >

            </div>

            <div class="form-field full">

                <button
                    class="modal-primary"
                    type="submit"
                >
                    Confirm Booking
                </button>

            </div>

        </form>

    `);

    $("passengerForm").addEventListener(
        "submit",
        confirmBooking
    );

}


// CONFIRM BOOKING

function confirmBooking(e) {

    e.preventDefault();

    const bookings = getBookings();

    const booking = {

        bookingId: "BUS" + Date.now().toString().slice(-7),

        busId: selectedBus.id,

        busName: selectedBus.name,

        busNumber: selectedBus.number,

        from: selectedBus.from,

        to: selectedBus.to,

        date: currentSearch.date,

        departure: selectedBus.departure,

        seats: [...selectedSeats],

        price: selectedBus.price,

        total: selectedSeats.length * selectedBus.price,

        name: $("passengerName").value,

        email: $("passengerEmail").value,

        phone: $("passengerPhone").value,

        status: "Confirmed"

    };

    bookings.push(booking);

    saveBookings(bookings);

    closeModal();

    showModal(`

        <div style="text-align:center">

            <div style="font-size:48px;color:#20a568">

                <i class="fa-solid fa-circle-check"></i>

            </div>

            <h2 style="margin:10px 0">
                Booking Confirmed!
            </h2>

            <p class="modal-subtitle">
                Your demo booking has been saved on this device.
            </p>

        </div>

        <div class="modal-bus-summary">

            <strong>Booking ID:</strong>
            ${booking.bookingId}<br>

            <strong>Passenger:</strong>
            ${booking.name}<br>

            <strong>Bus:</strong>
            ${booking.busName}<br>

            <strong>Route:</strong>
            ${booking.from} → ${booking.to}<br>

            <strong>Date:</strong>
            ${booking.date}<br>

            <strong>Seats:</strong>
            ${booking.seats.join(", ")}<br>

            <strong>Total:</strong>
            Rs. ${booking.total.toLocaleString("en-US")}

        </div>

        <button
            class="modal-primary"
            onclick="closeModal()"
        >
            Done
        </button>

    `);

}


// MY BOOKINGS

function showBookings() {

    const items = getBookings();

    showModal(`

        <h2>My Bookings</h2>

        <p class="modal-subtitle">
            Your bookings saved in this browser.
        </p>

        ${items.length

            ? items.map(b => `

                <div class="booking-item">

                    <strong>${b.busName}</strong>

                    <span style="float:right;color:${b.status === "Confirmed" ? "#15945b" : "#d94848"}">

                        ${b.status}

                    </span>

                    <br>

                    ${b.from} → ${b.to} · ${b.date}

                    <br>

                    Booking ID: ${b.bookingId}

                    <br>

                    Seats: ${b.seats.join(", ")}

                    · Rs. ${b.total.toLocaleString("en-US")}

                </div>

            `).join("")

            : `

                <div class="empty-state">

                    <i class="fa-regular fa-calendar-xmark"></i>

                    <h3>No bookings yet</h3>

                    <p>Your confirmed bookings will appear here.</p>

                </div>

            `

        }

    `);

}


// CANCEL BOOKING

function cancelBooking() {

    const items = getBookings().filter(
        b => b.status === "Confirmed"
    );

    showModal(`

        <h2>Cancel Booking</h2>

        <p class="modal-subtitle">
            Enter your booking ID to find your reservation.
        </p>

        <div class="form-field">

            <label>Booking ID</label>

            <input
                id="cancelId"
                placeholder="Example: BUS1234567"
            >

        </div>

        <button
            class="modal-primary"
            onclick="findBookingToCancel()"
        >
            Find Booking
        </button>

        <div id="cancelResult"></div>

        ${items.length

            ? `<p style="font-size:11px;color:#8190a3;margin-top:15px">

                Your active bookings:

                ${items.map(b => b.bookingId).join(", ")}

            </p>`

            : ""

        }

    `);

}


// FIND BOOKING TO CANCEL

function findBookingToCancel() {

    const id = $("cancelId").value.trim();

    const booking = getBookings().find(

        b => b.bookingId === id && b.status === "Confirmed"

    );

    if (!booking) {

        $("cancelResult").innerHTML = `

            <p style="color:#d94848;margin-top:12px">

                No active booking found with that ID.

            </p>

        `;

        return;

    }

    $("cancelResult").innerHTML = `

        <div class="booking-item">

            <strong>${booking.busName}</strong>

            <br>

            ${booking.from} → ${booking.to} · ${booking.date}

            <br>

            Seats: ${booking.seats.join(", ")}

            <br>

            Total: Rs. ${booking.total.toLocaleString("en-US")}

        </div>

        <button
            class="modal-danger"
            onclick="confirmCancel('${booking.bookingId}')"
        >

            Confirm Cancellation

        </button>

    `;

}


// CONFIRM CANCELLATION

function confirmCancel(id) {

    const items = getBookings();

    const booking = items.find(b => b.bookingId === id);

    if (booking) {

        booking.status = "Cancelled";

        saveBookings(items);

        showModal(`

            <h2>Booking Cancelled</h2>

            <p class="modal-subtitle">

                Booking ${id} has been cancelled in this demo.

            </p>

            <button
                class="modal-primary"
                onclick="closeModal()"
            >

                Done

            </button>

        `);

    }

}


// TRACK BUS

function trackBus() {

    showModal(`

        <h2>Track Bus</h2>

        <p class="modal-subtitle">

            Choose a booking to view its route information.

        </p>

        <div class="modal-bus-summary">

            This student-project demo displays bus route details.

            Live GPS tracking requires a GPS device or driver app connected to the backend.

        </div>

        <button
            class="modal-primary"
            onclick="closeModal();document.getElementById('location').scrollIntoView({behavior:'smooth'})"
        >

            View Location Panel

        </button>

    `);

}


// PROFILE

function profile() {

    showModal(`

        <h2>Passenger Profile</h2>

        <p class="modal-subtitle">
            Demo profile information
        </p>

        <div class="form-field">

            <label>Display Name</label>

            <input
                id="profileName"
                value="${$("welcomeName").textContent}"
            >

        </div>

        <button
            class="modal-primary"
            onclick="
                const n=$('profileName').value.trim();

                if(n){
                    $('welcomeName').textContent=n;
                    closeModal();
                    showToast('Profile name updated.');
                }
            "
        >

            Save Profile

        </button>

    `);

}


// MENU ACTIONS

function handleAction(action) {

    $("profileMenu").classList.remove("show");

    if (action === "bookings") {

        showBookings();

    }

    else if (action === "cancel") {

        cancelBooking();

    }

    else if (action === "track") {

        trackBus();

    }

    else if (action === "profile") {

        profile();

    }

    else if (action === "settings") {

        showToast("Settings are not included in this demo.");

    }

    else if (action === "logout") {

        showToast("This demo does not use real account authentication.");

    }

}


// GET CURRENT LOCATION

$("getLocation").addEventListener("click", () => {

    const status = $("locationStatus");

    if (!navigator.geolocation) {

        status.textContent =
            "Geolocation is not supported by this browser.";

        return;

    }

    status.textContent = "Getting your current location...";

    navigator.geolocation.getCurrentPosition(

        pos => {

            const lat = pos.coords.latitude.toFixed(5);

            const lon = pos.coords.longitude.toFixed(5);

            status.innerHTML = `

                Location found: ${lat}, ${lon}

                ·

                <a
                    target="_blank"
                    rel="noopener"
                    href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}"
                >

                    View map

                </a>

            `;

            showToast("Current location found.");

        },

        err => {

            status.textContent =

                err.code === 1

                    ? "Location permission was denied. Allow location access in your browser."

                    : "Unable to get location. Please try again.";

        },

        {
            enableHighAccuracy: true,
            timeout: 10000
        }

    );

});


// INITIAL DISPLAY

renderBuses(currentBuses);
