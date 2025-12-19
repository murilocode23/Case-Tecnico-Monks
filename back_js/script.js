document.addEventListener("DOMContentLoaded", () => {

  // Verificação de segurança simples
  const correctResult = 200 + 650;
  const inputAnswer = document.getElementById("security-answer");
  const message = document.getElementById("security-message");
  const button = document.getElementById("submit-btn");

  if (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();

      const userAnswer = Number(inputAnswer.value);

      if (userAnswer === correctResult) {
        message.textContent = "Resposta correta";
        message.style.color = "green";
      } else {
        message.textContent = "Resposta incorreta";
        message.style.color = "red";
      }
    });
  }

  // MENU MOBILE 
  const menuToggle = document.getElementById("menuToggle");
  const menu = document.getElementById("menu");

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    // Fecha ao clicar em um link
    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });

    // Fecha ao clicar fora do menu
    document.addEventListener("click", (e) => {
      if (
        !menu.contains(e.target) &&
        !menuToggle.contains(e.target) &&
        menu.classList.contains("active")
      ) {
        menu.classList.remove("active");
        document.body.classList.remove("menu-open");
      }
    });
  }

});