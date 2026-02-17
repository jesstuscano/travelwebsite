/* ================= BOOK NOW BUTTON ================= */
function bookNow() {
    window.location.href = "booking.html";
}

/* ================= BOOKING FORM HANDLER ================= */
document.addEventListener("DOMContentLoaded", function () {
    const bookingForm = document.querySelector("form");

    if (bookingForm) {
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault(); // stop page refresh

            alert("Your booking has been submitted successfully!");

            bookingForm.reset();
        });
    }
});