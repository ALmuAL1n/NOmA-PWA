let continer = document.querySelector(".continer");
let registerbtn = document.querySelector(".register-btn");
let loginbtn = document.querySelector(".login-btn");

registerbtn.addEventListener("click", () => {
  continer.classList.add("active");
});
loginbtn.addEventListener("click", () => {
  continer.classList.remove("active");
});
