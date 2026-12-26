// Example starter JavaScript for disabling form submissions if there are invalid fields
(function () {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  var forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.prototype.slice.call(forms)
    .forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }

        form.classList.add('was-validated')
      }, false)
    })
})()

const filters = document.querySelector("#filters");

document.querySelector("#leftBtn").addEventListener("click", () => {
    filters.scrollBy({
        left: -300,
        behavior: "smooth"
    });
});

document.querySelector("#rightBtn").addEventListener("click", () => {
    filters.scrollBy({
        left: 300,
        behavior: "smooth"
    });
});

let taxSwitch = document.getElementById("switchMdLabel");
taxSwitch.addEventListener("change", function() {
    let taxInfoElements = document.querySelectorAll(".tax-info");
    taxInfoElements.forEach(function(element) {
        element.style.display = this.checked ? "inline" : "none";
    }, this);
});