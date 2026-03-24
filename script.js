document.getElementById("reservationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const room = document.getElementById("room").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    document.getElementById("confirmation").innerText =
        `Thank you, ${name}! Your ${room} room is reserved from ${checkin} to ${checkout}.`;
});
