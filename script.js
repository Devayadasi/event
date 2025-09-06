Js
function bookService(serviceName) {
  alert(serviceName + " booked successfully! 🎉");
}

function calculateFood() {
  let guests = document.getElementById("guests").value;
  if (guests && guests > 0) {
    let pricePerPerson = 200; // ₹200 per head
    let total = guests * pricePerPerson;
    document.getElementById("foodResult").innerText =
      "Total Price for " + guests + " guests = ₹" + total;
  } else {
    document.getElementById("foodResult").innerText =
      "Please enter a valid number of guests.";
  }
}