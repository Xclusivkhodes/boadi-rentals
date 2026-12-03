(function () {
  var form = document.getElementById("booking-form");
  if (!form) return;

  var pickup = form.querySelector("#from");
  var ret = form.querySelector("#to");
  var today = new Date().toISOString().slice(0, 10);
  if (pickup) pickup.setAttribute("min", today);
  if (ret) ret.setAttribute("min", today);
  if (pickup && ret) {
    pickup.addEventListener("change", function () {
      var min = pickup.value || today;
      ret.setAttribute("min", min);
      if (ret.value && ret.value < min) ret.value = min;
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var lines = [];
    data.forEach(function (value, key) {
      lines.push(key + ": " + value);
    });
    var name = data.get("Name") || "the website";
    var url =
      "mailto:bookings@boadirentals.com" +
      "?subject=" + encodeURIComponent("Booking request from " + name) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    window.location.href = url;
  });
})();
