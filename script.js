var form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form submitted!");
    console.log("Form submit clicked");
  });
}
