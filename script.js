const bookingForm = document.getElementById("bookingForm");

const successCard = document.getElementById("successCard");

const bookingHistory = document.getElementById("bookingHistory");

const clearHistoryBtn = document.getElementById("clearHistoryBtn");


// LOAD BOOKINGS FROM STORAGE

let bookings = JSON.parse(localStorage.getItem("afyaBookings")) || [];

renderBookings();


// SUBMIT FORM

bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;

    const phone = document.getElementById("phone").value;

    const service = document.getElementById("service").value;

    const date = document.getElementById("date").value;

    const notes = document.getElementById("notes").value;

    const formattedDate =
    new Date(date).toDateString();

    // SHOW SUCCESS CARD

    document.getElementById("userName").textContent = name;

    document.getElementById("userPhone").textContent = phone;

    document.getElementById("userService").textContent = service;

    document.getElementById("userDate").textContent = formattedDate;

    bookingForm.classList.add("hidden");

    successCard.classList.remove("hidden");

    // SAVE BOOKING

    const booking = {

        name,
        phone,
        service,
        date: formattedDate,
        notes
    };

    bookings.unshift(booking);

    localStorage.setItem(
        "afyaBookings",
        JSON.stringify(bookings)
    );

    renderBookings();

});


// RENDER BOOKINGS

function renderBookings(){

    if(bookings.length === 0){

        bookingHistory.innerHTML = `
            <p class="empty-history">
                No bookings yet.
            </p>
        `;

        return;
    }

    bookingHistory.innerHTML = "";

    bookings.forEach((booking)=>{

        bookingHistory.innerHTML += `

        <div class="history-card">

            <h4>${booking.name}</h4>

            <p><strong>Service:</strong> ${booking.service}</p>

            <p><strong>Date:</strong> ${booking.date}</p>

            <p><strong>Phone:</strong> ${booking.phone}</p>

            <p><strong>Notes:</strong> ${booking.notes || "None"}</p>

        </div>

        `;
    });

}


// RESET FORM

function resetBooking(){

    bookingForm.reset();

    bookingForm.classList.remove("hidden");

    successCard.classList.add("hidden");
}


// CLEAR HISTORY

clearHistoryBtn.addEventListener("click", ()=>{

    bookings = [];

    localStorage.removeItem("afyaBookings");

    renderBookings();

});