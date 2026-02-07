// Improve mobile experience for select fields
document.addEventListener("DOMContentLoaded", function () {

    const selects = document.querySelectorAll("select");

    selects.forEach(select => {
     select.addEventListener("focus", () => {
            select.classList.add("select-focus");
        });
        select.addEventListener("blur", () => {
            select.classList.remove("select-focus");
        });

        // Smooth scroll into view on mobile
        select.addEventListener("touchstart", () => {
            setTimeout(() => {
                select.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 200);
        });

    });

});document.getElementById("appointmentForm").addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Appointment submitted successfully!");
    this.reset();
});
