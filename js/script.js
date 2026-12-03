function showDateTime() {
  const now = new Date();
  document
    .querySelectorAll(".date-time")
    .forEach((el) => (el.textContent = now.toLocaleString()));
}
showDateTime();
setInterval(showDateTime, 1000);
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".confirm-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Form submitted successfully!");
    });
  });
});
