document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
const successToast = document.getElementById("successToast");

if (contactForm && successToast) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (email && message.length >= 5) {
      successToast.style.display = "block";
      successToast.classList.add("show");

      contactForm.reset();

      setTimeout(() => {
        successToast.style.display = "none";
        successToast.classList.remove("show");
      }, 2000);
    } else {
      alert(
        "Please enter a valid email and a message (at least 5 characters).",
      );
    }
  });
}
